# Build a Sentence · 24-form editorial candidate

[Complete candidate](candidate.json) · [Item-by-item review](review.json) · [Executable checks](check.cjs)

The candidate has 240 records in form/position order, W01-01 through W24-10. Each record contains the integrated prompt in `source`, a `phrase-layout-1` object in `layout`, and the complete grading list in `keys`. Use all three fields together. Card identity is scoped to the layout and item. Treat this candidate as a distinct bank revision when integrating: the reviewed first form has different card identities from the experimental pilot. The historical bank and pilot are preserved.

## Sources and editorial decisions

The independent text review ends at e702fdb56673760229c597959a4d1eb214543e5c, its integrated overlay at aeda2ebcb43b736a233a6601811977bd2d09fef9, and the ten-item pilot at a6fff1be51588725a74da7e5f9c974bf70fe9b04. The candidate builds on the last of these. Format reference: [ETS full-length practice test 1, printed pages 26–27](https://www.ets.org/pdfs/toefl/toefl-ibt-full-length-practice-test-1.pdf). The original SpeakBase exchanges and reference answers supply the content.

All 240 layouts contain a movable phrase and one surplus card. Clause-swapping items often leave the frame open so both clause orders survive; 136 items have a fixed fragment between two movable slots. The ledger records the grammatical focus, fixed fragments, targeted contrast, additional accepted responses, source-key count, distinct solutions and the historical item's fingerprint for each ID.

- W01-04 accepts fronting the reading-room phrase. The redesigned foil tests declarative versus interrogative order and avoids treating informal plural agreement with *neither* as the sole reason for rejection.
- W01-09 accepts *please* at either end of the request and as a parenthetical. All 16 distinct source arrangements from the first form still work.
- W02-09 retains both the inversion after *not until* and ordinary declarative order.
- W05-04 and W16-01 preserve particle separation and allow the time phrase to come first.
- W05-02 and W07-02 have two movable cards reading *I*. They have separate identities and either copy can occupy the corresponding slot.
- W12-08 allows *twice* in multiple positions and retains the fronted time clause. Historical punctuation variants are kept even when the pilot normalizer grades them alike.
- W19-07 uses the integrated equal-duration energy comparison. W24-08 retains both orders of the coordinated adjectives.

## Local verification

From the repository root:

~~~sh
node qa/sentence-phrase-final/check.cjs
node scripts/test-sentence-phrase-pilot.cjs
node qa/writing-speaking-final/check.cjs --export > /tmp/speakbase-writing-speaking-overlay.json
node scripts/check-astra-text-overlay.cjs /tmp/speakbase-writing-speaking-overlay.json
node test-writing-package23.cjs
node test-exam-history-fingerprints.cjs
~~~

All checks above passed. The full-layout check reconstructs the integrated source, checks each original key and context, solves each distinct key with the pilot API, validates partial and restored states, rejects duplicate card IDs and substitutes the surplus card into every solved slot. It separately enumerates all complete placements by card identity.

| Measure | Result |
|---|---:|
| Source answer strings preserved | 473 |
| Distinct source answers after case/punctuation normalization | 368 |
| Additional reviewed answers | 41 |
| Distinct accepted answers | 409 |
| Complete placements enumerated | 1,511,160 |
| Placements producing accepted answers | 411 |
| Accepted placements using a surplus card | 0 |
| Historical whole-bank fingerprints verified | 69 |

Enumeration establishes reachability, scoring and card identity. Decisions about acceptable English and relevance to the prompt come from the editorial review. The higher count of accepted placements reflects the two items with interchangeable visible cards. The pilot treats case and commas as presentation details. No score calibration or browser acceptance of the parallel engine integration is implied.
