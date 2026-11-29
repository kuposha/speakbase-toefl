# Regression triage, package 42 — 29 November 2026

Baseline GitHub run 46226629211: 88 suites, 73 pass, 14 fail, one real-account manual. The source-rebuild job and candidate-audio technical check passed.

The old browser test cloud replacement merely unlocked inert UI and left the application's production-safe persist() stub in place. Reload and local-profile tests therefore had no persistence at all. The new isolated fixture hydrates/saves synthetic state on loopback only; it is not production authentication or synchronization. No runtime entry asset is modified.

Also adapt known outdated UI selectors for A1 cards, duplicated lecture CTA, current V5 theme and nav labels, and use the explicitly installed browser for exam QA. Leave content-quality, self-review and other unresolved assertions intact until individually audited. The production URL smoke test must be run separately after approval; it cannot run in an offline namespace. A real-account suite remains manual. Neither is counted as a pass.

Re-run all offline tests and examine remaining failures; do not remove the integration deployment guard.
