#!/usr/bin/env bash
set -euo pipefail
mode="$1"
export OLLAMA_MODEL=qwen3.5:4b-q4_K_M OLLAMA_URL=http://127.0.0.1:11434
export SPEAKBASE_AI_TOKEN="$(openssl rand -hex 32)"
echo "::add-mask::$SPEAKBASE_AI_TOKEN"
image='ollama/ollama@sha256:7e8c7ba387b11b09dcce1eff1118b1ab433564ed263434a7730c209f2ee346f4'
out="$RUNNER_TEMP/qwen35-4b-evidence"
mkdir -p "$out"
docker pull "$image"
docker run -d --name sb-qwen35 --cpus=4 --memory=6g --memory-swap=6g -e OLLAMA_CONTEXT_LENGTH=4096 -e OLLAMA_NUM_PARALLEL=1 -e OLLAMA_MAX_LOADED_MODELS=1 -e OLLAMA_NO_CLOUD=1 -p 127.0.0.1:11434:11434 "$image"
pid=''
cleanup(){ if [[ -n "$pid" ]]; then kill "$pid" 2>/dev/null || true; fi; docker rm -f sb-qwen35 >/dev/null 2>&1 || true; }
trap cleanup EXIT
for i in {1..30}; do curl -fsS http://127.0.0.1:11434/api/tags >/dev/null && break; sleep 2; done
docker exec sb-qwen35 ollama pull "$OLLAMA_MODEL"
curl -fsS http://127.0.0.1:11434/api/tags > "$out/model-provenance.json"
python - "$out/model-provenance.json" <<'PY'
import json,sys
data=json.load(open(sys.argv[1]))
assert any(m['name']=='qwen3.5:4b-q4_K_M' and m['digest']=='d8b0f5e9760cd1682034f292d7ef72ec46f432149be0df7574bf2d6e92e38c04' and m['size'] <= 4_000_000_000 for m in data['models']), 'Unexpected model revision or size; review first'
PY
python -c 'import logging,uvicorn; logging.getLogger("speakbase.inference").setLevel(logging.INFO); logging.basicConfig(level=logging.INFO,format="%(message)s"); uvicorn.run("app:app",host="127.0.0.1",port=8765)' > "$RUNNER_TEMP/ai-server.log" 2>&1 &
pid=$!
for i in {1..30}; do curl -fsS -H "X-Speakbase-Token: $SPEAKBASE_AI_TOKEN" http://127.0.0.1:8765/health >/dev/null && break; sleep 1; done
[[ "$mode" == gate ]]
for case in $SB_CASES; do printf '%s\t%s\n' "$SB_SUITE" "$case"; done > "$out/manifest.tsv"
failed=0
while IFS=$'\t' read -r suite case; do
  python run_acceptance.py --suite "$suite" --case-id "$case" --output "$out/$case.jsonl" || failed=1
done < "$out/manifest.tsv"
# Save safe categories, never raw request/model errors or credentials.
python - "$RUNNER_TEMP/ai-server.log" "$out" <<'PY'
import pathlib,sys,re,json
root=pathlib.Path(sys.argv[2])
for p in sorted(root.glob('*.jsonl')):
    for line in p.read_text(encoding='utf-8').splitlines():
        row=json.loads(line)
        if row.get('event')=='case': print({k:row.get(k) for k in ('id','status','seconds','httpStatus')})
lines=pathlib.Path(sys.argv[1]).read_text(encoding='utf-8',errors='replace').splitlines()
safe=[line.strip() for line in lines if re.fullmatch(r'Structured assessment rejected, attempt [12]/2, reason [a-z_]+|Model transport failed: [A-Za-z]+|Model inference counters: \{[a-z0-9_\":,]+\}',line.strip())]
(root/'safe-diagnostics.txt').write_text('\n'.join(safe),encoding='utf-8')
for line in safe: print(line)
PY
exit "$failed"
