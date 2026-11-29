# Ezra 4 — provisional local evidence

Source: saved `bible.zip` → `bible/Ezra/Chapter 4.txt` (24 verses). The extracted source is `Ezra/Chapter 4.txt`.

Draft: `Chapter 4 - Working Draft.md`, compiled into `Chapter 4 - AdigunBible local draft.txt` and `Chapter 4 - Hover Glosses.json`.

## Automated checks

- `node scripts/compile-local-chapter.mjs "Ezra/Chapter 4 - Working Draft.md"` — pass: 24 verses, 116 hover glosses.
- `node Ezra/verify-local.mjs 4` — pass: 24 source/draft verses in order, palette emoji pairing for every word, exact draft/gloss agreement, and at least four Nigerian Pidgin/Yoruba/German/Hebrew words in every verse.
- Chapter switch counts: Nigerian Pidgin 24, Yoruba 24, German 24, Hebrew 24, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 2, Swahili 2.
- `node scripts/audit-local-voice.mjs --strict "Ezra/Chapter 4 - Working Draft.md"` — pass for parallel-layout, repeated-core-gloss, overused-core-phrase, and emoji-density heuristics. Its fixed-list cue heuristic flags all 24 verses; manual voice review is pending.

## Editorial status

- Source narrative represented: opponents' offer and rejection, pressure on the builders, accusations under Ahasuerus and Artaxerxes, royal archive search and order, enforced halt, and suspension until Darius's second year. The hostile descriptions of Jerusalem remain attributed to the letter writers.
- Verse-by-verse meaning, full Gen Z voice, multilingual grammar, and contextual accuracy: pending independent editorial/native-language review.
- Reader navigation, mouse-hover rendering, and visual review: pending.

**Status: local provisional draft; not complete or release-approved.**
