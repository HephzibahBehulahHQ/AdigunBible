# Psalm 124 — local draft evidence

Status: **provisional source-reviewed draft; full voice, native-language, and rendering gates pending; not complete or release ready**.

Source: saved local `Chapter 124.txt`, 8 ordered verses. The draft keeps Israel's repeated conditional testimony that the LORD was on its side, the threat of angry attackers swallowing them alive, floodwaters overwhelming them, the LORD refusing to make them prey, the bird escaping a broken snare, and help in the LORD's name as Maker of heaven and earth. Verses 1–5 need independent review of the repeated conditional and flood imagery.

All eight source verses were read against the emoji-stripped draft in order. The chapter script was revised to keep the repeated "if the LORD had not been for us" conditional intact, retain the flood and bird/snare images, remove an unsupported "before we could flee" addition, and avoid a metatext explanation of the flood. The Pidgin in verse 5 now marks the waters as counterfactual. `node --check`, generation, and compilation passed with 8 verses and 50 hover glosses. `verify-local-psalms-106-to-150.mjs 124` matched all verse numbers, hover phrases, per-verse core-language words, and French, Igbo, Hausa, Jamaican Patois, Spanish, and Swahili chapter switches. The strict voice heuristic found zero hard flags and eight fixed-cue advisories.

The repeated translated conditional and imagery still need independent spoken-flow and contextual meaning review. Full natural voice, native-language accuracy, gloss precision, and reader hover/rendering remain **pending**. Automated checks do not approve a release. No reader, Git, or deployment files were changed.

2026-12-05 local validation: Recompiled after the shared emoji classifier correction; `verify-local-reader-candidate.mjs Psalms 124` and strict `audit-local-voice.mjs` passed with 8 ordered source/draft verses and 50 reader-matched hover glosses. The false `sin` substring emoji matches were absent on recheck. This structural result does not close independent full spoken Gen Z voice, native-language/gloss accuracy, Scripture-meaning, or rendered hover/navigation review. Status remains provisional.
