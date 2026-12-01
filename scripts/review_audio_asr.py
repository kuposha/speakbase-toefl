"""Read-only local ASR cross-check of the exact 960 candidate audio files.

A discrepancy is a review flag, not proof of wrong audio. No naturalness,
accent or phoneme scores, no student data, no network during recognition.
"""
import argparse, hashlib, json, os, re, sys, time, unicodedata, subprocess, shutil
from pathlib import Path
from collections import Counter

def sha(b):
    return hashlib.sha256(b).hexdigest()

def norm(text):
    # Keep words and numbers; only Unicode/case/punctuation normalization.
    text = unicodedata.normalize("NFKC", text).casefold().replace("’","'")
    return re.findall(r"[a-z0-9]+(?:'[a-z0-9]+)*",text)

def align(a,b):
    # Exact Levenshtein with a reproducible tie order, not an ASR confidence.
    n,m=len(a),len(b)
    dp=[[0]*(m+1) for _ in range(n+1)]
    for i in range(n+1): dp[i][0]=i
    for j in range(m+1): dp[0][j]=j
    for i in range(1,n+1):
        for j in range(1,m+1):
            dp[i][j]=min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(a[i-1]!=b[j-1]))
    ops=[];i=n;j=m
    while i or j:
        if i and j and dp[i][j]==dp[i-1][j-1]+(a[i-1]!=b[j-1]):
            if a[i-1]!=b[j-1]:ops.append({"op":"substitution","expected":a[i-1],"heard":b[j-1]})
            i-=1;j-=1
        elif i and dp[i][j]==dp[i-1][j]+1:
            ops.append({"op":"deletion","expected":a[i-1]});i-=1
        else:
            assert j and dp[i][j]==dp[i][j-1]+1
            ops.append({"op":"insertion","heard":b[j-1]});j-=1
    assert len(ops)==dp[n][m]
    return dp[n][m],list(reversed(ops))

def classify(ref,heard):
    a,b=norm(ref),norm(heard)
    assert a
    edits,ops=align(a,b)
    wer=edits/len(a)
    label="exact" if edits==0 else "review-high" if not b or wer>=0.25 or edits>=5 else "review"
    return {"referenceWords":len(a),"recognizedWords":len(b),"edits":edits,"wer":round(wer,6),"label":label,"differences":ops}

