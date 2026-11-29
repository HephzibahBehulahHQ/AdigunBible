# 2 Kings 10 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 10.txt` (also saved here as `Chapter 10.txt`); 36 numbered verses.
- Draft: `Chapter 10 - Working Draft.md` generated from `Chapter 10 - Verse Data.mjs` and `Chapter 10 - Woven Revision.mjs` by `scripts/draft-local-historical-chapter.mjs`; 36 verses in source order. Four core switches per verse are woven into the sentence with contextual glosses; the original scaffold remains in the data module for comparison.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 10 - Working Draft.md'` → 36 verses, 162 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 10 - Working Draft.md'` → zero parallel patterns, zero repeated-core-gloss verses, zero overused-core-phrase verses, zero verses without a voice cue, zero sparkle-heavy verses. This is a structural minimum, not editorial approval.
- Reader-candidate data check passed: `node scripts/verify-local-reader-candidate.mjs '2 Kings' 10` → all 162 glosses match verse text; switch totals `pcm=36`, `yo=36`, `de=36`, `he=36`, `fr=4`, `ig=4`, `ha=4`, `jam=4`, `es=1`, `sw=1`. No HTML candidate was supplied, so inline reader scripts, navigation, and visual hover remain pending.
- Chapter switch groups: Nigerian Pidgin 36, Yoruba 36, German 36, Hebrew 36, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Jehu's two letters and the seventy sons, Ahaziah's forty-two relatives, Jehonadab, the Baal assembly and killings, the retained golden calves, four generations promised, and Hazael's territorial gains. Keep all killings sober; distinguish Jehu's claims from narrator and LORD statements.
- Read undecorated verse templates against the saved source for order and narrative facts; kept Jehu's deceptive Baal invitation and his continuing golden-calf sin separate. Independent Gen Z voice, language/gloss, and theological meaning review remain **pending**.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
