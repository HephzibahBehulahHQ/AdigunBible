# 2 Kings 7 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 7.txt` (also saved here as `Chapter 7.txt`); 20 numbered verses.
- Draft: `Chapter 7 - Working Draft.md` generated from `Chapter 7 - Verse Data.mjs` by `scripts/draft-local-historical-chapter.mjs`; 20 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 7 - Working Draft.md'` → 20 verses, 98 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 7 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses. Full voice and natural switch integration still require editorial review.
- Chapter switch groups: Nigerian Pidgin 20, Yoruba 20, German 20, Hebrew 20, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: the exact grain prices, the four isolated men's decision and news, Syria's unexplained heard army, the king's trap suspicion and scouts, and the officer's death at the gate.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
