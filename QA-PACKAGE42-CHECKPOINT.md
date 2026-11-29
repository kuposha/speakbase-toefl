# Package 42 — release candidate QA checkpoint

The integration branch has 91 editable grammar lesson Markdown files and 91 JSON snapshots, source matrix, builder, and topic banks. The new QA workflow checks correspondence and rebuilds in a disposable checkout, without changing production content. The previous archive is not available in the current session; completeness against the archive itself is not established by this check.

The audio candidate is pinned to commit 1423608f8de28254efbb8d3e3e4d5aaf262275e2 and copied only in a disposable CI checkout. No candidate audio is merged into integration or main. Technical provenance and original audio are checked again. Human listening review remains pending.

The full regression runner attempts 71 non-production suites and explicitly excludes the real-account browser suite. Browser test execution is confined to a loopback-only network namespace. The artifact records failures individually. A failing rebuild or test must be investigated, not suppressed.

Do not remove INTEGRATION-PACKAGE42.md or deploy. Remaining gates: complete archive comparison, listen to candidate audio, verify real disposable accounts/ownership/recovery/sync, real AI, visual acceptance and publication approval. CI execution/results must be checked before declaring anything passed.
