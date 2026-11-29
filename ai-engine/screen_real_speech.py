"""Real speech-backend acceptance, using existing synthetic SpeakBase audio only."""
import io
import json
import os
import sys
import time
import wave
from pathlib import Path
import requests

ROOT = Path(__file__).resolve().parents[1]
BASE = 'http://127.0.0.1:8765'
TOKEN = os.environ.get('SPEAKBASE_AI_TOKEN', '')
VERSION = 'speaking-practice-2'
REFERENCE = 'Welcome to the visitor centre.'
WRONG_REFERENCE = 'The laboratory closes after the final experiment.'
def silence():
    b=io.BytesIO()
    with wave.open(b,'wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000)
        w.writeframes(b'\x00' * 16000 * 2 * 3)
    return b.getvalue()

def main():
    if not TOKEN:
        raise SystemExit('Missing ephemeral token')
    wav=(ROOT/'audio'/'exam-speaking'/'1-1.wav')
    if not wav.exists():
        wav=ROOT/'site'/'audio'/'exam-speaking'/'1-1.wav'
    data=wav.read_bytes()
    client=requests.Session();client.trust_env=False
    def send(name, audio, reference):
        start=time.monotonic()
        try:
            r=client.post(BASE+'/api/speaking',headers={'X-Speakbase-Token':TOKEN},
                data={'task_type':'listen_repeat','prompt':'Repeat what you heard.',
                      'expected_text':reference,'rubric_version':VERSION},
                files={'file':('fixture.wav',audio,'audio/wav')},timeout=900,allow_redirects=False)
            try: result=r.json()
            except ValueError: result={}
            return {'case':name,'http':r.status_code,'seconds':round(time.monotonic()-start,2),'result':result}
        except requests.RequestException as exc:
            return {'case':name,'http':None,'errorType':type(exc).__name__}
    with Path(sys.argv[1]).open('x',encoding='utf-8') as out:
        def emit(row):
            out.write(json.dumps(row,ensure_ascii=False)+'\n');out.flush()
        emit({'event':'start','syntheticOnly':True,'reference':REFERENCE,'humanReviewRequired':True})
        matched=send('matching_reference',data,REFERENCE);emit(matched)
        mismatch=send('unrelated_reference',data,WRONG_REFERENCE);emit(mismatch)
        quiet=send('silence',silence(),REFERENCE);emit(quiet)
        corrupt=send('invalid_wav',b'not a wave container',REFERENCE);emit(corrupt)
        def valid(row):
            x=row.get('result',{});p=x.get('pronunciation',{})
            return row.get('http')==200 and x.get('reliable') is True and x.get('pronunciation_assessed') is True and x.get('rubric_version')==VERSION and type(x.get('practice_estimate')) is int and 0<=x['practice_estimate']<=5 and type(p.get('scores',{}).get('accuracy')) in (int,float) and bool(p.get('transcript'))
        x=matched.get('result',{});y=mismatch.get('result',{});z=quiet.get('result',{})
        checks={
            'matched_real_acoustics':valid(matched) and x.get('exactness_percent',0)>=60 and x.get('practice_estimate',0)>=3,
            'mismatch_not_high_score':(valid(mismatch) and y.get('practice_estimate',5)<x.get('practice_estimate',0)) or (mismatch.get('http')==200 and y.get('reliable') is False and y.get('practice_estimate') is None),
            'silence_not_scored':quiet.get('http')==422 or (quiet.get('http')==200 and z.get('reliable') is False and z.get('practice_estimate') is None),
            'invalid_wav_rejected':corrupt.get('http') in (415,422)
        }
        emit({'event':'summary','checks':checks,'passed':sum(checks.values()),'planned':len(checks),'humanReviewRequired':True})
        print(json.dumps(checks))
    return 0 if all(checks.values()) else 1

if __name__=='__main__':
    raise SystemExit(main())
