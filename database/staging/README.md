# R16: server-side access contract (staging only)

This proposal is deliberately separate from the current production schema. It adds
three independent tables, and never modifies learning_progress, Storage policies,
existing accounts, or auth.users. Do not execute on production. The application
is not switched over yet.

- Admin membership is a separate trusted operator-controlled record. No browser
  account can insert it, including an existing admin. Self-service auth metadata
  cannot change privileges. No SECURITY DEFINER functions.
- A confirmed, non-anonymous user submits their own access request with display
  name. An admin can list these requests and grant lifetime access once per user.
- Lifetime grant has no expiration or charge. Only the owner and administrator
  can read grants. The grant's actor and timestamp are DB-generated; authenticated
  users cannot modify or delete grants.
- The admin's authority does not grant access to somebody else's private
  progress, recordings or files. The existing owner-only rules remain unchanged.
- Bootstrap final admin via trusted operator using verified user UUID after
  approval. Use separate synthetic accounts for staging. No credentials in Git.
- Before a production migration: test real Supabase Auth email confirmation and
  REST/Storage denial, verify actual grants and RLS with advisors, back up schema
  and data, approve migration/rollback, integrate the authenticated frontend and
  onboarding. Plain Postgres policy tests use synthetic Auth claims; they are
  not full Supabase integration tests. No claim that public GitHub Pages assets
  are paywalled or that a public repo protects answer keys.

Next: registration and onboarding UI must use server access requests and verify
the entitlement against current session user; no role selection in the UI.
Legacy accounts remain usable until approved migration. No publish from staging.


## Staging registration client

`account-access.cjs` implements a testable SDK adapter for signup, email confirmation, access request, authenticated role/entitlement lookup, admin listing and lifetime grant. It is not loaded by the current production application. Test with `node database/staging/account-access-test.cjs`. The mocked SDK tests complement the actual database policy tests; they are not real email delivery or REST integration. The UI and initial plan are next. A first admin and its lifetime grant must be bootstrapped by the trusted operator, never by browser self-promotion.


## First-run screen (isolated)

`first-run.cjs` and CSS implement registration, mail-confirmation notice, access request/pending, goal, level, real keyed placement screener, pace and initial configuration save, plus a first admin access-request screen. Mount with an account-access adapter and host callbacks for login, logout and entry. `onboarding.cjs` validates an original 15-item grammar/reading screener and configuration (date in selected timezone). This is not a full CEFR diagnosis. SQL stores one initial configuration separately from study history; concurrent writes cannot overwrite it. Settings editing and generation of the full 94-topic plan remain to be integrated; no production app or Supabase migration changed. CI tests real disposable Postgres RLS, mock SDK and isolated browser flow. No live email or real account test.

## Personal plan (R30, staging)

`personal-plan.cjs` uses the real ordered 94 IDs from the existing grammar bank. Plans begin on the learner's own start date, use the chosen level and target, spread 3–7 sessions/week, and allocate continuation slots for short sessions using a provisional 90-minute/topic budget. 404 calendar dates are the baseline, extended if necessary for general study. Exam plans reserve readiness and rest; insufficient capacity is shown explicitly. A planned topic is not a completed lesson. Future changes that would alter protected past dates are rejected rather than rewriting the history; full forward-only replanning and actual daily-runner integration are still required. The initial UI passes the generated plan to its host, not to production storage. The existing profile-specific legacy plans remain unchanged. Tests use actual curriculum IDs, not generated substitutes.

Forward-only replanning: `revise` keeps an exact immutable date prefix through today and the last protected future date. New pace begins after that prefix, reuses the elapsed allocation for an unfinished topic, and retains exam readiness/rest rules. It refuses incompatible goal/level/timezone changes and exam dates conflicting with protected days. This is planning capacity, not actual mastery. UI for changes and persistence of revisions in the live application are still pending.


## Personal course bridge (R30 / R45)

