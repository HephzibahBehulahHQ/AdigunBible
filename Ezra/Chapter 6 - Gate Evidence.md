# Ezra 6 — provisional local evidence

Source: saved `bible.zip` → `bible/Ezra/Chapter 6.txt` (22 verses). The extracted source is `Ezra/Chapter 6.txt`.

Draft: `Chapter 6 - Working Draft.md`, compiled into `Chapter 6 - AdigunBible local draft.txt` and `Chapter 6 - Hover Glosses.json`.

## Automated checks

- `node scripts/compile-local-chapter.mjs "Ezra/Chapter 6 - Working Draft.md"` — pass: 22 verses, 108 hover glosses.
- `node Ezra/verify-local.mjs 6` — pass: 22 source/draft verses in order, palette emoji pairing for every word, exact draft/gloss agreement, and at least four Nigerian Pidgin/Yoruba/German/Hebrew words in every verse.
- Chapter switch counts: Nigerian Pidgin 22, Yoruba 22, German 22, Hebrew 22, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 2, Swahili 2.
- `node scripts/audit-local-voice.mjs --strict "Ezra/Chapter 6 - Working Draft.md"` — pass for parallel-layout, repeated-core-gloss, overused-core-phrase, and emoji-density heuristics. Its fixed-list cue heuristic flags 20 verses for manual voice judgment.

## Editorial status

- Source narrative represented: Darius's archive search and decree, funding and supplies, the severe penalty, completion and dedication, sacrifices, priestly service, Passover, and Unleavened Bread.
- Verse-by-verse meaning, full Gen Z voice, multilingual grammar, and contextual accuracy: pending independent editorial/native-language review. The royal penalty in verses 11–12 especially requires a sober tone check.
- Reader navigation, mouse-hover rendering, and visual review: pending.

**Status: local provisional draft; not complete or release-approved.**
