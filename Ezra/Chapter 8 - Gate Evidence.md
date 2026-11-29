# Ezra 8 — provisional local evidence

Source: saved `bible.zip` → `bible/Ezra/Chapter 8.txt` (36 verses). The extracted source is `Ezra/Chapter 8.txt`.

Draft: `Chapter 8 - Working Draft.md`, compiled into `Chapter 8 - AdigunBible local draft.txt` and `Chapter 8 - Hover Glosses.json`.

## Automated checks

- `node scripts/compile-local-chapter.mjs "Ezra/Chapter 8 - Working Draft.md"` — pass: 36 verses, 164 hover glosses.
- `node Ezra/verify-local.mjs 8` — pass: 36 source/draft verses in order, palette emoji pairing for every word, exact draft/gloss agreement, and at least four Nigerian Pidgin/Yoruba/German/Hebrew words in every verse.
- Chapter switch counts: Nigerian Pidgin 36, Yoruba 36, German 36, Hebrew 36, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 2, Swahili 2.
- `node scripts/audit-local-voice.mjs --strict "Ezra/Chapter 8 - Working Draft.md"` — pass for parallel-layout, repeated-core-gloss, overused-core-phrase, and emoji-density heuristics. Its fixed-list cue heuristic flags all 36 verses for manual voice judgment.

## Editorial status

- Source narrative represented: traveling families and counts, missing Levites at Ahava, request to Iddo, fast and prayer, entrusted offerings, protected journey, Jerusalem receipt and weighing, sacrifices, and delivery of the king's orders.
- Verse-by-verse names, numbers, meaning, full Gen Z voice, multilingual grammar, and contextual accuracy: pending independent editorial/native-language review. The repeated Elnathan names, family counts, and treasury weights especially require exact comparison.
- Reader navigation, mouse-hover rendering, and visual review: pending.

**Status: local provisional draft; not complete or release-approved.**
