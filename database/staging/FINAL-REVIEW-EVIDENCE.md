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
