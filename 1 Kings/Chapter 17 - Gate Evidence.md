# 1 Kings 17 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 17.txt` (also saved here as `Chapter 17.txt`); 24 numbered verses.
- Draft: `Chapter 17 - Working Draft.md` generated from `Chapter 17 - Verse Data.mjs` and `Chapter 17 - Woven Revision.mjs` by `scripts/draft-local-first-kings.mjs`; 24 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 17 - Working Draft.md'` → 24 verses, 114 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 17 - Working Draft.md'` → zero parallel patterns, zero identical four-core gloss sets, zero overused core phrases, zero verses without a prose voice cue, zero sparkle-heavy verses.
- Structural revision: rewrote all 24 verse templates so the core switches carry sentence details rather than trailing translated blocks; placed all required chapter languages inside relevant verses. Read the undecorated templates against the saved source for the drought, both locations, the widow's last meal, Elijah's instructions and prayers, and the boy's restoration. Short verses still need independent editorial and language review; automated checks are not release approval.
- Source syntax: `node --check` passed on both verse-data and woven revision modules.
- Chapter switch groups: Nigerian Pidgin 24, Yoruba 24, German 24, Hebrew 24, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Elijah's drought word, the Cherith and Zarephath instructions, the widow's last meal and the flour-and-oil promise, her son's death, Elijah's prayer, and the child's return to life.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
