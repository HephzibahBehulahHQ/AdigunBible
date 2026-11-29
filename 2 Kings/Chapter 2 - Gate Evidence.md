# 2 Kings 2 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/2 Kings/Chapter 2.txt` (also saved here as `Chapter 2.txt`); 25 numbered verses.
- Draft: `Chapter 2 - Working Draft.md` generated from `Chapter 2 - Verse Data.mjs` by `scripts/draft-local-historical-chapter.mjs`; 25 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 2 - Working Draft.md'` → 25 verses, 118 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 2 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses.
- Chapter switch groups: Nigerian Pidgin 25, Yoruba 25, German 25, Hebrew 25, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Elijah and Elisha's three stops, the Jordan crossing and mantle, the fiery chariot and whirlwind, Elisha's succession, the fruitless search, the healed water, and the Bethel youths and bears. The source says the bears tore the youths; the draft does not add a death claim.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
