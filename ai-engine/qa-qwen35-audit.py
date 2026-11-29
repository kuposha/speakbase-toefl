"""Verify complete synthetic evidence only; cannot grant release approval."""
import json,sys
from pathlib import Path
from run_acceptance import jobs
root=Path(sys.argv[1])
expected={job[2]['id'] for job in jobs('all')}
assert len(expected)==112
seen={}
for folder in sorted(root.glob('full-*')):
    provenance=json.loads((folder/'model-provenance.json').read_text())
    assert any(m['name']=='qwen3.5:9b' and m['digest']=='56671c2ab9385f9cfcb404638e32cd62d88e3501d44822208363c010179a3c90' for m in provenance['models'])
    for p in folder.glob('*.jsonl'):
        rows=[json.loads(line) for line in p.read_text(encoding='utf-8').splitlines()]
        case=[r for r in rows if r.get('event')=='case']
        assert len(case)==1
        row=case[0]
        assert row['id'] not in seen and row['id'] in expected
        assert any(r.get('event')=='health' and r.get('ready') is True and r.get('language_model')=='qwen3.5:9b' for r in rows)
        seen[row['id']]=row['status']
missing=expected-set(seen)
passed=sum(v=='pass' for v in seen.values())
print(json.dumps({'planned':112,'passed':passed,'failed':sum(v=='fail' for v in seen.values()),'blocked':sum(v=='blocked' for v in seen.values()),'missing':sorted(missing),'humanReviewRequired':True},ensure_ascii=False))
if missing or passed!=112: raise SystemExit(1)
