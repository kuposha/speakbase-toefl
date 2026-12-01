"""Read existing full-decode audit and prioritise real listening review.
No recognition, speech quality scoring or automatic acceptance.
"""
import argparse
import collections
import csv
import hashlib
import json
from pathlib import Path
import re
import statistics
import subprocess

ROOT=Path(__file__).resolve().parents[1]
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--csv',type=Path,required=True)
    p.add_argument('--output',type=Path,required=True)
    args=p.parse_args()
    with args.csv.open(encoding='utf-8-sig',newline='') as f:
        rows=list(csv.DictReader(f))
    assert len(rows)==1064 and len({r['path'] for r in rows})==1064
    process=subprocess.run(['node',str(ROOT/'scripts/exam-audio-inventory.cjs'),'--manifest-only'],cwd=ROOT,capture_output=True,text=True)
    assert process.returncode in (0,1)
    inventory={r['path']:r for r in json.loads(process.stdout)['rows']}
    assert len(inventory)==1056
    expected=set(inventory)|{f'audio/{i}-{j}.mp3' for i in range(4) for j in range(2)}
    assert set(r['path'] for r in rows)==expected
    groups=collections.defaultdict(list);binary=collections.defaultdict(list);queue=[]
    for r in rows:
        path=r['path'];kind='legacy-practice'
        inv=inventory.get(path)
        if inv:
            assert r['expected_text']==inv['source']
            assert r['source_sha256']==inv['sourceSha256']
            assert json.loads(r['uses'])==inv['uses']
            assert hashlib.sha256(r['expected_text'].encode('utf-8')).hexdigest()==r['source_sha256']
            uses=inv['uses']
            if uses[0]['section']=='Listening':
                def group(p):return 'response' if p<17 else 'conversation' if p<27 else 'announcement' if p<35 else 'academic-talk'
                kinds={group(u['position']) for u in uses};assert len(kinds)==1
                kind='listening-'+next(iter(kinds))
            else:kind='speaking-current' if path.startswith('audio/exam-speaking-29/') else 'speaking-legacy'
        if r['sha256']:
            assert hashlib.sha256((ROOT/path).read_bytes()).hexdigest()==r['sha256']
            if inv:binary[r['sha256']].append((path,r['source_sha256']))
        seconds=float(r['seconds']) if r['seconds'] else None
        text=r['expected_text']
        # Strip transcript speaker labels; WPM uses total audio duration including pauses.
        if kind=='listening-conversation':text=re.sub(r'(?m)^[^:\n]{1,30}:\s*','',text)
        words=len(re.findall(r"[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*",text))
        wpm=round(words/seconds*60,1) if words and seconds else None
        flags=[]
        if r['status']!='decoded':flags.append(r['status']+': '+r['flags'])
        if kind.startswith('listening-') and wpm is not None:
            if wpm<65 or wpm>240:flags.append('heuristic speech-rate outlier')
        entry={'path':path,'status':r['status'],'seconds':seconds,'words':words,'estimatedWordsPerMinute':wpm,'sourceSha256':r['source_sha256'],'audioSha256':r['sha256'],'flags':flags,'humanReview':'pending'}
        groups[kind].append(entry)
        if flags:queue.append(entry)
    duplicates=[]
    for digest,entries in binary.items():
        if len({s for _,s in entries})>1:duplicates.append({'audioSha256':digest,'pathsAndSourceHashes':entries})
    stats={}
    for kind,entries in sorted(groups.items()):
        durations=[x['seconds'] for x in entries if x['seconds'] is not None]
        rates=[x['estimatedWordsPerMinute'] for x in entries if x['estimatedWordsPerMinute'] is not None]
        stats[kind]={'files':len(entries),'statusCounts':dict(collections.Counter(x['status'] for x in entries)),'durationSeconds':round(sum(durations),2),'medianEstimatedWordsPerMinute':round(statistics.median(rates),1) if rates else None,'flaggedFiles':sum(bool(x['flags']) for x in entries)}
    assert sum(v['files'] for v in stats.values())==1064
    result={'files':1064,'statusCounts':dict(collections.Counter(r['status'] for r in rows)),'groups':stats,'queue':queue,'identicalBytesDifferentText':duplicates,'audioAcceptance':'pending','speechRecognitionPerformed':False,'humanListeningPerformed':False,'rateThresholdIsHeuristic':True,'activationAllowed':False}
    with args.output.open('x',encoding='utf-8') as f:json.dump(result,f,ensure_ascii=False,indent=2)
    print(json.dumps({k:v for k,v in result.items() if k not in ('queue','identicalBytesDifferentText')},ensure_ascii=False))
    return 0 if all(r['status']=='decoded' for r in rows) and not duplicates else 1
if __name__=='__main__':raise SystemExit(main())
