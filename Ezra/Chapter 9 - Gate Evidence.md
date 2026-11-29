# Ezra 9 — provisional local evidence

Source: saved `bible.zip` → `bible/Ezra/Chapter 9.txt` (15 verses). The extracted source is `Ezra/Chapter 9.txt`.

Draft: `Chapter 9 - Working Draft.md`, compiled into `Chapter 9 - AdigunBible local draft.txt` and `Chapter 9 - Hover Glosses.json`.

## Automated checks

- `node scripts/compile-local-chapter.mjs "Ezra/Chapter 9 - Working Draft.md"` — pass: 15 verses, 78 hover glosses.
- `node Ezra/verify-local.mjs 9` — pass: 15 source/draft verses in order, palette emoji pairing for every word, exact draft/gloss agreement, and at least four Nigerian Pidgin/Yoruba/German/Hebrew words in every verse.
- Chapter switch counts: Nigerian Pidgin 15, Yoruba 15, German 15, Hebrew 15, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- `node scripts/audit-local-voice.mjs --strict "Ezra/Chapter 9 - Working Draft.md"` — pass for parallel-layout, repeated-core-gloss, overused-core-phrase, and emoji-density heuristics. Its fixed-list cue heuristic flags all 15 verses for manual voice judgment.

## Editorial status

- Source narrative represented: leaders' report, Ezra's grief, those who gathered, evening prayer, confession of historical guilt, mercy to a remnant, recalled commands, and the final admission of guilt.
- Verse-by-verse meaning, full Gen Z voice, multilingual grammar, and contextual accuracy: pending independent editorial/native-language review. The ethnic and marriage language in verses 1–2 and 11–14 needs careful attribution and solemnity checks; it is presented as the leaders' report and Ezra's prayer, not an added narrator claim.
- Reader navigation, mouse-hover rendering, and visual review: pending.

**Status: local provisional draft; not complete or release-approved.**
