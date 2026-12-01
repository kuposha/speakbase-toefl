-- PROPOSAL ONLY: disposable Postgres. No change to production.
-- A fixed aggregate, not a way to query another learner's state.
begin;
create schema speakbase_private;
revoke all on schema speakbase_private from public,anon,authenticated;
grant usage on schema speakbase_private to authenticated;

create function speakbase_private.product_metrics() returns jsonb
 language plpgsql stable security definer set search_path='' as $$
 declare
  uid uuid := auth.uid();
  eligible bigint;
  result jsonb;
 begin
  if uid is null or coalesce(auth.jwt()->>'is_anonymous','false')<>'false'
   or not exists(select 1 from public.speakbase_admin_memberships where user_id=uid)
   or not exists(select 1 from public.speakbase_lifetime_grants where user_id=uid and access_kind='lifetime')
  then raise exception 'Administrative access required' using errcode='42501';end if;
  select count(*) into eligible from public.speakbase_lifetime_grants where access_kind='lifetime';
  -- Administrative counts are exact, independent of the UI's 100-row list.
  result := jsonb_build_object('version',1,'requests',(select count(*) from public.speakbase_access_requests),
   'lifetime',eligible,
   'pending',(select count(*) from public.speakbase_access_requests r where not exists(select 1 from public.speakbase_lifetime_grants g where g.user_id=r.user_id)),
   'configured',(select count(*) from public.speakbase_initial_setup s join public.speakbase_lifetime_grants g using(user_id)),
   'editorialDrafts',(select count(*) from public.speakbase_editorial_drafts),
   'learningSuppressed',true,'learning',null);
  -- No learning breakdown for the initial two-account cohort. This reduces
  -- easy attribution, but aggregate metrics are NOT guaranteed anonymous.
  if eligible<3 then return result;end if;
  return result || jsonb_build_object('learningSuppressed',false,'learning',(
   with cohort as (
    select p.state from public.learning_progress p join public.speakbase_lifetime_grants g using(user_id)
   ), counts as (
    select
     case when jsonb_typeof(state->'h')='array' then jsonb_array_length(state->'h') else 0 end as answers,
     (select count(*) from jsonb_array_elements(case when jsonb_typeof(state#>'{course,reports}')='array' then state#>'{course,reports}' else '[]'::jsonb end) r
       where r->>'diag' is distinct from 'true' and r->>'practice' is distinct from 'true') as lessons,
     case when jsonb_typeof(state#>'{examStudio,history}')='array' then jsonb_array_length(state#>'{examStudio,history}') else 0 end as exam_attempts,
     exists(select 1 from jsonb_array_elements(case when jsonb_typeof(state->'h')='array' then state->'h' else '[]'::jsonb end) a
       where a->>'day' ~ '^\d{4}-\d{2}-\d{2}$' and a->>'day' between to_char(current_date-6,'YYYY-MM-DD') and to_char(current_date,'YYYY-MM-DD'))
     or exists(select 1 from jsonb_array_elements(case when jsonb_typeof(state#>'{course,reports}')='array' then state#>'{course,reports}' else '[]'::jsonb end) r
       where r->>'date' ~ '^\d{4}-\d{2}-\d{2}$' and r->>'date' between to_char(current_date-6,'YYYY-MM-DD') and to_char(current_date,'YYYY-MM-DD'))
     or exists(select 1 from jsonb_array_elements(case when jsonb_typeof(state#>'{examStudio,history}')='array' then state#>'{examStudio,history}' else '[]'::jsonb end) e
       where left(e->>'finishedAt',10) ~ '^\d{4}-\d{2}-\d{2}$' and left(e->>'finishedAt',10) between to_char(current_date-6,'YYYY-MM-DD') and to_char(current_date,'YYYY-MM-DD')) as active
    from cohort
   )
   select jsonb_build_object('answers',coalesce(sum(answers),0),'lessons',coalesce(sum(lessons),0),
    'examAttempts',coalesce(sum(exam_attempts),0),'active7d',count(*) filter(where active))
   from counts
  ));
 end;
$$;
revoke all on function speakbase_private.product_metrics() from public,anon,authenticated;
grant execute on function speakbase_private.product_metrics() to authenticated;
-- The only REST-exposed entry is invoker, no user ID/filter parameter.
create function public.speakbase_product_metrics() returns jsonb
 language sql stable security invoker set search_path='' as $$
 select speakbase_private.product_metrics()
$$;
revoke all on function public.speakbase_product_metrics() from public,anon,authenticated;
grant execute on function public.speakbase_product_metrics() to authenticated;
commit;
