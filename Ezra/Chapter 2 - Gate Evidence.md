# Ezra 2 — provisional local evidence

Source: saved `bible.zip` → `bible/Ezra/Chapter 2.txt` (70 verses). The extracted source is `Ezra/Chapter 2.txt`.

Draft: `Chapter 2 - Working Draft.md`, compiled into `Chapter 2 - AdigunBible local draft.txt` and `Chapter 2 - Hover Glosses.json`.

## Automated checks

- `node scripts/compile-local-chapter.mjs "Ezra/Chapter 2 - Working Draft.md"` — pass: 70 verses, 300 hover glosses.
- `node Ezra/verify-local.mjs 2` — pass: 70 source/draft verses in order, each word paired with a palette emoji, exact draft/gloss agreement, at least four Nigerian Pidgin/Yoruba/German/Hebrew words in every verse.
- Chapter switch counts: Nigerian Pidgin 70, Yoruba 70, German 70, Hebrew 70, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 2, Swahili 2.
- `node scripts/audit-local-voice.mjs --strict "Ezra/Chapter 2 - Working Draft.md"` — pass for parallel-layout, repeated-core-gloss, overused-core-phrase, and emoji-density heuristics. The cue heuristic found 62 register verses without a fixed-list slang cue. This is pending manual voice review, particularly because the source is a repetitive census.

## Editorial status

- Verse-by-verse name, group, and numeral comparison: pending independent recheck. The local draft follows the saved source sequence through the returning households, temple servants, priestly register limits, totals, gifts, and settlement.
- Full Gen Z voice, multilingual grammar, and contextual meaning: pending editorial/native-language review.
- Reader navigation, mouse-hover rendering, and visual review: pending.

**Status: local provisional draft; not complete or release-approved.**
