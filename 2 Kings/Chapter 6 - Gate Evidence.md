# 2 Kings 6 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 6.txt` (also saved here as `Chapter 6.txt`); 33 numbered verses.
- Draft: `Chapter 6 - Working Draft.md` generated from `Chapter 6 - Verse Data.mjs` and `Chapter 6 - Woven Revision.mjs` by `scripts/draft-local-historical-chapter.mjs`; 33 verses in source order. Four core switches per verse are woven into the sentence with contextual glosses; the original scaffold remains in the data module for comparison.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 6 - Working Draft.md'` → 33 verses, 150 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 6 - Working Draft.md'` → zero parallel patterns, zero repeated-core-gloss verses, zero overused-core-phrase verses, zero verses without a voice cue, zero sparkle-heavy verses. This is a structural minimum, not editorial approval.
- Chapter switch groups: Nigerian Pidgin 33, Yoruba 33, German 33, Hebrew 33, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: the borrowed axe, Syrian ambushes and Dothan, the fiery host, Elisha's mercy toward the blinded army, the later Samaria siege, and the famine testimony. Keep verses 28–29 sober. Verse 33's speaker is ambiguous in the source; the draft leaves the voice unnamed.
- Read undecorated verse templates against the saved source for order and narrative facts; separated the earlier Syrian raiding bands from Ben-hadad's later siege and kept the famine testimony sober. Independent Gen Z voice, language/gloss, and theological meaning review remain **pending**.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
