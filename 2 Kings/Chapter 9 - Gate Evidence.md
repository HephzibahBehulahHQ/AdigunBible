# 2 Kings 9 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 9.txt` (also saved here as `Chapter 9.txt`); 37 numbered verses.
- Draft: `Chapter 9 - Working Draft.md` generated from `Chapter 9 - Verse Data.mjs` and `Chapter 9 - Woven Revision.mjs` by `scripts/draft-local-historical-chapter.mjs`; 37 verses in source order. Four core switches per verse are woven into the sentence with contextual glosses; the original scaffold remains in the data module for comparison.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 9 - Working Draft.md'` → 37 verses, 166 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 9 - Working Draft.md'` → zero parallel patterns, zero repeated-core-gloss verses, zero overused-core-phrase verses, zero verses without a voice cue, zero sparkle-heavy verses. This is a structural minimum, not editorial approval.
- Reader-candidate data check passed: `node scripts/verify-local-reader-candidate.mjs '2 Kings' 9` → all 166 glosses match verse text; switch totals `pcm=37`, `yo=37`, `de=37`, `he=37`, `fr=4`, `ig=4`, `ha=4`, `jam=4`, `es=1`, `sw=1`. No HTML candidate was supplied, so inline reader scripts, navigation, and visual hover remain pending.
- Chapter switch groups: Nigerian Pidgin 37, Yoruba 37, German 37, Hebrew 37, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Jehu's anointing, the judgment on Ahab's house, Naboth and his sons, Joram and Ahaziah's deaths, and Jezebel's death and remains. Keep the violent scenes sober. Verse 29 states Ahaziah's eleventh-year marker as in this source, despite the twelfth-year marker in 2 Kings 8:25; do not silently harmonize them.
- Read undecorated verse templates against the saved source for order and narrative facts. Independent Gen Z voice, language/gloss, and theological meaning review remain **pending**.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
