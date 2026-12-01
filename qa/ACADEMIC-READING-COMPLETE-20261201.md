# Academic Reading completion candidate

85 authored first-passage review proposals (forms 8–24). Correct answers, prompts, explanations, passages and historical option positions are preserved. Combined rehearsal covers all 360 academic items; technical validation is pending at commit creation. Independent semantic acceptance, audio naturalness and difficulty calibration remain pending. No production activation, no account changes. The rank screen is a heuristic, not evidence of psychometric validity.

## Verified full-bank rehearsal

Run 46707633381 succeeded at 1c82cf5743501993db1c727376137c97d5825dc7. All 360 proposals, 225 actually changed questions, 2,880 fixed items in 96 sections, 96 adaptive routes, 864 historical route checks. Correct-answer longest-option rank cue 56.3% -> 30.2% (ties weighted). Final 85 proposals selected 41 actual option changes. Generated review source SHA-256 b9f466ba7cf19ef9857a6a6af264667382e047f8e83223cfc5e09928c27e8ad1. Artifact 15518389274 is temporary; the reviewed inputs and deterministic generator are committed for reproduction.

## Erosion correction

Form 12, third passage (positions 45–49), replace the ungrammatical list “by water, wind.” with “by water or wind.” A separate rehearsal version preserves the previous 360-question candidate, earlier historical banks, all keys/options/explanations and all other source text. Validation of the new source version pending at commit creation. Independent semantic review, naturalness of recordings, difficulty calibration and final release approval remain pending.

Run 46708058831 exposed a real coupling: adding `or` alters the lexical-load ranking for form 12 and therefore can alter a new adaptive route. Historical banks are unchanged. The revised test independently builds the candidate pool for new attempts, checks the selected route and full expected items, and checks exact historical routes as before. Route changes are explicitly reported rather than silently treated as identical. No change to production routing or activation status.

Run 46709845493 verified the independently recalculated route choices but failed the explicit corrected-form reachability assertion: form 12 leaves the selected extreme pool after the lexical-load change. Existing router selects only a small set of extreme-tail modules, so fixed-bank coverage cannot be equated with adaptive exposure. The revised test reports exact reachable form sets for both versions, verifies corrected form in fixed mode and a structurally valid synthetic stored route, and retains exact historical checks. This is not a difficulty calibration or a claim that all forms are reachable by adaptive selection. Production algorithm unchanged; coverage redesign remains a separate methodological decision.

## Separate balanced adaptive mapping proposal

The existing router considers only the four extreme eligible modules per band. The review-only algorithm ranks the full 24 tails by the existing uncalibrated load proxy, splits into two groups of 12, and finds a deterministic capacitated bipartite matching. Each tail must receive exactly two assignments per section, never the same form or a source/audio duplicate, with lower load no greater than upper for each router. It verifies all 96 threshold-boundary routes and serialized restoration through the existing runner. No production algorithm or active bank changed. If load bands tie, report that fact; the proxy is not ETS calibration. This mapping is a candidate for independent methodology review, not approved routing. Validation pending.
