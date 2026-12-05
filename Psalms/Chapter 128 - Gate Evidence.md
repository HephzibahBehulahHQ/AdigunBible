# Psalm 128 — local draft evidence

Status: **provisional source-reviewed draft; full voice, native-language, and rendering gates pending; not complete or release ready**.

Source: saved local `Chapter 128.txt`, 6 ordered verses. The draft keeps blessing for those fearing the LORD and walking his ways, eating from their labor, the fruitful vine and olive plant family images, blessing from Zion, seeing Jerusalem's good, grandchildren, and peace upon Israel. Verses 2–6 require independent pastoral and contextual review of the household blessing and its poetic promises.

All six source verses were read against the emoji-stripped draft in order. The chapter script now keeps the second-person household blessing and Zion/Jerusalem closing in spoken sequence. Yoruba 128:2 `tirẹ̀` and 128:6 `rẹ̀` were corrected to `tirẹ` and `rẹ` for second-person "your"; verse 1's `rẹ̀` remains third-person "his ways" and was preserved. Verse 5's added "holy place" was removed from the Zion phrase. `node --check`, generation, and compilation passed with 6 verses and 42 hover glosses. `verify-local-psalms-106-to-150.mjs 128` matched all source/draft numbers, hover phrases, per-verse core-language words, and French, Igbo, Hausa, Jamaican Patois, Spanish, and Swahili chapter switches. The strict voice heuristic found zero hard flags and six fixed-cue advisories.

Release QA correction: verse 2's French switch now says `manger le fruit du travail de tes mains`, with a matching hover gloss, so the food is the fruit of the work rather than the work itself. The source, compiled line, and hover were rechecked; regeneration, compilation, verifier, and strict audit passed again.

The four-language clauses still echo one another in places, so full natural spoken voice remains **pending**. Independent pastoral and contextual review of the family blessing, native-language accuracy, contextual gloss precision, and reader hover/rendering remain **pending**. Automated checks do not approve a release. No reader, Git, or deployment files were changed.

2026-12-05 local validation: Recompiled after the shared emoji classifier correction; `verify-local-reader-candidate.mjs Psalms 128` and strict `audit-local-voice.mjs` passed with 6 ordered source/draft verses and 42 reader-matched hover glosses. The false `sin` substring emoji matches were absent on recheck. This structural result does not close independent full spoken Gen Z voice, native-language/gloss accuracy, Scripture-meaning, or rendered hover/navigation review. Status remains provisional.