def load_data(kit):
    d=json.loads((kit/"review-data.json").read_text(encoding="utf-8"))
    copy=dict(d);kid=copy.pop("kitId")
    # Original JS JSON.stringify used UTF-8 compact text; validate separately
    # using the generator manifest before this script. Here bind exact known kit.
    assert kid=="19bd100167be8ec4d61af989ee5133d3cfdfe07b160e70e8a954d0495fca54de"
    assert d["sourceHash"]=="ac7cbe311bfa506065465f230f5bb85edb38a9f4fd2aa74eeef29852d8610bcd"
    assert d["activationAllowed"] is False
    assert len(d["audio"])==960 and len({a["id"] for a in d["audio"]})==960
    assert sum(a["priority"] for a in d["audio"])==113
    return d

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--kit",type=Path,required=True);p.add_argument("--model",type=Path,required=True)
    p.add_argument("--shard",type=int,required=True);p.add_argument("--shards",type=int,default=4);p.add_argument("--out",type=Path,required=True)
    args=p.parse_args()
    assert 0<=args.shard<args.shards
    assert os.environ.get("HF_HUB_OFFLINE")=="1"
    from faster_whisper import WhisperModel
    import numpy as np
    ffmpeg=shutil.which('ffmpeg')
    assert ffmpeg, 'ffmpeg executable required'
    ffmpeg_version=subprocess.check_output([ffmpeg,'-version'],text=True).splitlines()[0]
    import importlib.metadata
    modeldir=args.model.resolve()
    files={x.name:sha(x.read_bytes()) for x in sorted(modeldir.iterdir()) if x.is_file()}
    assert files["model.bin"]=="2a166925539a16005f14ff328359f9b9adb9dc4fb631bb3b227526862e93e2ef"
    assert set(files)=={"config.json","model.bin","tokenizer.json","vocabulary.txt"}
    d=load_data(args.kit)
    rows=sorted(d["audio"],key=lambda x:(not x["priority"],x["id"]))
    selected=rows[args.shard::args.shards]
    out=args.out;out.mkdir(parents=True,exist_ok=False)
    provenance={"kitId":d["kitId"],"sourceHash":d["sourceHash"],"model":"Systran/faster-whisper-base.en","modelRevision":"3d3d5dee26484f91867d81cb899cfcf72b96be6c","modelFiles":files,"package":importlib.metadata.version("faster-whisper"),"ctranslate2":importlib.metadata.version("ctranslate2"),"device":"cpu","computeType":"int8","decoder":ffmpeg_version,"sampleRate":16000,"beamSize":5,"language":"en","shard":args.shard,"shards":args.shards,"planned":len(selected),"activationAllowed":False,"naturalnessAssessed":False}
    (out/"provenance.json").write_text(json.dumps(provenance,indent=2)+"\n",encoding="utf-8")
    model=WhisperModel(str(modeldir),device="cpu",compute_type="int8",cpu_threads=2,num_workers=1,local_files_only=True)
    counts=Counter();started=time.monotonic();consecutive_errors=0
    with (out/"results.jsonl").open("x",encoding="utf-8") as f:
        for i,row in enumerate(selected,1):
            assert re.fullmatch(r"audio/[a-z0-9-]+/[a-z0-9.-]+\.(wav|mp3)",row["path"])
            path=args.kit/row["path"]
            assert sha(path.read_bytes())==row["audioHash"] and sha(row["source"].encode())==row["sourceHash"]
            start=time.monotonic()
            try:
                # Decode with the independent system FFmpeg; newer PyAV removed
                # the metadata_errors argument used by this Whisper wrapper.
                pcm=subprocess.run([ffmpeg,"-nostdin","-v","error","-i",str(path),"-map","0:a:0","-ac","1","-ar","16000","-f","f32le","pipe:1"],check=True,capture_output=True,timeout=60).stdout
                samples=np.frombuffer(pcm,dtype="<f4").copy()
                assert 0<samples.size<=16000*600 and np.isfinite(samples).all(), "Invalid decoded PCM"
                segments,info=model.transcribe(samples,language="en",task="transcribe",beam_size=5,temperature=(0.0,),condition_on_previous_text=False,vad_filter=False,initial_prompt=None)
                heard=" ".join(s.text.strip() for s in segments).strip()
                diag=classify(row["source"],heard)
                result={"id":row["id"],"audioHash":row["audioHash"],"sourceHash":row["sourceHash"],"priority":row["priority"],"uses":row["uses"],"reference":row["source"],"recognized":heard,"seconds":round(time.monotonic()-start,2),**diag}
            except Exception as exc:
                result={"id":row["id"],"audioHash":row["audioHash"],"sourceHash":row["sourceHash"],"priority":row["priority"],"uses":row["uses"],"label":"error","errorType":type(exc).__name__,"diagnostic":str(exc)[:300]}
            if result['label']=='error':
                consecutive_errors+=1
                if consecutive_errors==1: print('First ASR error: '+result['errorType']+' '+result['diagnostic'],flush=True)
            else: consecutive_errors=0
            counts[result["label"]]+=1
            f.write(json.dumps(result,ensure_ascii=False)+"\n");f.flush()
            if consecutive_errors>=3: break  # Systemic failure; do not loop through the whole bank.
            if i%20==0 or i==len(selected):print(json.dumps({"completed":i,"planned":len(selected),"counts":counts,"seconds":round(time.monotonic()-started,1)}),flush=True)
    summary={"planned":len(selected),"completed":sum(counts.values()),"counts":dict(counts),"activationAllowed":False,"humanListeningRequired":True}
    (out/"summary.json").write_text(json.dumps(summary,indent=2)+"\n",encoding="utf-8")
    assert summary["completed"]==len(selected) and not counts["error"],"ASR transport/decode errors need triage"
if __name__=="__main__":main()
