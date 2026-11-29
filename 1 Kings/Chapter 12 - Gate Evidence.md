# 1 Kings 12 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 12.txt` (also saved here as `Chapter 12.txt`); 33 numbered verses.
- Draft: `Chapter 12 - Working Draft.md` generated from `Chapter 12 - Verse Data.mjs` by `scripts/draft-local-first-kings.mjs`; 33 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 12 - Working Draft.md'` → 33 verses, 150 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 12 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses.
- Structural revision: manually rewrote 33 verse templates to put required core switches into the ongoing narrative and dialogue rather than append four parallel phrases. Read the undecorated templates against the saved source for persons, order, commands, and worship details. Independent editorial and language review remain pending; these automated checks are not release approval.
- Verse-data syntax: `node --check '1 Kings/Chapter 12 - Verse Data.mjs'` passed after revision.
- Chapter switch groups: Nigerian Pidgin 33, Yoruba 33, German 33, Hebrew 33, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Rehoboam's counsel and harsh answer, Ahijah's fulfilled prophecy, Adoram's death, Shemaiah's peace command, and Jeroboam's calf shrines and self-appointed feast.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
