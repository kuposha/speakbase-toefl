# Independent Writing and Speaking review · 24 forms

Integration baseline 9535dbb757e2b98e6373636d9f0e2fa2e5ef8a75. Review parent ad2989cf7e597c2ad809d7445ec3631a504754e0 includes the Writing evidence and review-kit tooling; neither parent changes the active Writing/Speaking items relative to the other. Source resolver 20261128-speaking29.

## Decision

The proposed texts are suitable for independent practice and editorial integration. Exact simulation of ETS Build a Sentence remains incomplete. The current player uses single words, derives fixed first/last words from the keys and consumes every tile. ETS Practice Test 1 also uses movable phrases, interior fixed text and surplus options. These differences affect solving strategy and time pressure across all 240 items. Full format equivalence requires a separately versioned tile layout and compatible runner; a change to an answer key cannot accomplish that. The review does not substantiate psychometric difficulty equivalence or oral/audio acceptance.

## Evidence and candidate

[Complete review register and field-level changes](items.jsonl). Each of the 552 lines binds a stable ID to its exact historical item hash. Source is the original stimulus; response and reviewBasis are candidate-side fields. Reasons explain changes; changes gives replacement values to apply to that item. Empty changes means retain the source. Run the verifier with --export to print all amended Writing/Speaking sections in form order. No runtime registration or activation is part of this package.

- 240 sentence builds. Examined exchange, naturalness, meaning, syntactic explanation and listed variants. Every candidate key consumes the same multiset of words. The additional keys cover identified false rejections; an enumerated list cannot prove that every possible natural rearrangement is represented.
- 24 emails. Checked the addressee, social register and all three requested moves against the model. W03-11 needed a procedure for correcting an order, distinct from checking it beforehand. W17-11 now asks explicitly about anonymity. Models run 78–106 words.
- 24 discussions. Checked position, support, relation to peers and an independent contribution. W13-12 and W16-12 engage competing views through the examples, without needing to name the students. All samples have 101–109 words. The directions now explicitly request the student's own wording and distinguish a length guideline from a grading cutoff.
- 168 repeat prompts. Compared sentence structure, topic continuity, memory load and response windows. In each series early items establish a setting, later items introduce longer phrases or dependent clauses. S09-07 now supplies the observation needed for a zero reading. The model for exact repetition is the stimulus itself.
- 96 interviews. Checked question sequence, response function, example and planning burden. S06-11 now ends a repair interview by asking for a repair-or-replace decision. S19-09 names an actual skill and a visible result. S23-11 illustrates programming across genres with a concrete pairing. Four questions per interview generally progress from personal experience or preference to comparison, problem-solving or evaluation.

For full-form Speaking, the runner allots 8/8/10/10/10/12/12 seconds for repeats and 45 seconds for each interview answer. Required average pace for the longest relative to its window is 85 words/minute for repeats and 64 for interview models. Interview examples contain 37–48 words. These are concise examples with room for pauses or more detail; word counts alone cannot predict planning time or a score. No recordings were auditioned. File presence and the archived transcript association of the reused S06-11 recording were checked.

## Regression results

Run from the repository root with Node. All ten commands passed locally.

~~~sh
node qa/writing-speaking-final/check.cjs
node scripts/verify-writing-model-evidence.cjs
node test-writing-package23.cjs
node test-speaking-package28.cjs
node test-speaking-package29.cjs
node test-exam-history.cjs
node test-exam-history-fingerprints.cjs
node test-exam-methodology.cjs
node test-exam-runner-package30.cjs
node test-exam-runner-package31.cjs
~~~

The first command tests the proposed overlay. The other nine test the source bank, historical resolvers and runner. The earlier 48-model evidence file deliberately continues to describe its own baseline.

## Format references

[ETS test content](https://www.ets.org/toefl/test-takers/ibt/about/content.html) · [ETS full-length practice test 1, Writing and Speaking sections](https://www.ets.org/pdfs/toefl/toefl-ibt-full-length-practice-test-1.pdf).
