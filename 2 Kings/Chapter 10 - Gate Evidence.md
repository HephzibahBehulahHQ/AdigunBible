# 2 Kings 10 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 10.txt` (also saved here as `Chapter 10.txt`); 36 numbered verses.
- Draft: `Chapter 10 - Working Draft.md` generated from `Chapter 10 - Verse Data.mjs` by `scripts/draft-local-historical-chapter.mjs`; 36 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 10 - Working Draft.md'` → 36 verses, 162 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 10 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses. Full voice and natural switch integration still require editorial review.
- Chapter switch groups: Nigerian Pidgin 36, Yoruba 36, German 36, Hebrew 36, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Jehu's two letters and the seventy sons, Ahaziah's forty-two relatives, Jehonadab, the Baal assembly and killings, the retained golden calves, four generations promised, and Hazael's territorial gains. Keep all killings sober; distinguish Jehu's claims from narrator and LORD statements.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
