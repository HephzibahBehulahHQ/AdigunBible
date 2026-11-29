# 2 Kings 3 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/2 Kings/Chapter 3.txt` (also saved here as `Chapter 3.txt`); 27 numbered verses.
- Draft: `Chapter 3 - Working Draft.md` generated from `Chapter 3 - Verse Data.mjs` and `Chapter 3 - Woven Revision.mjs` by `scripts/draft-local-historical-chapter.mjs`; 27 verses in source order. Four core switches per verse are woven into the sentence with contextual glosses; the original scaffold remains in the data module for comparison.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 3 - Working Draft.md'` → 27 verses, 126 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 3 - Working Draft.md'` → zero parallel patterns, zero repeated-core-gloss verses, zero overused-core-phrase verses, zero verses without a voice cue, zero sparkle-heavy verses. This is a structural minimum, not editorial approval.
- Chapter switch groups: Nigerian Pidgin 27, Yoruba 27, German 27, Hebrew 27, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Jehoram's mixed conduct, Mesha's tribute and revolt, the three kings' water crisis, Elisha's prophecy, the red-water mistake and battle, and the final sacrifice. The source does not identify whose indignation followed the sacrifice; the draft leaves it unattributed.
- Read undecorated verse templates against the saved source for order and narrative facts. The route speaker in verse 8 remains neutral because the local source uses pronouns; the final indignation remains unattributed. Independent Gen Z voice, language/gloss, and theological meaning review remain **pending**.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
