# Ezra 10 — provisional local evidence

Source: saved `bible.zip` → `bible/Ezra/Chapter 10.txt` (44 verses). The extracted source is `Ezra/Chapter 10.txt`.

Draft: `Chapter 10 - Working Draft.md`, compiled into `Chapter 10 - AdigunBible local draft.txt` and `Chapter 10 - Hover Glosses.json`.

## Automated checks

- `node scripts/compile-local-chapter.mjs "Ezra/Chapter 10 - Working Draft.md"` — pass: 44 verses, 196 hover glosses.
- `node Ezra/verify-local.mjs 10` — pass: 44 source/draft verses in order, palette emoji pairing for every word, exact draft/gloss agreement, and at least four Nigerian Pidgin/Yoruba/German/Hebrew words in every verse.
- Chapter switch counts: Nigerian Pidgin 44, Yoruba 44, German 44, Hebrew 44, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 2, Swahili 2.
- `node scripts/audit-local-voice.mjs --strict "Ezra/Chapter 10 - Working Draft.md"` — pass for parallel-layout, repeated-core-gloss, overused-core-phrase, and emoji-density heuristics. Its fixed-list cue heuristic flags all 44 verses for manual voice judgment.

## Editorial status

- Source narrative represented: the weeping assembly, Shechaniah's proposal that includes women and children, Ezra's oath and fast, the three-day summons and penalties, the inquiry, named priestly and Israelite households, and the final note that some wives had children.
- Verse-by-verse names, meaning, full Gen Z voice, multilingual grammar, and contextual accuracy: pending independent editorial/native-language review. The family separation and children require especially careful fidelity and sober tone review.
- Reader navigation, mouse-hover rendering, and visual review: pending.

**Status: local provisional draft; not complete or release-approved.**
