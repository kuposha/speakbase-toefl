"""Audit local synthetic cloud reports without inference or release authorization.
This checks consistency, not authenticity of local files or hosted model weights.
"""
import argparse
import json
from pathlib import Path
import cloud_qualification as q

def next_batch(available, attempts):
    """Select only unresolved original cases; no inference or quota changes."""
    selected=[]
    # Fresh coverage first, failed/blocked evidence second. Rotate skills
    # to avoid spending all early batches on only one rubric.
    for missing in (True,False):
        pools={skill:[] for skill in ("grammar","writing","speaking")}
        for key,row in available.items():
            history=attempts.get(key,[])
            if "pass" in history or (not history)!=missing:
                continue
            pools[row[0]].append(key)
        while len(selected)<q.MAX_CASES and any(pools.values()):
            for skill in pools:
                if pools[skill] and len(selected)<q.MAX_CASES:
                    selected.append(pools[skill].pop(0))
    return selected

def audit(paths):
    available=q.original_cases()
    identity=q.qualification_fingerprint()
    attempts={}
    for path in paths:
        rows=[json.loads(line) for line in Path(path).read_text(encoding="utf-8").splitlines()]
        if len(rows)<4 or any(not isinstance(row,dict) for row in rows):
            raise ValueError("Incomplete report")
        meta,start,health,*body,summary=rows
        if (meta.get("event")!="cloud_qualification" or meta.get("provider")!="cloudflare-workers-ai"
            or meta.get("model")!=q.cf.MODEL or meta.get("qualificationFingerprint")!=identity
            or meta.get("modelRevisionVerified") is not False or meta.get("syntheticOnly") is not True):
            raise ValueError("Mismatched or missing evidence provenance")
        fingerprints=meta.get("fingerprints")
        if not isinstance(fingerprints,dict):
            raise ValueError("Missing selected case IDs")
        selected=q.plan(list(fingerprints))
        if fingerprints!={key:q.fingerprint(row) for key,row in selected.items()}:
            raise ValueError("Original case fingerprint mismatch")
        if (start.get("event")!="start" or start.get("suite")!="all"
            or start.get("planned")!=len(selected) or start.get("syntheticOnly") is not True
            or start.get("humanReviewRequired") is not True
            or health.get("event")!="health" or health.get("ready") is not True
            or health.get("language_model")!=q.cf.MODEL):
            raise ValueError("No matching real health evidence")
        seen=set()
        counts={"passed":0,"failed":0,"blocked":0}
        for row in body:
            key=row.get("id")
            status=row.get("status")
            if row.get("event")!="case" or key not in selected or key in seen or status not in {"pass","fail","blocked"}:
                raise ValueError("Unexpected or duplicate case result")
            skill,_,case,check=selected[key]
            if row.get("skill")!=skill:
                raise ValueError("Case skill mismatch")
            seen.add(key)
            if status!="blocked":
                if row.get("input")!=case["payload"] or row.get("expectation")!=case["expectation"]:
                    raise ValueError("Case input mismatch")
                result=row.get("result")
                if not isinstance(result,dict):
                    raise ValueError("Missing assessment")
                if skill!="speaking" or case["payload"].get("task_type")!="listen_repeat":
                    if result.get("model")!=q.cf.MODEL:
                        raise ValueError("Assessment model mismatch")
                try: passed=check(case,result) is True
                except (KeyError,TypeError,ValueError,AttributeError): passed=False
                if passed!=(status=="pass"):
                    raise ValueError("Recorded status disagrees with original check")
            history=attempts.setdefault(key,[])
            if "pass" in history:
                raise ValueError("Previously passed case repeated; preserve its original evidence")
            history.append(status)
            counts[{"pass":"passed","fail":"failed","blocked":"blocked"}[status]]+=1
        if (summary.get("event")!="summary" or summary.get("planned")!=len(selected)
            or summary.get("not_run")!=len(selected)-len(seen)
            or summary.get("humanReviewRequired") is not True or summary.get("releaseApproved") is not False
            or any(summary.get(k)!=v for k,v in counts.items())):
            raise ValueError("Summary counts or release flags mismatch")
    passed=sum(history[-1]=="pass" for history in attempts.values())
    failed=sum(history[-1]=="fail" for history in attempts.values())
    blocked=sum(history[-1]=="blocked" for history in attempts.values())
    return {"planned":112,"passed":passed,"failed":failed,"blocked":blocked,
            "missing":sorted(set(available)-set(attempts)),
            "failedIds":sorted(key for key,history in attempts.items() if history[-1]=="fail"),
            "blockedIds":sorted(key for key,history in attempts.items() if history[-1]=="blocked"),
            "nextBatch":next_batch(available,attempts),
            "retested":sum(len(history)>1 for history in attempts.values()),
            "machineChecksComplete":passed==112,
            "modelRevisionVerified":False,"humanReviewRequired":True,"releaseApproved":False}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reports",type=Path,nargs="+",help="Reports in chronological order")
    args=parser.parse_args()
    try: result=audit(args.reports)
    except (ValueError,OSError,KeyError,TypeError):
        parser.exit(2,"Evidence audit rejected; check provenance, case contents and counts.\n")
    print(json.dumps(result,ensure_ascii=False,indent=2))
    return 0 if result["machineChecksComplete"] else 1

if __name__=="__main__":
    raise SystemExit(main())
