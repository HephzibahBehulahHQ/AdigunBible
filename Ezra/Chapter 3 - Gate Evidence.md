# Ezra 3 — provisional local evidence

Source: saved `bible.zip` → `bible/Ezra/Chapter 3.txt` (13 verses). The extracted source is `Ezra/Chapter 3.txt`.

Draft: `Chapter 3 - Working Draft.md`, compiled into `Chapter 3 - AdigunBible local draft.txt` and `Chapter 3 - Hover Glosses.json`.

## Automated checks

- `node scripts/compile-local-chapter.mjs "Ezra/Chapter 3 - Working Draft.md"` — pass: 13 verses, 70 hover glosses.
- `node Ezra/verify-local.mjs 3` — pass: 13 source/draft verses in order, palette emoji pairing for every word, exact draft/gloss agreement, and at least four Nigerian Pidgin/Yoruba/German/Hebrew words in every verse.
- Chapter switch counts: Nigerian Pidgin 13, Yoruba 13, German 13, Hebrew 13, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- `node scripts/audit-local-voice.mjs --strict "Ezra/Chapter 3 - Working Draft.md"` — pass for parallel-layout, repeated-core-gloss, overused-core-phrase, and emoji-density heuristics. Its fixed-list cue heuristic flags ten verses for manual voice judgment.

## Editorial status

- Source events represented: seventh-month gathering, altar and offerings, feasts, temple supplies, Levite supervision, foundation ceremony, and simultaneous weeping and joy. Verse-by-verse meaning comparison remains pending independent review.
- Full Gen Z voice, multilingual grammar, and contextual meaning: pending editorial/native-language review.
- Reader navigation, mouse-hover rendering, and visual review: pending.

**Status: local provisional draft; not complete or release-approved.**
