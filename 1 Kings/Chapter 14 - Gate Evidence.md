# 1 Kings 14 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 14.txt` (also saved here as `Chapter 14.txt`); 31 numbered verses.
- Draft: `Chapter 14 - Working Draft.md` generated from `Chapter 14 - Verse Data.mjs` by `scripts/draft-local-first-kings.mjs`; 31 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 14 - Working Draft.md'` → 31 verses, 142 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 14 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses.
- Chapter switch groups: Nigerian Pidgin 31, Yoruba 31, German 31, Hebrew 31, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Ahijah's recognition despite blindness, the child's death and burial, the one good thing found in him, the dynastic judgment, Rehoboam's reign and Shishak's theft. Verse 24's archaic KJV “sodomites” was checked against the [Masoretic English Tanakh](https://ebible.org/engmet/1KI14.htm) and [NET Bible](https://ebible.org/engnet/1KI14.htm); the draft uses “male shrine prostitutes.”
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
