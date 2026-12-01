# A1 focused methodology corrections — 1 December 2026

Base: eae3152fbd10674e7b65be68845050fd6d993df7.

Reviewed the prompts, keys and options of 384 closed items across the 16 bulk A1 lesson snapshots. This pass makes focused corrections to six lessons, not complete source verification. A1-01, A1-02 and A1-05 are separate modules and are not reviewed in this pass. Open-response tasks, full textbook pages, pronunciation, actual learner acceptance and exams remain outside this pass.

| Lesson | Revised closed prompts/feedback | Supplementary reference |
|---|---|---|
| A1-03 | E5, I9 | https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple-be |
| A1-04 | I3, I4 | https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/nouns-countable-uncountable |
| A1-06 | I7, E1 | https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple |
| A1-07 | I8, I4 | https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple-have-got |
| A1-08 | G2, I9 | https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/using-there-there-are |
| A1-10 | I5, I6 | https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/nouns-countable-uncountable |

Added boundary examples in actual lesson markdown and topicProfile for all six lessons. Authored explanations are original. No official ETS scoring claims. All stable IDs, options, correct answers, accepted values, and open task prompts/rubrics unchanged. Kept draft content version because this is an unreleased candidate and no grading key changes; clarified prompts do not change the required answer. Existing progress and database were not touched. Snapshot and Markdown are canonical. Generated runtime must be rebuilt from these snapshots before merge; CI generates and tests the actual browser data and supplies it as an artifact. Do not merge this source-only branch until generated runtime is included. AI catalog should remain byte-identical; CI checks this. Source-page and learner gates remain PARTIAL. No merge or deployment authorized.

## Second focused pass

Revised explanations and theory for ten additional bulk A1 lessons. All sixteen bulk lessons now have focused improvements (32 closed tasks in total); this is not complete methodology acceptance. A1-01, A1-02, A1-05 remain pending. No changes to existing keys, options, open prompts/rubrics or lesson IDs.

| Lesson | Revised items |
|---|---|
| A1-09 | I4, E3 |
| A1-11 | G5, I5 |
| A1-12 | G4, E2 |
| A1-13 | I5, E3 |
| A1-14 | I7, I8 |
| A1-15 | I3, I9 |
| A1-16 | I3, E2 |
| A1-17 | G6, E2 |
| A1-18 | E2, E3 |
| A1-19 | I8, I9 |

Supplementary sources consulted: British Council LearnEnglish possessives, frequency, present continuous, stative verbs, can/could, obligations, prepositions, and past simple; Cambridge English Grammar Today adverb forms, imperatives, let/let’s, conjunctions. Full printed-source and learner verification remain pending.

## Third focused pass: separate A1 lessons

Reviewed prompts, keys and options for 78 closed items and read the five open prompts/rubrics across A1-01, A1-02, A1-05. Revised the actual legacy exercise banks and embedded learner theory. A1-01 G8/I6 now accept initial place/time adjuncts; A1-02 I7/E5 accept valid affirmative contractions. A1-05 G3/G7 explanations improved. Primary keys, IDs, choices, open prompts and rubrics unchanged. Corrected an escaped newline in the A1-05 source markdown. Browser regression tests now submit the newly accepted alternatives. References: Cambridge English Grammar Today, Adverbs and adverb phrases: position (https://dictionary.cambridge.org/grammar/british-grammar/adverbs-and-adverb-phrases); Present simple (https://dictionary.cambridge.org/grammar/british-grammar/present-simple); British Council, Present simple: to be (https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple-be).

Open review finding to resolve before release: A1-01 W1 asks for any two of three sentence models while its rubric specifically requires an SVO sentence and an adverbial. Align prompt/rubric in a coordinated AI catalog revision rather than silently changing the evaluation contract. All 19 A1 lessons have now received focused corrections (38 closed items total); this is not complete methodology acceptance. Existing progress has not been recalculated. Full textbook-page verification, open rubrics, learner acceptance remain pending.
