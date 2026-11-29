# Ezra 1 — provisional local evidence

Source: saved `bible.zip` → `bible/Ezra/Chapter 1.txt` (11 verses). The extracted source is `Ezra/Chapter 1.txt`.

Draft: `Chapter 1 - Working Draft.md`, compiled into `Chapter 1 - AdigunBible local draft.txt` and `Chapter 1 - Hover Glosses.json`.

## Automated checks

- `node scripts/compile-local-chapter.mjs "Ezra/Chapter 1 - Working Draft.md"` — pass: 11 verses, 64 hover glosses.
- `node Ezra/verify-local.mjs 1` — pass: 11 source/draft verses in order, each word paired with a palette emoji, all gloss phrases match source positions, at least four Nigerian Pidgin/Yoruba/German/Hebrew words in every verse.
- Chapter switch counts: Hebrew 11, Yoruba 11, Nigerian Pidgin 11, German 11, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 2, Swahili 2.
- `node scripts/audit-local-voice.mjs --strict "Ezra/Chapter 1 - Working Draft.md"` — pass for parallel-layout, repeated-core-gloss, overused-core-phrase, and emoji-density heuristics. The cue heuristic found nine verses without its fixed slang list; that is an editorial prompt, not a full voice judgment.

## Editorial status

- Verse-by-verse meaning and voice review: in progress. Chapter 1 preserves Cyrus's first-year proclamation, Jeremiah's fulfilled word, temple rebuilding commission, donations, vessel handoff, inventory, and return from Babylon. Proper names and quantities require a second comparison before release.
- Multilingual grammar and contextual accuracy: pending native-language/editorial review.
- Reader navigation, mouse-hover rendering, and visual review: pending.

**Status: local provisional draft; not complete or release-approved.**
