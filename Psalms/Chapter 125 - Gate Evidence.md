# Psalm 125 — local draft evidence

Status: **provisional source-reviewed draft; full voice, native-language, and rendering gates pending; not complete or release ready**.

Source: saved local `Chapter 125.txt`, 5 ordered verses. The draft keeps the Zion image for those trusting the LORD, mountains around Jerusalem as his protection, the wicked rod not resting on the righteous inheritance lest they turn to wrong, the prayer for the good and upright, and the contrasting end of the crooked with peace on Israel. Verses 1–3 and 5 need independent contextual review of the promises and judgment.

All five source verses were read against the emoji-stripped draft in order. The revised script keeps the Zion and surrounding mountains distinct, changes verse 3 from a generic wicked ruler to the source's wicked rod, and names the LORD as the one leading the crooked away in verse 5. `node --check`, generation, and compilation passed with 5 verses and 38 hover glosses. `verify-local-psalms-106-to-150.mjs 125` matched all source/draft numbers, hover phrases, per-verse core-language words, and French, Igbo, Hausa, Jamaican Patois, Spanish, and Swahili chapter switches. The strict voice heuristic found zero hard flags and five fixed-cue advisories.

Release QA correction: verse 3's Jamaican Patois now says `so di righteous nuh end up a do wrong`, with a matching purpose-clause hover gloss, instead of implying that the righteous cannot or simply must not turn to wrong. The source, compiled line, and hover were rechecked; regeneration, compilation, verifier, and strict audit passed again.

Full natural spoken voice remains **pending** because several translated clauses echo each other. Independent context review of the mountain promise and judgment, native-language accuracy, contextual gloss precision, and reader hover/rendering remain **pending**. Automated checks do not approve a release. No reader, Git, or deployment files were changed.

2026-12-05 local validation: Recompiled after the shared emoji classifier correction; `verify-local-reader-candidate.mjs Psalms 125` and strict `audit-local-voice.mjs` passed with 5 ordered source/draft verses and 38 reader-matched hover glosses. The false `sin` substring emoji matches were absent on recheck. This structural result does not close independent full spoken Gen Z voice, native-language/gloss accuracy, Scripture-meaning, or rendered hover/navigation review. Status remains provisional.
