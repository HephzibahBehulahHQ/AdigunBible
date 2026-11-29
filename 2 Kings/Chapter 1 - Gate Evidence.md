# 2 Kings 1 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/2 Kings/Chapter 1.txt` (also saved here as `Chapter 1.txt`); 18 numbered verses.
- Draft: `Chapter 1 - Working Draft.md` generated from `Chapter 1 - Verse Data.mjs` by `scripts/draft-local-historical-chapter.mjs`; 18 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 1 - Working Draft.md'` → 18 verses, 90 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 1 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses.
- Chapter switch groups: Nigerian Pidgin 18, Yoruba 18, German 18, Hebrew 18, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Ahaziah's fall and consultation of Baal-zebub, Elijah's message, the three captains of fifty, the two fires and the third captain's plea, and the two Jehorams in the succession date.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
