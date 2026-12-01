"""Consolidate exact coverage of independent ASR shards. Not acceptance."""
import json,sys
from pathlib import Path
from collections import Counter
kit=Path(sys.argv[1]);root=Path(sys.argv[2]);out=Path(sys.argv[3])
data=json.loads((kit/"review-data.json").read_text())
known={a["id"]:a for a in data["audio"]}
assert len(known)==960
seen={};models=[];counts=Counter();prior=Counter()
for i in range(4):
    p=root/f"asr-shard-{i}"
    prov=json.loads((p/"provenance.json").read_text())
    summary=json.loads((p/"summary.json").read_text())
    assert prov["shard"]==i and prov["shards"]==4 and prov["kitId"]==data["kitId"] and prov["sourceHash"]==data["sourceHash"]
    assert prov["naturalnessAssessed"] is False and prov["activationAllowed"] is False
    models.append(prov["modelFiles"])
    rows=[json.loads(line) for line in (p/"results.jsonl").read_text().splitlines()]
    assert len(rows)==summary["planned"]==summary["completed"]==240
    assert Counter(row["label"] for row in rows)==summary["counts"]
    for row in rows:
        a=known[row["id"]];assert row["id"] not in seen
        assert row["sourceHash"]==a["sourceHash"] and row["audioHash"]==a["audioHash"] and row["priority"]==a["priority"]
        assert row["label"] in ("exact","review","review-high"),"Unexpected unrecognized or failed item"
        assert row["reference"]==a["source"]
        seen[row["id"]]=row;counts[row["label"]]+=1
        if row["priority"]:prior[row["label"]]+=1
assert set(seen)==set(known) and all(m==models[0] for m in models)
assert sum(prior.values())==113
queue=sorted([row for row in seen.values() if row["label"]!="exact"],key=lambda x:(not x["priority"],x["label"]!="review-high",-x["wer"],x["id"]))
out.mkdir(parents=True,exist_ok=False)
summary={"kitId":data["kitId"],"audio":len(seen),"counts":dict(counts),"priority":dict(prior),"priorityTotal":113,"reviewQueue":len(queue),"humanListeningRequired":True,"naturalnessAssessed":False,"activationAllowed":False}
(out/"summary.json").write_text(json.dumps(summary,indent=2)+"\n")
(out/"review-queue.json").write_text(json.dumps(queue,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
(out/"all-results.jsonl").write_text("".join(json.dumps(row,ensure_ascii=False)+"\n" for row in seen.values()),encoding="utf-8")
print(json.dumps(summary,indent=2))
