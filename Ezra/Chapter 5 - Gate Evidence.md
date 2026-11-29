# Ezra 5 — provisional local evidence

Source: saved `bible.zip` → `bible/Ezra/Chapter 5.txt` (17 verses). The extracted source is `Ezra/Chapter 5.txt`.

Draft: `Chapter 5 - Working Draft.md`, compiled into `Chapter 5 - AdigunBible local draft.txt` and `Chapter 5 - Hover Glosses.json`.

## Automated checks

- `node scripts/compile-local-chapter.mjs "Ezra/Chapter 5 - Working Draft.md"` — pass: 17 verses, 87 hover glosses.
- `node Ezra/verify-local.mjs 5` — pass: 17 source/draft verses in order, palette emoji pairing for every word, exact draft/gloss agreement, and at least four Nigerian Pidgin/Yoruba/German/Hebrew words in every verse.
- Chapter switch counts: Nigerian Pidgin 17, Yoruba 17, German 17, Hebrew 17, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 2, Swahili 1.
- `node scripts/audit-local-voice.mjs --strict "Ezra/Chapter 5 - Working Draft.md"` — pass for parallel-layout, repeated-core-gloss, overused-core-phrase, and emoji-density heuristics. Its fixed-list cue heuristic flags 16 verses for manual voice judgment.

## Editorial status

- Source narrative represented: Haggai and Zechariah, resumed building, Tatnai's inquiry, God's watch over the elders, the officials' letter, the elders' account of exile and Cyrus's order, and the request for a royal archive search.
- Verse-by-verse meaning, full Gen Z voice, multilingual grammar, and contextual accuracy: pending independent editorial/native-language review.
- Reader navigation, mouse-hover rendering, and visual review: pending.

**Status: local provisional draft; not complete or release-approved.**
