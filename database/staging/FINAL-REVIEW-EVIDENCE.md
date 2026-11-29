# Review evidence — 29 November 2026

This is evidence from the reviewed candidate, not an unconditional release approval.

## Visual
- 352 real generated-candidate browser states, both synthetic roles, 8 widths, both themes, all 11 routes. CI 46306268854 succeeded after correcting the fixed-header scroll/focus overlap. Minimum measured heading clearance 32px, max scrollY 0 at captured states.
- Screenshot artifact 15328565158: https://github.com/kuposha/speakbase-toefl/actions/runs/46306268854/artifacts/15328565158
- Manual comparison identified missing original hero illustration and compressed personal calendar. This change restores original SVG and aligned 35/42-day month grid, adds regression assertions. New visual test must pass before these changes count as verified.

## Exam structure and sampled content
- Extracted candidate banks from the built ZIP: 24 forms, 96 sections, 2,880 tasks.
- Per form: Reading 50 (30 min), Listening 47 (29 min), Writing 12 (23 min), Speaking 11 (8 min). Consistent with ETS updated-format overview; adaptive timing varies. Local scoring is not an official ETS score.
- Reviewed 48 Read in Daily Life texts and 120 keyed questions; inspected 24 email scenarios/model excerpts and 24 discussion topics/model starts. Reviewed samples, not a guarantee of all 2,880 items' semantic correctness.
- Reading Daily Life key distribution: 30/30/30/30; academic 89/93/85/93. Listening response 101/103/102/102; conversations 62/59/59/60; announcements 48/48/47/49; academic 72/72/72/72. No evident systematic key-position skew.
- Writing model length: email 79–106 words; discussion 101–109 words. Speaking sample 37–48 words. These are descriptive statistics, not score calibration.
- Decoded all 1,056 actual exam MP3/WAV files with soundfile: 696 Listening, 264 earlier Speaking, 96 Speaking29. No decoder errors, empty or silent recordings. Duration ranges respectively 1.73–61.042, 2.12–6.55, 2.601–7.674 seconds.
- New interview prompts 17-8.wav and 8-9.wav have estimated rates 265 and 253 words/minute respectively; listen and review pace before approving. Waveform inspection does not certify intelligibility, naturalness, transcript alignment, or pronunciation.

## Auth / Storage / AI
- Actual local Supabase test 46306598707 passed guest refusal, real Auth sign-in, pending restriction, access grant, independent sessions, CAS and owner isolation. Owner audio upload and byte-matching download reached successfully; foreign-download assertion stopped because vendored storage-js 2.7.1 wraps a non-OK download Response as StorageUnknownError.originalError. Commit 9c9a84c corrects inspection and rejects successful responses; actual repeat result must be inspected. This is not a hosted test.
- Genuine model grammar run 46302328033: 6 pass, 1 fail, 1 blocked, 17 not executed. Curriculum relevance guard and per-lesson shards added; run 46306268957 must pass before genuine grammar approval. Do not equate offline test or model timeout with model success.
- Hosted test requires the staging-only operator runner; no production credential, account or progress changed. Final reset remains gated on accepted release, backup and explicit permission to publish.

## Completed repeat results and next AI decision

CI 46307555208 (93ea2b7) succeeded: restored V5 illustration and complete month grid, all browser assertions passed. Packaging 46307555194 succeeded. Actual disposable Supabase stack 46307412930 passed real Auth/REST/Storage: foreign audio download denied HTTP 400, foreign replacement 403, pending upload 403, correct owner's bytes preserved, owner upsert/delete, actual recovery token and changed password, cleanup verified empty. Hosted SMTP/Storage still unverified. Real Writing 46302328033 artifact 15328102787: 49 pass / 11 fail / 0 blocked / 0 not_run, including correct strong emails and discussions receiving unjustified zero/partial scores and some short relevant answers marked unrelated. Grammar shards 46306268957: 6 pass, 11 blocked, 8 not_run. Do not select Qwen 4B as qualified. New comparison tests qwen2.5:7b-instruct (4.7GB weights) and gemma3:4b on the same 16 synthetic cases with unchanged checks, exact model/runtime digest and case-level independent outputs. This is diagnostic only; best candidate must then pass full 112-case suite, actual speech and human review before being selected. No default model changes or deployment in this commit.

## Hosted execution limitation and static delivery rehearsal

Attempted a one-use server-side hosted QA function in the empty staging project, with gateway JWT + expiring private capability + atomic service-only gate. Invocation was blocked by the tool security system before execution; do not retry or bypass. Function replaced by inert 410 handler (version 2, no secrets/imports/privileged code), temporary gate table and pg_net extension removed, all users/progress/objects still zero, security advisors no lints. Function slug remains disabled; no production changes. Hosted acceptance must use already provided operator runner and a local terminal, never share secret keys. Added static staging export: materialize actual generated app as ordinary files, rename browser CJS overlays to .js, content-hash cache busts, explicit CSP, no Node server or private SQL/tests in site. CI tests real generated client with synthetic SDK under /speakbase-toefl/ subpath. No production build or publication authorization; static test pending.

## Evidence-based Writing feedback correction

Gemma 3 4B diagnostic W12/W14 returned 3/5 task fulfilment while explicitly acknowledging all three requirements accomplished. W12 proposed changing Wednesday to Tuesday and adding invented heating duration; W14 penalized appropriate context. W16 partial falsely claimed gratitude was expressed. Qwen 2.5 7B also failed the two model letters. Both models remain unqualified. Added standard three-point email evidence schema; server computes content criterion from model-classified coverage with required exact quotations, 0-5 classroom scale, grammar/vocabulary unchanged. Added explicit strong/adequate rubric anchors, no invented details, Russian feedback validation and reason-specific correction retry. No hardcoded responses or changed synthetic thresholds. Semantic quality still requires real model checks. Added contract tests for grounded coverage, omitted requirements, fabricated evidence and non-Russian feedback. Alternative diagnostic workflow now reruns on app.py changes. Not a release approval.

Static delivery 625af89: 46309447088 passed after fixing invalid test-regex syntax; ordinary static subpath now checked. AI evidence coverage correction 818d6df: 46309650814 offline green, integration and packaging passed; real alternative comparison 46309650890 pending. Atomic existing-account cutover generator and rollback rehearsal added; no live production operations.

## Guarded final static delivery path

Production generator now exists separately from the unchanged staging-only config: exact working URL, public publishable key, accepted source commit, eight explicit evidence gates and recorded owner acceptance plus model digest. Pure static export only; no network, DB operations or deployment. CLI requires private approval record outside checkout, clean exact git revision. Tests use synthetic public key and synthetic approval, never actual acceptance. Existing Pages workflow still refuses integration marker and cannot accidentally publish this branch; must be switched to this exporter only after owner approves release. No actual approval artifact or real production build has been generated. This removes a final implementation gap without releasing early.
