# 1 Kings 11 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 11.txt` (also saved here as `Chapter 11.txt`); 43 numbered verses.
- Draft: `Chapter 11 - Working Draft.md` generated from `Chapter 11 - Verse Data.mjs` by `scripts/draft-local-first-kings.mjs`; 43 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 11 - Working Draft.md'` → 43 verses, 190 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 11 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses.
- Structural revision: manually rewrote 43 verse templates to distribute required core switches through narrative and dialogue rather than appending four parallel phrases. Read the undecorated chapter against the saved source for order, people, and claims. Independent editorial and language review are still needed; automated checks do not establish naturalness or fidelity.
- Verse-data syntax: `node --check '1 Kings/Chapter 11 - Verse Data.mjs'` passed after revision.
- Chapter switch groups: Nigerian Pidgin 43, Yoruba 43, German 43, Hebrew 43, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Solomon's divided loyalty, the delayed kingdom judgment, Hadad and Rezon, Ahijah's twelve torn pieces and ten-tribe promise, and Jeroboam's flight.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
