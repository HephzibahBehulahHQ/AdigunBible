# 2 Kings 4 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 4.txt` (also saved here as `Chapter 4.txt`); 44 numbered verses.
- Draft: `Chapter 4 - Working Draft.md` generated from `Chapter 4 - Verse Data.mjs` by `scripts/draft-local-historical-chapter.mjs`; 44 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 4 - Working Draft.md'` → 44 verses, 194 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 4 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses. Full voice and natural switch integration still require editorial review.
- Chapter switch groups: Nigerian Pidgin 44, Yoruba 44, German 44, Hebrew 44, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: widow's creditor and oil, Shunammite hospitality and promised son, the child's death and restoration, the harmful stew, and the feeding of one hundred. Keep the serious scenes sober.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
