-- R49 isolated proposal; not a production migration.
-- Append-only editorial proposals. No browser role can publish, modify or
-- delete the source bank, previous revisions or the release branch.
begin;
create table public.speakbase_editorial_drafts (
 id uuid primary key default gen_random_uuid(),
 author_id uuid not null default auth.uid() references auth.users(id) on delete restrict,
 created_at timestamptz not null default now(),
 kind text not null check (kind in ('grammar','exam')),
 target_key text not null check (
   (kind='grammar' and target_key ~ '^[ABC][12]-[0-9]{2}$') or
   (kind='exam' and target_key ~ '^form-([1-9]|1[0-9]|2[0-4])-(reading|listening|writing|speaking)-[1-9][0-9]{0,2}$')
 ),
 base_revision text not null check (base_revision ~ '^[0-9a-f]{64}$'),
 field text not null check (field in ('title','prompt','explanation','theory','source','answer','rubric')),
 original_text text not null check (octet_length(original_text)<=100000),
 proposed_text text not null check (octet_length(proposed_text)<=100000 and char_length(btrim(proposed_text))>0),
 reason text not null check (char_length(btrim(reason)) between 1 and 2000),
 check (original_text<>proposed_text)
);
alter table public.speakbase_editorial_drafts enable row level security;
revoke all on public.speakbase_editorial_drafts from public,anon,authenticated;
grant select,insert(kind,target_key,base_revision,field,original_text,proposed_text,reason) on public.speakbase_editorial_drafts to authenticated;
grant select,insert on public.speakbase_editorial_drafts to service_role;
create policy drafts_admin_read on public.speakbase_editorial_drafts for select to authenticated using (
 exists(select 1 from public.speakbase_admin_memberships m where m.user_id=(select auth.uid())) and
 exists(select 1 from public.speakbase_lifetime_grants g where g.user_id=(select auth.uid())) and
 coalesce((select auth.jwt())->>'is_anonymous','false')='false'
);
create policy drafts_admin_insert on public.speakbase_editorial_drafts for insert to authenticated with check (
 author_id=(select auth.uid()) and
 exists(select 1 from public.speakbase_admin_memberships m where m.user_id=(select auth.uid())) and
 exists(select 1 from public.speakbase_lifetime_grants g where g.user_id=(select auth.uid())) and
 coalesce((select auth.jwt())->>'is_anonymous','false')='false'
);
commit;
