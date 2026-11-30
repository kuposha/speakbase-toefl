# Cloud AI qualification candidate (not production)
Base: integration/package42 at 6d646c3. Only AI engine changes; no release approval or account changes.
Candidate: Workers AI @cf/meta/llama-3.3-70b-instruct-fp8-fast.
Qwen3 30B is deprecated as of 2026-11-20; do not select it.
Sources checked 2026-11-30:
- https://developers.cloudflare.com/workers-ai/features/json-mode/
- https://developers.cloudflare.com/workers-ai/models/llama-3.3-70b-instruct-fp8-fast/
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/platform/data-usage/

Default remains Ollama. Cloud mode is only for isolated synthetic qualification, not user traffic.
No account, paid plan, paid credits or API token was created by this change.
Enable only after confirming eligibility and access in the user's jurisdiction, provider terms, and Workers Free with no billing upgrade/credits.
Use server-side secrets SB_CF_ACCOUNT_ID and SB_CF_API_TOKEN with least privilege. Never place tokens in browser, GitHub Pages, logs or chat.
Set SB_CF_FREE_PLAN_CONFIRMED=yes, SB_AI_BACKEND=cloudflare-qualification, SB_CF_QUOTA_DB to an absolute path on persistent private storage, and a distinct random SPEAKBASE_AI_TOKEN.
Start uvicorn on loopback only. No public endpoint is authorized by this branch.
The existing 112-case run_acceptance.py uses real synthetic health and preserves original scoring checks.
Start with a small subset, manually review exact quotes, alternatives, Russian feedback and substantive scoring, then complete all 112 distinct cases for the same model/provider/version where available.
A local SQLite reservation ledger caps conservative estimated neurons at 9000/day UTC, counts retries and probes, reserves before network, and never refunds failures.
The provider's actual Free-plan hard limit (10000 neurons/day) is the authoritative no-charge protection; the local estimate does not guarantee billing on a paid plan. Shared accounts and resets can affect quota.
Do not reset or discard ledger to bypass the cap. A 70B model may require multiple days for full qualification under this budget; do not increase cap or upgrade.
Provider availability from the user's network is unverified. Provider health is a real synthetic generation, not a local configuration check.
Offline tests use mocks only; no claim of model accuracy. Speech pronunciation still needs separate real audio tests.
Production requires independent always-on HTTPS hosting for the Python service, authentication tied to real Supabase users (not a shared browser token), abuse control, persistent quota ledger, privacy approval, and separate release approval. No provider secrets or real learner data in the diagnostic workflow.
