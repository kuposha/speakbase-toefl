"""Verify the exact 223 selected recordings and compare both raw recognitions."""
import json,sys
from pathlib import Path
from collections import Counter
from review_audio_asr import classify,norm
from review_audio_second_checkpoint import selected,HASH
kit,base,shards,out=map(Path,sys.argv[1:5]);d,known,planned=selected(kit,base)
expected={r['id']:r for r in planned};seen={};models=[]
for i in range(3):
    root=shards/f'second-shard-{i}';prov=json.loads((root/'provenance.json').read_text())
    assert prov['kitId']==d['kitId'] and prov['shard']==i and prov['modelFiles']['model.bin']==HASH and prov['activationAllowed'] is False
    models.append(prov['modelFiles'])
    rows=[json.loads(line) for line in (root/'results.jsonl').read_text().splitlines()]
    assert len(rows)==prov['planned']==len(planned[i::3])
    assert {r['id'] for r in rows}=={r['id'] for r in planned[i::3]}
    for r in rows:
        a=expected[r['id']]
        assert r['id'] not in seen and all(r[k]==a[k] for k in ('reference','audioHash','sourceHash')) and r['baselineLabel']==a['label'] and r['baselineRecognized']==a['recognized']
        assert all(r[k]==v for k,v in classify(r['reference'],r['recognized']).items())
        seen[r['id']]=r
assert set(seen)==set(expected) and all(m==models[0] for m in models)
counts=Counter();queue=[]
for r in seen.values():
    if r['baselineLabel']=='exact':category='control-exact' if r['label']=='exact' else 'control-disagrees'
    elif r['label']=='exact':category='second-exact'
    elif norm(r['baselineRecognized'])==norm(r['recognized']):category='both-same-discrepancy'
    else:category='different-discrepancies'
    counts[category]+=1;queue.append({**r,'comparison':category,'humanDecision':'pending'})
summary={'kitId':d['kitId'],'total':223,'previousFlags':199,'cleanControls':24,'counts':dict(counts),'naturalnessAssessed':False,'activationAllowed':False}
out.mkdir(parents=True,exist_ok=False)
(out/'summary.json').write_text(json.dumps(summary,indent=2)+'\n')
(out/'comparison.json').write_text(json.dumps(queue,indent=2,ensure_ascii=False)+'\n')
print(json.dumps(summary,indent=2))
for r in queue:
    if r['baselineLabel']=='review-high':
        print(json.dumps({k:r[k] for k in ('id','reference','baselineRecognized','recognized','comparison')},ensure_ascii=False))
