"""Independently verify synthetic evidence; never grant release approval."""
import json
import sys
from pathlib import Path
from run_acceptance import jobs

MODEL = 'qwen3.5:9b'
DIGEST = '56671c2ab9385f9cfcb404638e32cd62d88e3501d44822208363c010179a3c90'
SHARDS = 12

def require(condition, message):
    if not condition:
        raise ValueError(message)

def inspect_case(rows, job):
    skill, _, case, check = job
    cid = case['id']
    require(isinstance(rows, list) and all(isinstance(r, dict) for r in rows), cid + ': invalid rows')
    require([r.get('event') for r in rows] == ['start', 'health', 'case', 'summary'], cid + ': invalid event sequence')
    start, health, row, summary = rows
    require(start.get('suite') == skill and start.get('planned') == 1
            and start.get('syntheticOnly') is True and start.get('humanReviewRequired') is True, cid + ': invalid start')
    require(health.get('ready') is True and health.get('language_model') == MODEL, cid + ': model not ready')
    require(row.get('id') == cid and row.get('skill') == skill, cid + ': case identity mismatch')
    status = row.get('status')
    require(status in ('pass', 'fail', 'blocked'), cid + ': invalid status')
    if status != 'blocked':
        require(row.get('input') == case['payload'] and row.get('expectation') == case['expectation'], cid + ': original input or expectation changed')
        result = row.get('result')
        require(isinstance(result, dict), cid + ': missing assessment')
        try:
            derived = 'pass' if check(case, result) is True else 'fail'
        except (TypeError, ValueError, KeyError, AttributeError):
            derived = 'fail'
        require(status == derived, cid + ': recorded status disagrees with original rubric')
    else:
        require(isinstance(row.get('errorType'), str) and bool(row['errorType']), cid + ': missing failure evidence')
        require('result' not in row, cid + ': blocked case contains assessment')
    counts = {'planned': 1, 'passed': int(status == 'pass'), 'failed': int(status == 'fail'),
              'blocked': int(status == 'blocked'), 'not_run': 0}
    require(all(type(summary.get(k)) is int and summary[k] == v for k, v in counts.items())
            and summary.get('humanReviewRequired') is True, cid + ': invalid summary')
    return status

def audit(root, original_jobs=None):
    original_jobs = list(jobs('all') if original_jobs is None else original_jobs)
    require(len(original_jobs) == 112 and len({j[2]['id'] for j in original_jobs}) == 112, 'Original catalog must contain 112 distinct cases')
    root = Path(root)
    expected_folders = {f'full-{i}' for i in range(SHARDS)}
    require({p.name for p in root.glob('full-*')} == expected_folders, 'Missing or unexpected shard artifacts')
    seen = {}
    for shard in range(SHARDS):
        folder = root / f'full-{shard}'
        assigned = original_jobs[shard::SHARDS]
        provenance = json.loads((folder/'model-provenance.json').read_text(encoding='utf-8'))
        require(any(m.get('name') == MODEL and m.get('digest') == DIGEST for m in provenance['models']), f'Shard {shard}: model digest mismatch')
        manifest = (folder/'manifest.tsv').read_text(encoding='utf-8').splitlines()
        require(manifest == [skill+'\t'+case['id'] for skill, _, case, _ in assigned], f'Shard {shard}: manifest mismatch')
        require({p.name for p in folder.glob('*.jsonl')} == {j[2]['id']+'.jsonl' for j in assigned}, f'Shard {shard}: missing or unexpected case files')
        for job in assigned:
            cid = job[2]['id']
            rows = [json.loads(line) for line in (folder/(cid+'.jsonl')).read_text(encoding='utf-8').splitlines()]
            seen[cid] = inspect_case(rows, job)
    per_skill = {}
    for skill, _, case, _ in original_jobs:
        counts = per_skill.setdefault(skill, {'pass':0,'fail':0,'blocked':0})
        counts[seen[case['id']]] += 1
    return {'planned':112, 'passed':sum(v=='pass' for v in seen.values()),
            'failed':sum(v=='fail' for v in seen.values()), 'blocked':sum(v=='blocked' for v in seen.values()),
            'missing':[], 'perSkill':per_skill, 'humanReviewRequired':True, 'releaseApproved':False}

if __name__ == '__main__':
    try:
        report = audit(Path(sys.argv[1]))
    except (OSError, ValueError, TypeError, KeyError, AttributeError, IndexError) as exc:
        print(json.dumps({'evidenceValid':False,'reason':str(exc),'releaseApproved':False},ensure_ascii=False),file=sys.stderr)
        raise SystemExit(1)
    print(json.dumps(report,ensure_ascii=False))
    raise SystemExit(0 if report['passed']==112 else 1)
