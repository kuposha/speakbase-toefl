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
Do not start a public or local cloud HTTP endpoint. The adapter now requires an in-process qualification context that ordinary API requests cannot set.
The dedicated cloud_qualification.py runner uses the original 112-case acceptance suite, existing application validators, real synthetic health and original scoring checks, without opening a listening port.
Create a new private persistent quota ledger file once (for example via Path(...).touch(exist_ok=False)); reuse it across days. Keep it outside the repository. Do not truncate or reset it. Use a new private report filename for each batch.
In the ai-engine directory, with the private environment variables configured:
```sh
python cloud_qualification.py --list
python cloud_qualification.py --case-id G-A1-05-E5-alternative --case-id G-A2-05-W1-error --output /private/reports/cloud-batch-01.jsonl
```
Only 1–6 distinct existing case IDs per batch. Arbitrary learner responses are rejected. Each report records provider/model ID and original case fingerprints; no immutable hosted weights digest is claimed. Repeat only failed or missing cases on an unchanged candidate; review all feedback manually. A complete passing set is still not authorization to release.
A local SQLite reservation ledger caps conservative estimated neurons at 9000/day UTC, counts retries and probes, reserves before network, and never refunds failures.
The provider's actual Free-plan hard limit (10000 neurons/day) is the authoritative no-charge protection; the local estimate does not guarantee billing on a paid plan. Shared accounts and resets can affect quota.
Do not reset or discard ledger to bypass the cap. A 70B model may require multiple days for full qualification under this budget; do not increase cap or upgrade.
Provider availability from the user's network is unverified. Provider health is a real synthetic generation, not a local configuration check.
Offline tests use mocks only; no claim of model accuracy. Speech pronunciation still needs separate real audio tests.
Production requires independent always-on HTTPS hosting for the Python service, authentication tied to real Supabase users (not a shared browser token), abuse control, persistent quota ledger, privacy approval, and separate release approval. No provider secrets or real learner data in the diagnostic workflow.

## GitHub-hosted first diagnostic (no user PC)
The PR workflow .github/workflows/ai-cloud-real-diagnostic.yml is triggered only by the explicit label run-cloud-diagnostics on the same-repository release-ai-cloud-qualification PR targeting integration/package42. It is not a deployment. Configure the GitHub environment cloud-ai-qualification with restricted branch/PR rules and a required reviewer where supported; independently verify the exact code before providing secrets or approving. Set environment secrets SB_CF_ACCOUNT_ID and SB_CF_API_TOKEN, and environment variable SB_CF_FREE_PLAN_CONFIRMED=yes only after verifying the account's Free plan and applicable eligibility. Use a least-privilege Workers AI token. No account or secret has been created by this branch. Never share keys in chat. Trigger once, do not rerun or relabel on the same UTC day; the workflow checks prior runs and serializes execution. The temporary per-run quota ledger plus the provider's actual Free-plan hard cap protects this diagnostic, not persistent production usage. The artifact contains synthetic cases only. The first six-case screen is not model approval.

## Evidence audit
Keep all private batch reports in chronological order. Run python cloud_evidence_audit.py report1.jsonl report2.jsonl ... on the same unmodified candidate. It verifies all original IDs, exact inputs, scoring outcomes, summary counts, and the engine/source fingerprint; missing, blocked and failed cases cannot count as passed. Hosted weights have no independently verified immutable digest. The audit checks consistency only, not provenance of a fabricated local file, teaching accuracy or official scoring calibration; human review and separate authorization are always required.
