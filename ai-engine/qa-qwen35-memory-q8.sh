#!/usr/bin/env bash
set -euo pipefail
mode="$1"
export OLLAMA_MODEL=qwen3.5:9b OLLAMA_URL=http://127.0.0.1:11434
export SPEAKBASE_AI_TOKEN="$(openssl rand -hex 32)"
echo "::add-mask::$SPEAKBASE_AI_TOKEN"
image='ollama/ollama@sha256:7e8c7ba387b11b09dcce1eff1118b1ab433564ed263434a7730c209f2ee346f4'
out="$RUNNER_TEMP/qwen35-evidence"
free -h
nproc
mkdir -p "$out"
docker pull "$image"
case "${SB_MEMORY_GIB:?Set exact test memory limit}" in 6|8) ;; *) exit 2 ;; esac
limit="${SB_MEMORY_GIB}g"
docker run -d --name sb-qwen35 --cpus=4 --memory="$limit" --memory-swap="$limit" -e OLLAMA_CONTEXT_LENGTH=4096 -e OLLAMA_FLASH_ATTENTION=1 -e OLLAMA_KV_CACHE_TYPE=q8_0 -e OLLAMA_NUM_PARALLEL=1 -e OLLAMA_MAX_LOADED_MODELS=1 -e OLLAMA_NO_CLOUD=1 -p 127.0.0.1:11434:11434 "$image"
pid=''
cleanup(){
  code=$?
  set +e
  if [[ -n "$pid" ]]; then kill "$pid" 2>/dev/null || true; fi
  # Read only fixed resource counters, never container env or credentials.
  docker inspect --format '{"memoryLimitBytes":{{.HostConfig.Memory}},"memorySwapLimitBytes":{{.HostConfig.MemorySwap}},"nanoCpus":{{.HostConfig.NanoCpus}},"oomKilled":{{.State.OOMKilled}}}' sb-qwen35 > "$out/resource-limits.json"
  docker exec sb-qwen35 sh -c 'for f in memory.max memory.peak memory.current memory.swap.max memory.events; do echo "$f"; if [ -r /sys/fs/cgroup/$f ]; then cat /sys/fs/cgroup/$f; else echo unavailable; fi; done' > "$out/cgroup-memory.txt" 2>&1
  docker stats --no-stream --format '{{.MemUsage}} {{.MemPerc}} {{.CPUPerc}}' sb-qwen35 > "$out/final-docker-stats.txt" 2>&1
  for f in resource-limits.json cgroup-memory.txt final-docker-stats.txt; do echo "$f"; cat "$out/$f"; done
  docker rm -f sb-qwen35 >/dev/null 2>&1 || true
  exit "$code"
}
trap cleanup EXIT
for i in {1..30}; do curl -fsS http://127.0.0.1:11434/api/tags >/dev/null && break; sleep 2; done
docker exec sb-qwen35 ollama pull "$OLLAMA_MODEL"
curl -fsS http://127.0.0.1:11434/api/tags > "$out/model-provenance.json"
python - "$out/model-provenance.json" <<'PY'
import json,sys
data=json.load(open(sys.argv[1]))
assert any(m['name']=='qwen3.5:9b' and m['digest']=='56671c2ab9385f9cfcb404638e32cd62d88e3501d44822208363c010179a3c90' for m in data['models']), 'Model changed; review first'
PY
python -c 'import logging,uvicorn; logging.getLogger("speakbase.inference").setLevel(logging.INFO); logging.basicConfig(level=logging.INFO,format="%(message)s"); uvicorn.run("app:app",host="127.0.0.1",port=8765)' > "$RUNNER_TEMP/ai-server.log" 2>&1 &
pid=$!
for i in {1..30}; do curl -fsS -H "X-Speakbase-Token: $SPEAKBASE_AI_TOKEN" http://127.0.0.1:8765/health >/dev/null && break; sleep 1; done
if [[ "$mode" == gate ]]; then
  for case in $SB_CASES; do printf '%s\t%s\n' "$SB_SUITE" "$case"; done > "$out/manifest.tsv"
elif [[ "$mode" == full ]]; then
  python - "$SB_SHARD" > "$out/manifest.tsv" <<'PY'
import sys
from run_acceptance import jobs
all_jobs=list(jobs('all'))
assert len(all_jobs)==112 and len({j[2]['id'] for j in all_jobs})==112
shard=int(sys.argv[1])
assert 0<=shard<12
for i,(suite,path,case,check) in enumerate(all_jobs):
    if i%12==shard: print(suite+'\t'+case['id'])
PY
else exit 2; fi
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
