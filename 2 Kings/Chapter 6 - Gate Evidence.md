# 2 Kings 6 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 6.txt` (also saved here as `Chapter 6.txt`); 33 numbered verses.
- Draft: `Chapter 6 - Working Draft.md` generated from `Chapter 6 - Verse Data.mjs` by `scripts/draft-local-historical-chapter.mjs`; 33 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 6 - Working Draft.md'` → 33 verses, 150 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 6 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses. Full voice and natural switch integration still require editorial review.
- Chapter switch groups: Nigerian Pidgin 33, Yoruba 33, German 33, Hebrew 33, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: the borrowed axe, Syrian ambushes and Dothan, the fiery host, Elisha's mercy toward the blinded army, the later Samaria siege, and the famine testimony. Keep verses 28–29 sober. Verse 33's speaker is ambiguous in the source; the draft leaves the voice unnamed.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
