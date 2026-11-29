# Psalm 2 — local draft evidence

Status: **draft; no merge or deployment**. Meaning source: `Psalms/Chapter 2.txt` from `bible.zip` (12 verses). Hebrew phrases checked against [Mechon-Mamre Psalm 2](https://mechon-mamre.org/e/et/et2602.htm).

- Verse order and count: 1–12 match the saved source.
- Word emojis and four switched words per verse in Nigerian Pidgin, Yoruba, German, and Hebrew: compiler passed; 66 contextual hover glosses generated.
- Chapter switches: French, Igbo, Hausa, and Jamaican Patois appear four times each; Spanish and Swahili also appear.
- Voice audit: no flagged parallel verses, missing voice cues, or excessive generic emoji.
- Contextual switch retrofit: core phrases now occupy the distinct narrative or speech beats of rage and vain planning; royal conspiracy and rejected bonds; the LORD's laughter, wrath, and Zion decree; the king's sonship, inheritance, and iron-rod judgment; and the final commands to rulers. The 66 regenerated gloss phrases match the local compiled text. Final editorial review of natural flow is still pending.
- Meaning review: 1–3 preserve the nations' revolt, kings' conspiracy, and their quoted rejection; 4–6 preserve the LORD's response and Zion's king; 7–9 preserve the decree and the LORD's quoted promise and judgment; 10–12 preserve the call to kings, fearful service, homage to the Son, warning, and refuge blessing.
- Reader integration, rendered hover behavior, visual review, and final language/theology review: **pending**. This is a revised local draft, not a release-gate pass.

Commands run: `node scripts/draft-local-psalm-2.mjs`; `node scripts/compile-local-chapter.mjs 'Psalms/Chapter 2 - Working Draft.md'`; `node scripts/audit-local-voice.mjs --strict --details 'Psalms/Chapter 2 - Working Draft.md'`.
