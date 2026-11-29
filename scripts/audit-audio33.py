"""Read-only technical audit of the approved SpeakBase audio inventory.
Decodes full files with ffmpeg, reports duration/RMS/clipping/SHA256. Not speech recognition or human listening.
"""
import argparse
import array
import csv
import hashlib
import json
import math
from pathlib import Path
import shutil
import subprocess
import sys

ROOT=Path(__file__).resolve().parents[1]
RATE=16000

def inspect_file(root, name, ffmpeg):
    parts=Path(name).parts
    if not parts or parts[0]!='audio' or Path(name).is_absolute() or any(p in ('..','.') for p in parts):
        raise ValueError('Unsafe audio path')
    file=root
    for part in parts:
        file=file/part
        if file.is_symlink():return {'status':'unsafe','flags':'symbolic link'}
    if not file.is_file():return {'status':'missing','flags':'file absent'}
    result={'sha256':hashlib.sha256(file.read_bytes()).hexdigest()}
    try:
        proc=subprocess.run([ffmpeg,'-nostdin','-v','error','-xerror','-i',str(file),'-map','0:a:0','-vn','-sn','-dn','-ac','1','-ar',str(RATE),'-f','s16le','-'],capture_output=True,timeout=60)
    except (OSError,subprocess.TimeoutExpired):return {**result,'status':'invalid','flags':'decoder unavailable or timeout'}
    if proc.returncode or not proc.stdout or len(proc.stdout)%2:return {**result,'status':'invalid','flags':'decode failed'}
    samples=array.array('h');samples.frombytes(proc.stdout)
    if sys.byteorder!='little':samples.byteswap()
    seconds=len(samples)/RATE
    rms=math.sqrt(sum(v*v for v in samples)/len(samples))
    dbfs=20*math.log10(max(rms,1e-10)/32768)
    clip=sum(abs(v)>=32760 for v in samples)/len(samples)
    flags=[]
    if seconds<.3 or seconds>180:flags.append('unusual duration')
    if dbfs<-45:flags.append('very quiet/silent')
    if clip>.01:flags.append('clipping >1%')
    return {**result,'status':'needs-review' if flags else 'decoded','seconds':round(seconds,3),'rms_dbfs':round(dbfs,2),'clipping_fraction':round(clip,5),'flags':'; '.join(flags)}

def inventory(root):
    proc=subprocess.run(['node',str(root/'scripts/exam-audio-inventory.cjs'),'--manifest-only'],cwd=root,capture_output=True,text=True)
    if proc.returncode not in (0,1):raise RuntimeError('Cannot read current exam bank')
    rows=json.loads(proc.stdout)['rows']
    output=[{'path':r['path'],'expected_text':r['source'],'source_sha256':r['sourceSha256'],'uses':json.dumps(r['uses'],ensure_ascii=False,separators=(',',':'))} for r in rows]
    output.extend({'path':f'audio/{i}-{j}.mp3','expected_text':'','source_sha256':'','uses':'legacy practice (review using actual exercise)'} for i in range(4) for j in range(2))
    if len(output)!=1064 or len({x['path'] for x in output})!=1064:raise ValueError('Unexpected inventory')
    return output

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--output',type=Path,required=True,help='New CSV; never overwrites existing review');p.add_argument('--ffmpeg',default='ffmpeg');args=p.parse_args()
    ffmpeg=shutil.which(args.ffmpeg)
    if not ffmpeg:p.error('ffmpeg is required for full decode; no header-only fallback')
    rows=inventory(ROOT);counts={};fields=['path','status','seconds','rms_dbfs','clipping_fraction','sha256','source_sha256','flags','uses','expected_text','human_review','review_notes']
    with args.output.open('x',encoding='utf-8-sig',newline='') as f:
        w=csv.DictWriter(f,fieldnames=fields);w.writeheader()
        for row in rows:
            data=inspect_file(ROOT,row['path'],ffmpeg);status=data['status'];counts[status]=counts.get(status,0)+1
            w.writerow({**row,**data,'human_review':'pending','review_notes':''});f.flush()
    print(json.dumps({'total':len(rows),'counts':counts,'humanReviewRequired':True},ensure_ascii=False))
    return 0 if counts.get('decoded',0)==len(rows) else 1
if __name__=='__main__':raise SystemExit(main())
