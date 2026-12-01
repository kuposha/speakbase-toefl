"""Run a bounded batch of original synthetic acceptance cases through real Cloudflare.
No HTTP listener, real accounts, browser credentials, or personal responses.
"""
import argparse
import hashlib
import json
import os
import re
from pathlib import Path
from urllib.error import HTTPError

import app
import cloudflare_transport as cf
from fastapi import HTTPException
from run_acceptance import jobs, run

MAX_CASES = 6

def original_cases():
    rows=list(jobs("all"))
    by_id={row[2]["id"]:row for row in rows}
    if len(rows)!=112 or len(by_id)!=112:
        raise ValueError("Original suite no longer contains 112 distinct cases")
    return by_id

def plan(ids):
    available=original_cases()
    if not 1<=len(ids)<=MAX_CASES or len(set(ids))!=len(ids) or not set(ids)<=set(available):
        raise ValueError("Select 1–6 distinct existing synthetic case IDs")
    return {case:available[case] for case in ids}

def fingerprint(row):
    skill,path,case,_=row
    raw=json.dumps([skill,path,case],ensure_ascii=False,sort_keys=True,separators=(",",":"))
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()

def qualification_fingerprint():
    root=Path(__file__).parent
    files=("app.py","scoring.py","cloudflare_transport.py","cloud_qualification.py",
           "run_acceptance.py","grammar_acceptance.py","writing_acceptance.py","speaking_acceptance.py",
           "grammar-catalog.json","writing-model-cases.json","speaking29-acceptance-cases.json")
    material={name:hashlib.sha256((root/name).read_bytes()).hexdigest() for name in files}
    material["originalCases"]={case:fingerprint(row) for case,row in original_cases().items()}
    return hashlib.sha256(json.dumps(material,sort_keys=True,separators=(",",":")).encode()).hexdigest()

def transport_for(selected):
    # Reject anything except byte-for-byte equivalent payloads from the original suite.
    allowed=[(row[1],row[2]["payload"]) for row in selected.values()]
    def transport(path,token,payload=None):
        if path=="/health" and payload is None:
            return app.health(token)
        if not any(path==route and payload==original for route,original in allowed):
            raise ValueError("Not an original selected synthetic case")
        try:
            if path=="/api/writing":
                return app.evaluate_writing(app.WritingPayload(**payload),token)
            if path=="/api/grammar-review/item":
                return app.evaluate_curriculum(app.CurriculumAnswer(**payload),token)
            if path=="/api/speaking-text":
                return app.evaluate_speaking_text(app.SpeakingTextPayload(**payload),token)
            raise ValueError("Unexpected endpoint")
        except HTTPException as error:
            raise HTTPError(path,error.status_code,"Assessment rejected",None,None) from None
    return transport

class PreflightError(ValueError):
    """Fixed diagnostic codes only; never includes credential values."""

def preflight(ids,output):
    try:
        selected=plan(ids)
    except ValueError:
        raise PreflightError("INVALID_SYNTHETIC_SELECTION") from None
    if app.AI_BACKEND!="cloudflare-qualification" or app.LANGUAGE_MODEL!=cf.MODEL:
        raise PreflightError("BACKEND_NOT_CONFIGURED")
    if os.getenv("SB_CF_FREE_PLAN_CONFIRMED")!="yes":
        raise PreflightError("FREE_PLAN_NOT_CONFIRMED")
    if not re.fullmatch(r"[a-fA-F0-9]{32}",os.getenv("SB_CF_ACCOUNT_ID","")):
        raise PreflightError("ACCOUNT_ID_FORMAT")
    if not os.getenv("SB_CF_API_TOKEN","").strip():
        raise PreflightError("API_TOKEN_MISSING")
    if os.getenv("SB_CF_API_TOKEN","")!=os.getenv("SB_CF_API_TOKEN","").strip():
        raise PreflightError("API_TOKEN_WHITESPACE")
    try:
        _,_,ledger=cf.config()
    except cf.CloudUnavailable:
        raise PreflightError("QUOTA_CONFIGURATION") from None
    if not Path(ledger).is_file():
        raise PreflightError("QUOTA_LEDGER_MISSING")
    token=app.AI_TOKEN
    if not token or len(token)<32:
        raise PreflightError("SERVICE_TOKEN_MISSING")
    if output.exists():
        raise FileExistsError("New output required")
    if not output.parent.is_dir():
        raise PreflightError("OUTPUT_PARENT_MISSING")
    return selected,token

def execute(ids,output):
    selected,token=preflight(ids,output)
    with output.open("x",encoding="utf-8") as f, cf.qualification_session():
        meta={"event":"cloud_qualification","provider":"cloudflare-workers-ai",
              "model":cf.MODEL,"modelRevisionVerified":False,"syntheticOnly":True,
              "qualificationFingerprint":qualification_fingerprint(),
              "fingerprints":{key:fingerprint(row) for key,row in selected.items()}}
        f.write(json.dumps(meta,sort_keys=True)+"\n")
        f.flush()
        code,counts=run("all",f,token,transport=transport_for(selected),only_ids=set(ids))
        f.write(json.dumps({"event":"summary",**counts,"humanReviewRequired":True,
                           "releaseApproved":False})+"\n")
    return code,counts

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--list",action="store_true",help="List original synthetic case IDs without inference")
    parser.add_argument("--case-id",action="append",default=[])
    parser.add_argument("--output",type=Path)
    args=parser.parse_args()
    if args.list:
        if args.case_id or args.output: parser.error("--list is read-only and exclusive")
        print("\n".join(original_cases()))
        return 0
    if not args.output: parser.error("A new private output file is required")
    try:
        code,counts=execute(args.case_id,args.output)
    except PreflightError as error:
        parser.exit(2,"Qualification preflight failed: "+str(error)+" (no inference started).\n")
    except (ValueError,OSError,cf.CloudUnavailable):
        parser.exit(2,"Qualification interrupted; verify local output or quota state.\n")
    print(json.dumps(counts,sort_keys=True))
    return code

if __name__=="__main__":
    raise SystemExit(main())