The local staging bridge connects the planner to the actual `buildLesson`, theory capture, grading, drafts, saved sessions and lesson results. It initializes only a clean synthetic profile. A continuation date resolves to the same original lesson anchor, including across reload; completed topics don't create duplicate attempts automatically; rest and readiness do not start a grammar lesson. The staged dashboard/calendar show the personal route instead of duplicating legacy task minutes. Progress uses actual completed reports, not planned slots. This bridge is not loaded by production or the ordinary candidate build yet. Live identity/profile generalization, recording time across multi-day lessons, real sync, and editing/persisting revisions are still release gates. Tests use the actual app in the existing loopback QA harness and never connect to Supabase or AI.

Foreground timing: staging lesson dialogs use accumulated monotonic visible time; pausing, navigating away or closing the dialog flushes elapsed time, and reload restores it. Plan minutes are a soft timer per selected continuation date. Existing result metrics use measured elapsed minutes instead of the gap between calendar dates. Visited continuation dates of pending lessons are also protected from revisions. Abrupt process termination can lose a small amount of unflushed time. Completion-day history timezone and full calendar revision persistence still need acceptance.

The staged calendar now has an explicit two-step future workload edit: preview, then apply against the same snapshot with a fresh protected-date check. Revision settings and plan are persisted together in the synthetic account state. Visited dates are retained in completed reports, and per-date timers survive switching back to a previously visited date. Production cloud conflict reconciliation of personal plan revisions is still pending.


## R49 editorial proposals (staging)

Protected append-only editorial drafts store original and proposed text, content target, SHA-256 base revision, reason, server-assigned actor/time. Only an authenticated entitled admin can read or insert; no client can overwrite or delete drafts or publish bank changes. The SQL is for disposable PostgreSQL only. It does not validate pedagogy or match the current repository fingerprint itself; a future reviewed build must verify the draft against the actual source and reject stale/invalid patches. No private learner progress or audio access is granted. No automatic release.


## Six-section V5 admin studio (staging)

Admin interface reads the real grammar and exam banks, proposes text changes against a SHA-256 fingerprint, saves them using the protected adapter, lists user access requests, grants lifetime access, displays actual administrative record counts (up to 100), exports editorial proposals for review. Pilot lessons expose their actual title only, not reconstructed Markdown. The full learning analytics, safe source-patch application, reviewed release pipeline, profile menu integration and real Supabase REST/email acceptance are still pending. No button performs a release. Browser tests use the real local content bank with a synthetic account adapter; PostgreSQL RLS is tested separately. The ordinary candidate and production remain unchanged.

The first-run component supports an optional host `onAdmin` callback; it re-verifies role, entitlement and session identity before opening the admin route. The release screen performs a source-fingerprint comparison for each proposal and exports explicit source-check results. A matching fingerprint is not methodological approval; stale/unknown sources are marked, never applied, and exports explicitly carry `publicationAuthorized:false`. The actual host profile menu and production migration still remain separate integration work.

## Integrated staging host

The host connects first-run, personal lesson engine and admin studio in the actual app shell. It requires an explicitly bound engine owner, rechecks entitlement on entry/return, hides the legacy account switcher and provides the admin route in the profile dialog. The end-to-end test shares synthetic entitlement records between isolated browser contexts. This is not a real Auth integration: the fixed QA engine profiles are still synthetic, and production UUID generalization, real Auth events, cloud storage, learning analytics and reviewed editorial publication are pending. Nothing is deployed.

## UUID-bound engine candidate

The integrated browser scenario now binds real-shaped independent synthetic UUIDs to the lesson engine, not the two legacy profile names. Snapshots must be explicitly owner-bound; a missing authoritative row is represented by null, not by an invalid or unrecognized response. Both synthetic browser contexts begin with the same legacy QA profile to verify that this is not used to select personal learning data. Display names are rendered as text, not HTML; profile switching requires a new session. This is a staged binding with synthetic storage and access adapter, not production cloud auth or migration. The existing public entry assets and account restore implementation remain unchanged.

## Proposed learning entitlement gate

Read-only production schema inspection found the existing owner-only RLS for learning_progress and the user-files bucket. This proposal adds restrictive policies in disposable PostgreSQL; it does not replace existing owner checks. New users without lifetime access cannot create, read or alter progress or file metadata, even if they edit client metadata. Approved old accounts require an explicit operator-maintained UUID allowlist populated before activation; browser administrators cannot change it. The invoker helper consults current own grant/legacy membership only. Before any real migration: verify the approved old account UUIDs privately, seed the allowlist atomically, review policies and rollback, test actual Supabase REST and Storage, and obtain owner approval. Do not copy fixture UUIDs to production. Storage fixture tests SQL policy semantics, not the live Storage service. No real data changed.

