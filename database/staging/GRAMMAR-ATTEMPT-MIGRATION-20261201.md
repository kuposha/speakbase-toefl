# Grammar attempt migration — isolated review, no deployment

Exact baseline audit: 94 lessons, 2262 closed items, 96 open items, 29 closed contracts changed across 25 lessons. No open contract changed. Two primary answer keys changed. The mapping is checked against the generated audit, not inferred from lesson numbers.

On first access to affected old library state, archive only answers/drafts for affected item IDs, mark a distinct assessment revision, retain unchanged answers and open history, and rewind to the earliest invalidated position when necessary. Completed affected lessons return to theory. Existing 1.0-to-1.1 migration is retained. The change is idempotent and owner/profile-local. An empty state acquires the marker before new answers. No live data reset.

Saved daily sessions with outdated questions keep the original historical score and explicit notice; they cannot update current library state or weak-list entries. Historical retry is blocked for mismatched contracts. Active legacy sessions are not rewritten in place. The complete session report may still represent its historical version. Real cross-device sync and existing-account cutover remain separate acceptance gates. No AI or source lesson changes, no production deployment.

Source parent e9e0211252a4362ab3edac846b0ad05c0ff3b62f, proven combined runtime hash unchanged. The review regenerates the runtime and exact entry manifest and runs both new and cumulative tests in a disposable runner.
