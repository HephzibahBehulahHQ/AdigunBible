# 2 Kings 11 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 11.txt` (also saved here as `Chapter 11.txt`); 21 numbered verses.
- Draft: `Chapter 11 - Working Draft.md` generated from `Chapter 11 - Verse Data.mjs` and `Chapter 11 - Woven Revision.mjs` by `scripts/draft-local-historical-chapter.mjs`; 21 verses in source order. Four core switches per verse are woven into the sentence with contextual glosses; the original scaffold remains in the data module for comparison.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 11 - Working Draft.md'` → 21 verses, 102 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 11 - Working Draft.md'` → zero parallel patterns, zero repeated-core-gloss verses, zero overused-core-phrase verses, zero verses without a voice cue, zero sparkle-heavy verses. This is a structural minimum, not editorial approval.
- Reader-candidate data check passed: `node scripts/verify-local-reader-candidate.mjs '2 Kings' 11` → all 102 glosses match verse text; switch totals `pcm=21`, `yo=21`, `de=21`, `he=21`, `fr=4`, `ig=4`, `ha=4`, `jam=4`, `es=1`, `sw=1`. No HTML candidate was supplied, so inline reader scripts, navigation, and visual hover remain pending.
- Chapter switch groups: Nigerian Pidgin 21, Yoruba 21, German 21, Hebrew 21, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Athaliah's killing of royal heirs, Jehosheba's rescue and the six years of concealment, Jehoiada's Sabbath guard plan, Joash's coronation at seven, Athaliah's death outside the temple, and the two covenants and Baal temple destruction. Keep violence against children and the later executions sober.
- Read undecorated verse templates against the saved source for order and narrative facts; kept Joash's rescue, Sabbath shift divisions, and Athaliah's death outside the LORD's house in sequence. Independent Gen Z voice, language/gloss, and theological meaning review remain **pending**.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
