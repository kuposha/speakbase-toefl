"""Repeat flagged audio + deterministic clean controls on a larger checkpoint.
Both checkpoints belong to Whisper family; agreement is not human approval.
"""
import argparse,json,os,re,subprocess,shutil,hashlib,time,importlib.metadata
from pathlib import Path
from collections import Counter
from review_audio_asr import load_data,sha,classify
MODEL='Systran/faster-whisper-small.en'
REV='d1d751a5f8271d482d14ca55d9e2deeebbae577f'
HASH='62b2a45b05ee59acb4a5341b33ee35e041395d378d418a18acfe4c9e768ee37a'
def selected(kit,baseline):
    d=load_data(kit);known={x['id']:x for x in d['audio']}
    rows=[json.loads(line) for line in (baseline/'all-results.jsonl').read_text().splitlines()]
    assert len(rows)==len({r['id'] for r in rows})==960 and set(known)=={r['id'] for r in rows}
    assert Counter(r['label'] for r in rows)=={'exact':761,'review':189,'review-high':10}
    for r in rows:
        a=known[r['id']]
        assert r['reference']==a['source'] and r['audioHash']==a['audioHash'] and r['sourceHash']==a['sourceHash']
    flagged=[r for r in rows if r['label']!='exact']
    controls=[]
    for group in ('exam-speaking-29','exam-listening-topic-20261201','exam-speaking','exam-listening'):
        available=[r for r in rows if r['label']=='exact' and r['id'].split('/')[1]==group]
        ranked=sorted(available,key=lambda r:sha(('control-v1:'+r['id']).encode()))
        assert len(ranked)>=6
        controls.extend(ranked[:6])
    chosen=sorted(flagged+controls,key=lambda r:(r['label']=='exact',r['label']!='review-high',not r['priority'],r['id']))
    assert len(chosen)==223 and len({r['id'] for r in chosen})==223
    return d,known,chosen
def main():
    p=argparse.ArgumentParser()
    p.add_argument('--kit',type=Path,required=True);p.add_argument('--baseline',type=Path,required=True);p.add_argument('--model',type=Path,required=True);p.add_argument('--out',type=Path,required=True);p.add_argument('--shard',type=int,required=True)
    a=p.parse_args()
    assert 0<=a.shard<3 and os.environ.get('HF_HUB_OFFLINE')=='1'
    from faster_whisper import WhisperModel
    import numpy as np
    ffmpeg=shutil.which('ffmpeg');assert ffmpeg
    files={x.name:sha(x.read_bytes()) for x in sorted(a.model.iterdir()) if x.is_file()}
    assert files['model.bin']==HASH and set(files)=={'config.json','model.bin','tokenizer.json','vocabulary.txt'}
    d,known,chosen=selected(a.kit,a.baseline)
    work=chosen[a.shard::3];a.out.mkdir(parents=True,exist_ok=False)
    prov={'kitId':d['kitId'],'model':MODEL,'revision':REV,'modelFiles':files,'shard':a.shard,'planned':len(work),'decoder':subprocess.check_output([ffmpeg,'-version'],text=True).splitlines()[0],'fasterWhisper':importlib.metadata.version('faster-whisper'),'ctranslate2':importlib.metadata.version('ctranslate2'),'activationAllowed':False}
    (a.out/'provenance.json').write_text(json.dumps(prov,indent=2))
    model=WhisperModel(str(a.model),device='cpu',compute_type='int8',cpu_threads=2,num_workers=1,local_files_only=True)
    count=Counter()
    with (a.out/'results.jsonl').open('x') as out:
        for i,r in enumerate(work,1):
            k=known[r['id']];path=a.kit/k['path'];assert sha(path.read_bytes())==r['audioHash'] and sha(k['source'].encode())==r['sourceHash']
            pcm=subprocess.run([ffmpeg,'-nostdin','-v','error','-i',str(path),'-map','0:a:0','-ac','1','-ar','16000','-f','f32le','pipe:1'],check=True,capture_output=True,timeout=60).stdout
            samples=np.frombuffer(pcm,dtype='<f4').copy()
            assert 0<samples.size<=16000*600 and np.isfinite(samples).all()
            seg,info=model.transcribe(samples,language='en',task='transcribe',beam_size=5,temperature=(0.0,),condition_on_previous_text=False,vad_filter=False,initial_prompt=None)
            heard=' '.join(s.text.strip() for s in seg).strip()
            diag=classify(r['reference'],heard)
            row={'id':r['id'],'sourceHash':r['sourceHash'],'audioHash':r['audioHash'],'reference':r['reference'],'baselineLabel':r['label'],'baselineRecognized':r['recognized'],'recognized':heard,**diag}
            out.write(json.dumps(row,ensure_ascii=False)+'\n');out.flush();count[diag['label']]+=1
            if i%10==0 or i==len(work):print(json.dumps({'done':i,'planned':len(work),'counts':count}),flush=True)
    assert sum(count.values())==len(work)
if __name__=='__main__':main()
