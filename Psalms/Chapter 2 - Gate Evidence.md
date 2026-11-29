# Psalm 2 — local draft evidence

Status: **draft; no merge or deployment**. Meaning source: `Psalms/Chapter 2.txt` from `bible.zip` (12 verses). Hebrew phrases checked against [Mechon-Mamre Psalm 2](https://mechon-mamre.org/e/et/et2602.htm).

- Verse order and count: 1–12 match the saved source.
- Word emojis and four switched words per verse in Nigerian Pidgin, Yoruba, German, and Hebrew: compiler passed; 66 contextual hover glosses generated.
- Chapter switches: French, Igbo, Hausa, and Jamaican Patois appear four times each; Spanish and Swahili also appear.
- Voice audit: zero parallel, repeated-core-gloss, missing-cue, or excessive-generic-emoji flags.
- Same-meaning audit retrofit: revised verses 1, 3–5, and 10–12 so the core phrases distribute different subjects, actions, consequences, and quoted commands instead of four equivalent restatements. The 66 regenerated gloss phrases match the compiled text exactly. Human natural-flow review is still pending; the heuristic is not editorial approval.
- Meaning review: 1–3 preserve the nations' revolt, kings' conspiracy, and their quoted rejection; 4–6 preserve the LORD's response and Zion's king; 7–9 preserve the decree and the LORD's quoted promise and judgment; 10–12 preserve the call to kings, fearful service, homage to the Son, warning, and refuge blessing.
- Reader integration, rendered hover behavior, visual review, and final language/theology review: **pending**. This is a revised local draft, not a release-gate pass.

Commands run: `node scripts/draft-local-psalm-2.mjs`; `node scripts/compile-local-chapter.mjs 'Psalms/Chapter 2 - Working Draft.md'`; `node scripts/audit-local-voice.mjs --strict --details 'Psalms/Chapter 2 - Working Draft.md'`.
