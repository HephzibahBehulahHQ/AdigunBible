# 2 Kings 11 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 11.txt` (also saved here as `Chapter 11.txt`); 21 numbered verses.
- Draft: `Chapter 11 - Working Draft.md` generated from `Chapter 11 - Verse Data.mjs` by `scripts/draft-local-historical-chapter.mjs`; 21 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 11 - Working Draft.md'` → 21 verses, 102 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 11 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses. Full voice and natural switch integration still require editorial review.
- Chapter switch groups: Nigerian Pidgin 21, Yoruba 21, German 21, Hebrew 21, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Athaliah's killing of royal heirs, Jehosheba's rescue and the six years of concealment, Jehoiada's Sabbath guard plan, Joash's coronation at seven, Athaliah's death outside the temple, and the two covenants and Baal temple destruction. Keep violence against children and the later executions sober.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
