"""Run synthetic Speaking29 text cases on a real local service; never sends personal records.
Usage: set SPEAKBASE_AI_TOKEN, then python speaking_acceptance.py > speaking-acceptance.jsonl
This is a sanity check, not a psychometric or pronunciation evaluation.
"""
import json, os, sys
from pathlib import Path
from urllib.request import Request, urlopen

CASES = json.loads((Path(__file__).parent / 'speaking29-acceptance-cases.json').read_text(encoding='utf-8'))

def check(case, result):
    if result.get('rubric_version') != CASES['rubricVersion'] or result.get('pronunciation_assessed') is not False:
        return False
    if case['expectation'] == 'exact':
        return result.get('task_type') == 'listen_repeat' and result.get('exactness_percent') == 100 and result.get('practice_estimate') == 5
    if case['expectation'] == 'omission':
        return result.get('task_type') == 'listen_repeat' and result.get('exactness_percent',100) < 100 and result.get('alignment_counts',{}).get('missing',0) >= 1
    if result.get('task_type') != 'interview_text':
        return False
    criteria = result.get('criteria', {})
    if case['expectation'] == 'offtopic':
        return criteria.get('task_response') == 0 and result.get('practice_estimate') == 0
    # Strong responses should be accepted irrespective of opinion or exact words.
    return criteria.get('task_response',0) >= 4 and result.get('practice_estimate',0) >= 4

def main():
    token = os.environ.get('SPEAKBASE_AI_TOKEN')
    if not token:
        raise SystemExit('SPEAKBASE_AI_TOKEN must be configured locally; no requests were sent.')
    failures = 0
    for case in CASES['cases']:
        data = {key:case[key] for key in ('task_type','prompt','transcript','expected_text')}
        data['rubric_version'] = CASES['rubricVersion']
        req = Request('http://127.0.0.1:8765/api/speaking-text',data=json.dumps(data).encode(),headers={'Content-Type':'application/json','X-Speakbase-Token':token})
        try:
            with urlopen(req,timeout=245) as response:
                result = json.load(response)
        except Exception as exc:
            print(f'Local AI request failed for {case["id"]}: {type(exc).__name__}',file=sys.stderr)
            return 2
        passed=check(case,result)
        failures+=not passed
        print(json.dumps({'id':case['id'],'expectation':case['expectation'],'passed':passed,'result':result},ensure_ascii=False),flush=True)
    print(f'{len(CASES["cases"])-failures}/{len(CASES["cases"])} automated sanity checks. Review all feedback and quotations manually; audio is not assessed.',file=sys.stderr)
    return 1 if failures else 0

if __name__ == '__main__':raise SystemExit(main())
