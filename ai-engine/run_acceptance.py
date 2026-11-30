"""Run real local AI text screening for all three skills. No personal data; no official score.
Output is a new JSONL file; interrupted runs retain completed cases. Never log the token.
"""
import argparse
import json
import os
import sys
import time
from pathlib import Path
from urllib.request import Request, build_opener, ProxyHandler, HTTPRedirectHandler
from urllib.error import HTTPError
import grammar_acceptance as grammar
import speaking_acceptance as speaking
import writing_acceptance as writing

BASE = 'http://127.0.0.1:8765'

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

OPENER = build_opener(ProxyHandler({}), NoRedirect())

def request(path, token, payload=None):
    if path not in ('/health','/api/writing','/api/grammar-review/item','/api/speaking-text'):
        raise ValueError('Unexpected endpoint')
    req = Request(BASE+path, data=None if payload is None else json.dumps(payload).encode(),
                  headers={'X-Speakbase-Token':token, 'Content-Type':'application/json'})
    with OPENER.open(req, timeout=25 if payload is None else 270) as reply:
        result=json.load(reply)
    if not isinstance(result,dict):
        raise ValueError('Expected JSON object')
    return result

def grammar_check(case,result):
    if result.get('lesson_id')!=case['payload']['lesson_id'] or result.get('item_id')!=case['payload']['item_id']:
        return False
    kind=case['expectation']
    if kind in ('correct','alternative'):
        return result.get('task_fulfilment',0)>=4 and result.get('target_control',0)>=4 and result.get('issues')==[]
    if kind=='error':
        return bool(result.get('issues')) and result.get('target_control',5)<5
    return result.get('task_fulfilment')==0

def jobs(suite):
    if suite in ('all','grammar'):
        catalog=json.loads(Path(__file__).with_name('grammar-catalog.json').read_text(encoding='utf-8'))
        for (lesson,item),answers in grammar.CASES.items():
            card=catalog[lesson]['items'][item]
            for kind,answer in zip(('correct','alternative','error','nonsense','off_topic'),(*answers,'Blorple zib glazzle.','Aluminium melts at about 660 degrees Celsius.')):
                case={'id':f'G-{lesson}-{item}-{kind}','expectation':kind,'payload':dict(lesson_id=lesson,item_id=item,prompt=card['prompt'],source=card.get('source',''),response=answer)}
                yield 'grammar','/api/grammar-review/item',case,grammar_check
    if suite in ('all','speaking'):
        for original in speaking.CASES['cases']:
            case={**original,'payload':{key:original[key] for key in ('task_type','prompt','transcript','expected_text')}}
            case['payload']['rubric_version']=speaking.CASES['rubricVersion']
            yield 'speaking','/api/speaking-text',case,speaking.check
    if suite in ('all','writing'):
        for case in writing.cases():
            yield 'writing','/api/writing',case,writing.check

def run(suite, output, token, transport=request, only_ids=None):
    selected=[job for job in jobs(suite) if only_ids is None or job[2]['id'] in only_ids]
    counts={'planned':len(selected),'passed':0,'failed':0,'blocked':0,'not_run':len(selected)}
    def emit(row):
        output.write(json.dumps(row,ensure_ascii=False)+'\n');output.flush()
    emit({'event':'start','suite':suite,'planned':len(selected),'syntheticOnly':True,'humanReviewRequired':True})
    try:
        health=transport('/health',token)
        available=health.get('language_backend_available', health.get('ollama_available'))
        ready=available is True and all(health.get(k) is True for k in ('ok','token_configured','language_model_ready'))
        emit({'event':'health','ready':ready,'language_model':health.get('language_model')})
        if not ready:
            return 2,counts
    except Exception as exc:
        emit({'event':'health','ready':False,'errorType':type(exc).__name__})
        return 2,counts
    for skill,path,case,check in selected:
        start=time.monotonic()
        try:
            result=transport(path,token,case['payload'])
            try: passed=check(case,result) is True
            except (TypeError,ValueError,KeyError,AttributeError): passed=False
        except Exception as exc:
            counts['blocked']+=1;counts['not_run']-=1
            emit({'event':'case','skill':skill,'id':case['id'],'status':'blocked','errorType':type(exc).__name__,'httpStatus':exc.code if isinstance(exc,HTTPError) else None})
            # A rejected individual assessment is recorded, never silently passed.
            # Continue only for a case-level error; service/auth failures stop the suite.
            if isinstance(exc, HTTPError) and exc.code in (422, 502):
                print(json.dumps({'case':case['id'],'status':'blocked','httpStatus':exc.code}),file=sys.stderr,flush=True)
                continue
            break
        counts['not_run']-=1;counts['passed' if passed else 'failed']+=1
        emit({'event':'case','skill':skill,'id':case['id'],'expectation':case['expectation'],'status':'pass' if passed else 'fail','seconds':round(time.monotonic()-start,2),'input':case['payload'],'result':result})
    return (2 if counts['blocked'] else 1 if counts['failed'] else 0),counts

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--suite',choices=('all','grammar','speaking','writing'),default='all')
    parser.add_argument('--output',type=Path,required=True,help='New private JSONL path; existing files are not overwritten')
    parser.add_argument('--remaining-from',type=Path,help='Previous synthetic JSONL; run every case not previously passed')
    parser.add_argument('--grammar-lesson', choices=sorted({lesson for lesson,_ in grammar.CASES}), help='Run one independent grammar lesson shard; full criteria unchanged')
    parser.add_argument('--case-id', action='append', help='Exact synthetic case ID; repeat to select a diagnostic subset')
    args=parser.parse_args()
    if args.grammar_lesson and args.suite != 'grammar':
        parser.error('--grammar-lesson requires --suite grammar')
    token=os.environ.get('SPEAKBASE_AI_TOKEN','')
    if not token: parser.error('Set SPEAKBASE_AI_TOKEN privately before running. No requests sent.')
    only_ids=None
    if args.case_id and (args.remaining_from or args.grammar_lesson):
        parser.error('--case-id cannot be combined with other selectors')
    if args.case_id:
        available={job[2]['id'] for job in jobs(args.suite)}
        if len(set(args.case_id))!=len(args.case_id) or not set(args.case_id)<=available:
            parser.error('Unknown or duplicate case ID in selected suite')
        only_ids=set(args.case_id)
    if args.remaining_from:
        previous=[json.loads(line) for line in args.remaining_from.read_text(encoding='utf-8').splitlines() if line.strip()]
        if not any(row.get('event')=='start' and row.get('syntheticOnly') is True and row.get('suite')==args.suite for row in previous):
            parser.error('Previous artifact must be the same synthetic suite')
        passed={row.get('id') for row in previous if row.get('event')=='case' and row.get('status')=='pass'}
        only_ids={job[2]['id'] for job in jobs(args.suite)}-passed
    if args.grammar_lesson:
        shard={job[2]['id'] for job in jobs('grammar') if job[2]['payload']['lesson_id']==args.grammar_lesson}
        only_ids=shard if only_ids is None else only_ids & shard
    with args.output.open('x',encoding='utf-8') as output:
        code,counts=run(args.suite,output,token,only_ids=only_ids)
        output.write(json.dumps({'event':'summary',**counts,'humanReviewRequired':True})+'\n')
    print(json.dumps(counts),file=sys.stderr)
    return code

if __name__=='__main__':raise SystemExit(main())
