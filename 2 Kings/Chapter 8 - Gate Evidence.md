# 2 Kings 8 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 8.txt` (also saved here as `Chapter 8.txt`); 29 numbered verses.
- Draft: `Chapter 8 - Working Draft.md` generated from `Chapter 8 - Verse Data.mjs` by `scripts/draft-local-historical-chapter.mjs`; 29 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 8 - Working Draft.md'` → 29 verses, 134 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 8 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses. Full voice and natural switch integration still require editorial review.
- Chapter switch groups: Nigerian Pidgin 29, Yoruba 29, German 29, Hebrew 29, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: the Shunammite woman's restored property, Hazael and Ben-hadad, the severe atrocities foreseen, the two kingdoms' similarly named kings, Edom and Libnah's revolts, and Ahaziah's alliance with Joram. Verse 11's gaze is rendered without naming its agent; verse 12 needs sober treatment.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
