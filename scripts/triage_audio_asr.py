"""Reconcile exact ASR evidence, prepare prioritized local listening queue.
No automated acceptance, no source changes, no student data.
"""
import json,sys,hashlib,re
from pathlib import Path
from collections import Counter
from review_audio_asr import load_data,sha,classify,norm
kit,report,out=map(Path,sys.argv[1:4])
d=load_data(kit)
known={a['id']:a for a in d['audio']}
rows=[json.loads(line) for line in (report/'all-results.jsonl').read_text().splitlines()]
assert len(rows)==len({r['id'] for r in rows})==960
assert set(known)=={r['id'] for r in rows}
assert Counter(r['label'] for r in rows)=={'exact':761,'review':189,'review-high':10}
def comparable(s):
    # Only spelling variants with the same ordinary lexical meaning. Do not
    # normalize numbers, units, negations, contractions, or homophones.
    pairs={'colour':'color','colours':'colors','coloured':'colored','centre':'center','centres':'centers','theatre':'theater','theatres':'theaters','organise':'organize','organised':'organized','organising':'organizing','organisation':'organization','organisations':'organizations','recognise':'recognize','recognised':'recognized','recognising':'recognizing','favour':'favor','favourite':'favorite','neighbour':'neighbor','neighbours':'neighbors','behaviour':'behavior','labour':'labor','honour':'honor','travelling':'traveling','travelled':'traveled','cancelled':'canceled','cancelling':'canceling','labelled':'labeled','modelling':'modeling','practise':'practice','practising':'practicing','practised':'practiced','analyse':'analyze','analysed':'analyzed','analysing':'analyzing','programme':'program','programmes':'programs','catalogue':'catalog','catalogues':'catalogs','grey':'gray','defence':'defense','licence':'license','offence':'offense','apologise':'apologize','apologised':'apologized','realise':'realize','realised':'realized','summarise':'summarize','summarised':'summarized'}
    return [pairs.get(w,w) for w in norm(s)]
neg={'not','never','no','none','neither','nor','without','cannot',"can't","don't","doesn't","didn't","won't","wouldn't","shouldn't","couldn't","isn't","aren't","wasn't","weren't","haven't","hasn't","hadn't","mustn't"}
numbers=set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion first second third fourth fifth sixth seventh eighth ninth tenth half quarter'.split())
critical=set('before after until unless except only all both either each every less more most least fewer above below increase decrease higher lower early late earlier later maximum minimum must may might can cannot required optional free paid refund closed open left right east west north south'.split())
def flags(r):
    a=known[r['id']]
    assert r['audioHash']==a['audioHash'] and r['sourceHash']==a['sourceHash']
    assert sha((kit/a['path']).read_bytes())==a['audioHash'] and sha(a['source'].encode())==a['sourceHash']
    assert r['reference']==a['source'] and r['uses']==a['uses'] and r['priority']==a['priority']
    assert all(r[k]==v for k,v in classify(r['reference'],r['recognized']).items())
    words=[v for edit in r['differences'] for k,v in edit.items() if k in ('expected','heard')]
    return {'negation':any(w in neg for w in words),'numbers':any(w in numbers or w.isdigit() for w in words),'meaningSensitive':any(w in critical for w in words),'spellingOnly':r['label']!='exact' and comparable(r['reference'])==comparable(r['recognized'])}
queue=[]
for r in rows:
    f=flags(r)
    if r['label']=='exact':continue
    q={**r,**f,'path':known[r['id']]['path'],'humanDecision':'pending'}
    q['tier']='critical' if r['label']=='review-high' or f['negation'] or f['numbers'] or f['meaningSensitive'] else 'spelling-candidate' if f['spellingOnly'] else 'other'
    queue.append(q)
assert len(queue)==199
queue.sort(key=lambda r:(r['tier']!='critical',not r['priority'],r['tier']=='spelling-candidate',-r['wer'],r['id']))
out.mkdir(parents=True,exist_ok=False)
summary={'kitId':d['kitId'],'rawAudio':960,'rawExact':761,'rawFlagged':199,'tiers':dict(Counter(r['tier'] for r in queue)),'flags':{key:sum(r[key] for r in queue) for key in ('negation','numbers','meaningSensitive','spellingOnly')},'priorityFlagged':sum(r['priority'] for r in queue),'humanReviewed':0,'activationAllowed':False}
(out/'summary.json').write_text(json.dumps(summary,indent=2)+'\n')
(out/'triage.json').write_text(json.dumps(queue,indent=2,ensure_ascii=False)+'\n')
# Create a self-contained HTML page with exact local clip links and no scripts.
import html,shutil
esc=html.escape
parts=['<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SpeakBase audio discrepancy review</title><style>body{font:16px/1.5 system-ui;max-width:920px;margin:auto;padding:20px}article{border-top:1px solid #bbb;padding:16px 0}audio{width:100%;max-width:480px}pre{white-space:pre-wrap;overflow-wrap:anywhere}code{overflow-wrap:anywhere}h2{font-size:18px}</style><h1>Audio discrepancy review — 199 flags</h1><p>ASR is a screening tool, not proof of audio error. Listen independently before accepting. All decisions pending; no activation.</p>']
for r in queue:
    p=r['path'];dest=out/p;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(kit/p,dest)
    assert sha(dest.read_bytes())==r['audioHash']
    parts.append(f'<article><h2>{esc(r["id"])} — {esc(r["tier"])}</h2><p>{esc(str(r["uses"]))}</p><audio controls preload="none" src="{esc(p,quote=True)}"></audio><details><summary>Reference and ASR evidence</summary><h3>Reference</h3><pre>{esc(r["reference"])}</pre><h3>ASR</h3><pre>{esc(r["recognized"])}</pre><p>{esc(str(r["differences"]))}</p></details><p><code>{esc(r["audioHash"])}</code></p></article>')
(out/'index.html').write_text('\n'.join(parts),encoding='utf-8')
print(json.dumps(summary,indent=2))
for r in queue:
    if r['label']=='review-high':
        print(json.dumps({k:r[k] for k in ('id','path','reference','recognized','differences','tier','priority')},ensure_ascii=False))
