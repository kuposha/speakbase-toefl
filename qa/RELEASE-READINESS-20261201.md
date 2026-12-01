# SpeakBase release readiness — 1 December 2026
Review-only, no publication or actual owner approval. Base application 9535dbb757e2b98e6373636d9f0e2fa2e5ef8a75; exact disjoint tested QA-only changes from c7e80102e24114e82ac2eedbabeebb5e08e94d51 (final static export) and 41e1c69bfbb38e52d70533ff721a6dca5aaa7723 (objective reviewer v2). These do not replace the bank or approve AI. Separate branches for audio and AI are retained with their exact v1 kit dependency; do not merge incompatible v1/v2 reviewer code or overwrite another editor's branch.

## Evidence checked
- Unified offline 46710760831: 5/5 jobs, 105/105 regressions, 704 real generated/static browser states, 75 AI contracts at that source, 1162 allowlisted candidate-package files. 
- Final static export 46728205550: both jobs pass, 1156/1156 repeat hashes, 1154 same bytes between staging/release-shaped synthetic builds, only cloud.js/index.html expected differences, 352 additional actual browser states; production namespace with synthetic SDK and key, zero external requests; not an approved production build.
- Exam reviewer v1 46716215498: 2880 tasks, 960 recordings; v2 46727824496 successfully adds independent typed objective answers and actual exam normalization, checks 720 cloze, 120 daily-life, 240 sentence tasks and 48 open Writing models; 209 heuristic flags (not adjudicated); v1 ledger cannot silently be treated as v2 acceptance. Astra independently reviewing Writing/Speaking in her own branch; do not activate unapproved changes.
- Full ASR 46726755482: all 960 audio, 761 exact, 189 review, 10 high, zero failures, 113 priority files (85 exact/26 review/2 high). 46731400696: 199 local listening clips, 65 critical, 90 other, 44 spelling candidates; all 199 pending human listening, all 960 require naturalness/format acceptance. No source/audio changes; separate larger checkpoint comparison pending.
- AI 46719977664 and 46726903247: 8/9 diagnostics, one false temporal-negation correction; 85/85 contracts before clause grounding. Additional opt-in semantic preservation branch a75e3ad25feae09e71521251c175ffef66365c05; 25 original A1-C1 grammar cases running, not qualified. Older 9B 88/112, no approved model. No claim that 4B is ready.
- Hosted staging Auth/Storage 46543694144 passed. This is separate from email delivery and real microphone. Test accounts/objects cleaned.
- Owner's earlier private local recovery session: 41 restored tables, 390 rows, 86/86 constraints and 42/42 dump sections matched; RLS on working table and private Storage, 4 Auth users and 4 progress rows, 30 roles, 24 links, 5 extensions; 12/12 encrypted archived Storage files byte-verified. These are reported prior session evidence, not re-executed here. Archive remains privately on E:; do not share paths/UUIDs/contents. Remaining: full restored service/Auth/RLS exercise, final snapshot including queued local changes before cutover, actual restored Storage object ownership/read in isolated recovery environment. Do not mark backupRestore pass merely from counts.

## Canonical gates (no changes to implementation)
| Gate | State | Remaining evidence |
|---|---|---|
| hostedAuthStorage | prior hosted staging pass | recheck exact integrated candidate as appropriate; no production modification |
| smtpRecovery | pending | actual delivered email and HTTPS redirect/password change on authorized test account |
| aiFullSuite | pending | all 112 original checks, independent semantic feedback, real speech, safe stable HTTPS mobile AI origin, bounded hardware runtime |
| actualMicrophone | pending | actual computer/phone capture, private owner playback/sync |
| methodologyAndAudio | pending | independent semantic acceptance and human listening; versioned activation only after approval |
| visualOwnerAcceptance | pending | owner reviews exact final combined build on devices |
| backupRestore | partial | complete service-level restore check and fresh pre-cutover snapshot/queues |
| cutoverApproved | pending | exact reviewed commit + fresh UUID inventory + explicit operator/owner approval |
Only one canonical gate is already recorded passed; intermediate automated success is not a substitute. Retain all existing accounts; one owner admin+lifetime, one student lifetime, other accounts reset-only, inventory change stops cutover. Old generation fenced, not physically deleted. No real approval file, production credentials, live DB, deployment, paid API, or Desktop Commander call in this integration.

## Next integration
1. Keep final bank and AI candidates inactive. Receive independent method review; select evidence-backed exact bank and versioned routes. Preserve old attempts and scores.
2. Select qualified AI build/model + stable HTTPS endpoint and confirm safe physical runtime; rerun full 112 and real speech.
3. Integrate exact changed blobs only after review, rerun full regression, actual browser and static export parity. Re-verify hosted staging and all manual gates.
4. Fresh encrypted backup/restore and actual owner acceptance. Separate permission to execute cutover and publish. Do not deploy from this branch.