## Cloud entry orchestration (candidate)

The cloud-entry module coordinates verified Auth identity, protected account-access adapter, first-run UI and owner-scoped progress activation. It never loads progress before lifetime entitlement and persisted setup, checks identity/access again after the asynchronous read, invalidates pending callbacks on logout, recovery or account change, and refuses foreign snapshots. The actual existing cloud persistence and Storage implementation is not replaced; the adapter still needs wiring into an isolated browser entry and real Supabase acceptance. No production changes.

## Explicit cloud candidate entry

`scripts/staging-cloud-entry.cjs` generates an isolated HTML/cloud.js pair from the current real app, refuses the production project URL and non-publishable keys, and fails on source-anchor drift. The hook keeps original CAS persistence, recovery, uploads, backup and profile dialog, adds new registration/onboarding/UUID activation, and inserts the admin route in the original profile dialog. Build tests compile the generated script; a browser acceptance with mock SDK and then a separate actual staging Supabase project are still necessary. The default Pages entry does not include these files. No staging project is provisioned automatically; do not activate against production.

Loopback preview: `node scripts/staging-cloud-preview.cjs --isolated-staging` requires `SB_STAGING_URL` and `SB_STAGING_PUBLISHABLE_KEY` for a separate, configured staging project; the current production URL is rejected. No public tunnel. CI exercises the generated entry with a synthetic SDK, including real existing client sync logic, a second browser context and role menu. Actual email delivery, Storage service and remote project acceptance remain open. No production deploy.

## Product analytics (proposal)

Fixed, parameterless admin-only RPC returns exact request/grant/setup/editorial counts and aggregated saved learning metrics. A private-schema definer checks current admin membership, lifetime access and non-anonymous claims before any cross-account aggregation; the public wrapper is invoker. No raw state, user ID, answer, audio or per-user breakdown leaves the database. For cohorts with fewer than three lifetime grants, detailed learning metrics are suppressed as a conservative default; even larger-cohort aggregates are not guaranteed anonymous. Counts describe client-saved records, not tamper-proof telemetry, and 7-day activity means saved dated answers/reports/exam attempts, not login/visits. This is a disposable SQL proposal; real REST, schema exposure and advisors still need verification. No production change.

## Reviewed editorial candidate (isolated)

The release screen can select methodically reviewed, current-source **exam explanation** drafts, require review notes and export a deterministic SHA-256 candidate. A matching fingerprint and review checkbox are not publication approval or a signature. The local cloud preview accepts `SB_EDITORIAL_CANDIDATE` as the path to the exported JSON; it validates the whole bundle against the actual bank before starting new exams. New attempts freeze the relevant explanations (including possible adaptive routes); old attempts without an editorial snapshot keep the original bank and grading. Reopening snapshots does not depend on the currently selected package. The base bank, questions, answer keys, audio and routes are not changed. Grammar title/theory, source, prompt and answer edits remain manual reviewed-build work because they can change content dependencies or historical interpretation. No remote draft is automatically installed; no publishing, production migration or credentials in the candidate. Keep exported editorial material private.

Reviewed content v2 also supports isolated Markdown theory sections for non-pilot grammar lessons. The catalog fingerprints the original full Markdown and practice items; the proposed text must retain the theory heading and cannot include the practice boundary. New daily sessions capture reviewed HTML via the original sanitizer and archive; existing captured sessions are unchanged. The source bank and direct grammar library remain unmodified. v1 exam explanation packages stay supported; v2 may combine theory and explanation patches. Pilot HTML theory, library-specific revisions and key/audio changes still require dedicated reviewed-build work. No live changes.

Library theory is now pinned on first explicit opening in the isolated generated engine. Existing library answers/drafts and legacy active lessons keep the original theory; a stored reviewed Markdown snapshot renders even if a newer package is selected or none is selected. An already pinned library lesson retains that revision on repeat. No question/answer/score changes. The daily-archive browser fixture now includes the scheduled date required by the real archive function.
