"""Build a local listening-review page, not part of Pages packaging."""
from pathlib import Path
import html
import json
import csv
root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / "speaking29-audio-manifest.json").read_text(encoding="utf-8"))
log = json.loads((root / "audio/exam-speaking-29/generation-log.json").read_text(encoding="utf-8"))
assert len(manifest["items"]) == len(log["items"]) == 96
assert log["humanListeningReview"] == "pending"
output = root / "qa"
output.mkdir(exist_ok=True)
durations = {x["audio"]: x["seconds"] for x in log["items"]}
rows = []
for r in manifest["items"]:
    filename = r["audio"]
    label = f'Form {r["form"]}, question {r["position"] + 1}'
    rows.append(f'<section><h2>{label}</h2><p>{html.escape(r["source"])}</p><audio controls preload="none" src="../{html.escape(filename, quote=True)}"></audio><p>{durations[filename]:.2f} s · Pending review</p></section>')
page = """<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; media-src 'self' file:"><title>SpeakBase — Speaking 29 listening review</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:780px;padding:24px;margin:auto;background:#f5f7fb;color:#14253b}section{padding:16px;margin:12px 0;background:white;border:1px solid #d5deeb;border-radius:12px}audio{max-width:100%;width:100%}h2{font-size:17px}</style><h1>Speaking 29: candidate recordings</h1><p>96 synthetic interview prompts. Compare each recording with its source text. Check intelligibility, word accuracy, pauses, pace and naturalness. Not approved for release; no accounts or network connections.</p>"""
(output / "speaking29-listening-review.html").write_text(page + "\n".join(rows) + "</html>\n", encoding="utf-8")
with (output / "speaking29-listening-review.csv").open("w", encoding="utf-8-sig", newline="") as f:
    w = csv.writer(f)
    w.writerow(["form", "question", "audio", "source", "seconds", "word_accuracy", "intelligibility", "pace", "naturalness", "reviewer", "decision", "notes"])
    for r in manifest["items"]:
        w.writerow([r["form"], r["position"] + 1, r["audio"], r["source"], durations[r["audio"]], "", "", "", "", "", "pending", ""])
print("Prepared 96 review rows; no listening approval asserted.")
