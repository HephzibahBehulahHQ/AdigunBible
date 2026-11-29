# 2 Kings 9 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 9.txt` (also saved here as `Chapter 9.txt`); 37 numbered verses.
- Draft: `Chapter 9 - Working Draft.md` generated from `Chapter 9 - Verse Data.mjs` by `scripts/draft-local-historical-chapter.mjs`; 37 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 9 - Working Draft.md'` → 37 verses, 166 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 9 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses. Full voice and natural switch integration still require editorial review.
- Chapter switch groups: Nigerian Pidgin 37, Yoruba 37, German 37, Hebrew 37, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Jehu's anointing, the judgment on Ahab's house, Naboth and his sons, Joram and Ahaziah's deaths, and Jezebel's death and remains. Keep the violent scenes sober. Verse 29 states Ahaziah's eleventh-year marker as in this source, despite the twelfth-year marker in 2 Kings 8:25; do not silently harmonize them.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
