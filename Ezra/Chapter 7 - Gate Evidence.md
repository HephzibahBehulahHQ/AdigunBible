# Ezra 7 — provisional local evidence

Source: saved `bible.zip` → `bible/Ezra/Chapter 7.txt` (28 verses). The extracted source is `Ezra/Chapter 7.txt`.

Draft: `Chapter 7 - Working Draft.md`, compiled into `Chapter 7 - AdigunBible local draft.txt` and `Chapter 7 - Hover Glosses.json`.

## Automated checks

- `node scripts/compile-local-chapter.mjs "Ezra/Chapter 7 - Working Draft.md"` — pass: 28 verses, 132 hover glosses.
- `node Ezra/verify-local.mjs 7` — pass: 28 source/draft verses in order, palette emoji pairing for every word, exact draft/gloss agreement, and at least four Nigerian Pidgin/Yoruba/German/Hebrew words in every verse.
- Chapter switch counts: Nigerian Pidgin 28, Yoruba 28, German 28, Hebrew 28, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 2, Swahili 2.
- `node scripts/audit-local-voice.mjs --strict "Ezra/Chapter 7 - Working Draft.md"` — pass for parallel-layout, repeated-core-gloss, overused-core-phrase, and emoji-density heuristics. Its fixed-list cue heuristic flags 27 verses for manual voice judgment.

## Editorial status

- Source narrative represented: Ezra's genealogy to Aaron, his journey and study of the law, Artaxerxes' letter and funding limits, judicial authority and penalties, and Ezra's praise.
- Verse-by-verse names, numbers, meaning, full Gen Z voice, multilingual grammar, and contextual accuracy: pending independent editorial/native-language review. The genealogy, funding limits, and penalties require exact comparison.
- Reader navigation, mouse-hover rendering, and visual review: pending.

**Status: local provisional draft; not complete or release-approved.**
