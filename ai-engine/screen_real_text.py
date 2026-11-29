"""Small real-model screening, using six existing synthetic cases only.
No personal answers, no commercial API, no claim of model calibration.
"""
import json
import os
import sys
import time
from pathlib import Path
from urllib.error import HTTPError
from run_acceptance import jobs, request, OPENER, BASE

def main():
    token = os.environ.get('SPEAKBASE_AI_TOKEN', '')
    if not token:
        raise SystemExit('Missing ephemeral token; no request made.')
    output = Path(sys.argv[1])
    selected = []
    for skill, expectations in [('grammar', ('correct', 'error')), ('writing', ('model', 'offtopic')), ('speaking', ('strong', 'offtopic'))]:
        pool = list(jobs(skill))
        for expectation in expectations:
            matches = [job for job in pool if job[2]['expectation'] == expectation]
            if not matches and skill == 'writing' and expectation == 'model':
                matches = [job for job in pool if job[2]['expectation'] not in ('partial', 'offtopic')]
            if not matches:
                raise RuntimeError(f'Missing existing screening case: {skill}/{expectation}')
            selected.append(matches[0])
    counts = dict(planned=len(selected), passed=0, failed=0, blocked=0)
    with output.open('x', encoding='utf-8') as stream:
        def emit(row):
            stream.write(json.dumps(row, ensure_ascii=False)+'\n')
            stream.flush()
        emit({'event':'start','syntheticOnly':True,'audioAssessed':False,'humanReviewRequired':True})
        try:
            health = request('/health', token)
            with OPENER.open('http://127.0.0.1:11434/api/tags', timeout=5) as response:
                models = json.load(response)['models']
            ready = all(health.get(k) is True for k in ('ok','token_configured','ollama_available','language_model_ready'))
            emit({'event':'health','ready':ready,'language_model':health.get('language_model'),'modelDigests':[{'name':m.get('name'),'digest':m.get('digest')} for m in models]})
            if not ready:
                return 2
        except Exception as exc:
            emit({'event':'health','ready':False,'errorType':type(exc).__name__})
            return 2
        for skill, endpoint, case, check in selected:
            start = time.monotonic()
            try:
                result = request(endpoint, token, case['payload'])
                passed = check(case, result) is True
                counts['passed' if passed else 'failed'] += 1
                emit({'event':'case','skill':skill,'id':case['id'],'status':'pass' if passed else 'fail','seconds':round(time.monotonic()-start,2),'input':case['payload'],'result':result})
            except Exception as exc:
                counts['blocked'] += 1
                emit({'event':'case','skill':skill,'id':case['id'],'status':'blocked','errorType':type(exc).__name__,'httpStatus':exc.code if isinstance(exc,HTTPError) else None})
        emit({'event':'summary',**counts,'humanReviewRequired':True,'audioAssessed':False})
    print(json.dumps(counts))
    return 2 if counts['blocked'] else 1 if counts['failed'] else 0

if __name__ == '__main__':
    raise SystemExit(main())
