# 1 Kings 9 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 9.txt` (also saved here as `Chapter 9.txt`); 28 numbered verses.
- Draft: `Chapter 9 - Working Draft.md` generated from `Chapter 9 - Verse Data.mjs` by `scripts/draft-local-first-kings.mjs`; 28 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 9 - Working Draft.md'` → 28 verses, 130 contextual hover glosses, palette emoji after each word, and four or more switched words from each required core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 9 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses.
- Structural revision: rewrote all 28 verse templates so Nigerian Pidgin, Yoruba, German, and Hebrew occupy grammatical positions in the main sentence rather than a four-phrase append block. Read the undecorated verse templates against the saved source for facts and order; this is an author review, not independent editorial or language verification.
- Verse-data syntax: `node --check '1 Kings/Chapter 9 - Verse Data.mjs'` passed after revision.
- Chapter switch groups: Nigerian Pidgin 28, Yoruba 28, German 28, Hebrew 28, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: conditional throne promise, warning of lost land and temple, Hiram's towns and gold, forced labor distinction, specific building sites and numbers.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
