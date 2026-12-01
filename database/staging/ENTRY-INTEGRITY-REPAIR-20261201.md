# Package 42 entry manifest repair — review only

The integration candidate at eae3152fbd10674e7b65be68845050fd6d993df7 failed three workflows with the same two entry mismatches (46550097106, 46550097744, 46550097219). The last passing entry baseline was 9b226f4b5b7bf8d598fb227968eaa29eb156f41d. The entry manifest is preserved except for the exact two reviewed changes already merged by PR #7 and PR #8.

| Asset | Previous Git blob | Current Git blob | Provenance |
|---|---|---|---|
| app.js | 91882d2d71633a2b9524cfd2af08c0fe4eeb8b66 | 7cafb676a81a0476be87af8c81f5f9a46667f299 | 667e3b100e0feb8fda1b25ec142c111973060561 — microphone permission timeout and late-stream cleanup |
| cloud.js | c8d627430e31dbc602d28922fccd50076f843741 | 2b6654fc1be49b44deeab71da95c31d00beeaf35 | 656408ef33ccd48274f66a5abcc23627621daef1 — recovery link without session allows fresh request |

Compared both blobs against the exact commits via GitHub. All remaining 39 assets retain original hashes. The 41-asset verifier itself is unmodified. No change to production, account roles, learner data, AI, publication or user approval. The review workflow tests the actual application and packaging with a synthetic staging origin. This is a draft PR; it is not permission to merge or publish.

## Backup evidence (aggregate only, 2026-12-01)

Local owner-controlled age-encrypted Storage, PostgreSQL and role-inventory archives exist outside GitHub. PostgreSQL dump SHA-256 matched after decryption; 4 Auth users, 4 progress rows, 12 Storage objects. Storage manifest paths, versions, sizes and per-file SHA-256 matched 12/12 against the database snapshot and encrypted file archive. Role inventory: 30 roles, 24 memberships, 5 extensions; no role passwords or SQL role restore. In-memory PostgreSQL 17 (PGlite 0.4.6) restored 41 native tables, 390 rows, 86 extracted original key constraints. All native COPY data matched on round-trip. Vault data section was empty (42/42 data sections inspected). Temporary database closed; no private data exported to GitHub. This is not a full service restore: extension initialization, full indexes/triggers, role grants, RLS, real Auth/Storage behavior, and owner-controlled cutover remain separate gates. Do not mark backupRestore complete solely from this evidence. Production and account roles unchanged.
