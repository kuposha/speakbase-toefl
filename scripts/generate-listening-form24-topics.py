"""Synthesize a new review-only set from the exact tested manifest. Never overwrite the repo."""
import argparse
import hashlib
import json
from pathlib import Path
import wave
from piper import PiperVoice

ROOT=Path(__file__).resolve().parents[1]
def sha(b):return hashlib.sha256(b).hexdigest()
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--manifest',type=Path,required=True)
    parser.add_argument('--model',type=Path,required=True)
    parser.add_argument('--output',type=Path,required=True)
    args=parser.parse_args()
    p=json.loads(args.manifest.read_text(encoding='utf-8'))
    proposal=json.loads((ROOT/'qa/listening-form24-topic-rewrite.json').read_text(encoding='utf-8'))
    assert p['candidateVersion']==proposal['candidateVersion'] and not p['activationAllowed'] and not p['active']
    assert len(p['items'])==len(proposal['items'])==17
    model=args.model.resolve();cfg=Path(str(model)+'.json')
    assert sha(model.read_bytes())=='5d4f08ba6a2a48c44592eed3ce56bf85e9de3dd4e20df90541ae68a8310c029a'
    assert sha(cfg.read_bytes())=='7e1f4634af596d83cca997fb7a931ba80b70f8a316a2655ee69c55365e0ace14'
    assert json.loads(cfg.read_text())['language']['code'].startswith('en')
    output=args.output.resolve();assert not output.exists() and ROOT.resolve() not in output.parents
    for i,(r,item) in enumerate(zip(p['items'],proposal['items'])):
        assert r['form']==item['form']==24 and r['pos']==item['pos']==i
        assert r['audio']==item['audio']==f'audio/exam-listening-topic-20261201/24-{i+1}.wav'
        assert r['source']==item['source'] and sha(r['source'].encode())==r['sourceSha256']
    voice=PiperVoice.load(model,config_path=cfg)
    output.mkdir()
    log={'candidateVersion':p['candidateVersion'],'modelSha256':sha(model.read_bytes()),'configSha256':sha(cfg.read_bytes()),'humanListeningReview':'pending','active':False,'activationAllowed':False,'items':[]}
    for r in p['items']:
        wav=output/Path(r['audio']).name
        with wave.open(str(wav),'wb') as f:voice.synthesize_wav(r['source'],f)
        with wave.open(str(wav),'rb') as f:
            rate=f.getframerate();seconds=f.getnframes()/rate
            assert rate>=16000 and f.getnchannels()==1 and f.getsampwidth()==2 and .6<=seconds<=20
        log['items'].append({**r,'audioSha256':sha(wav.read_bytes()),'seconds':round(seconds,3)})
        print(wav.name,round(seconds,3),flush=True)
    assert len({x['audioSha256'] for x in log['items']})==17
    (output/'generation-log.json').write_text(json.dumps(log,indent=2)+'\n',encoding='utf-8')
    print('17 review-only WAV files synthesized; speech content and naturalness not independently verified.')
if __name__=='__main__':main()
