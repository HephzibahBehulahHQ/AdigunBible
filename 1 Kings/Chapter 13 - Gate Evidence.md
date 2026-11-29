# 1 Kings 13 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 13.txt` (also saved here as `Chapter 13.txt`); 34 numbered verses.
- Draft: `Chapter 13 - Working Draft.md` generated from `Chapter 13 - Verse Data.mjs` by `scripts/draft-local-first-kings.mjs`; 34 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 13 - Working Draft.md'` → 34 verses, 154 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 13 - Working Draft.md'` → zero parallel patterns, zero identical four-core gloss sets, zero verses without a prose voice cue, zero sparkle-heavy verses.
- Structural revision: manually rewrote 34 verse templates so core switches carry different sentence roles or facts rather than an appended translation block. Read the undecorated templates against the saved source for order, commands, names, and consequences. Independent editorial and language review remain pending; these checks are not release approval.
- Verse-data syntax: `node --check '1 Kings/Chapter 13 - Verse Data.mjs'` passed after revision.
- Chapter switch groups: Nigerian Pidgin 34, Yoruba 34, German 34, Hebrew 34, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: the Josiah prophecy and altar sign, the original food-and-route command, the old prophet's explicit lie, the later true word, the lion and untouched donkey, and Jeroboam's continuing sin.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
