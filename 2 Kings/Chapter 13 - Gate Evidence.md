# 2 Kings 13 — local draft evidence

Status: **draft; do not merge or deploy**. Independent voice, language, meaning, reader hover, and visual review remain pending.

- Source: `bible.zip` → `bible/2 Kings/Chapter 13.txt`, extracted only into `Chapter 13.txt`; 25 numbered verses.
- Draft: `Chapter 13 - Working Draft.md` generated from `Chapter 13 - Verse Data.mjs` by `scripts/draft-local-historical-chapter.mjs`; 25 verses in source order. Four core switches per verse are woven into the sentence with contextual glosses.
- Syntax, generator, and compiler passed. `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 13 - Working Draft.md'` → 25 verses, 118 hover glosses, palette emoji after every word, and four or more switched words from each core language in every verse.
- Strict voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 13 - Working Draft.md'` → `parallel=0`, `repeated-core-gloss=0`, `overused-core-phrase=0`, `main-prose-without-voice-cue=0`, `sparkle-heavy=0`. This is a structural minimum, not editorial approval.
- Reader-candidate data check passed: `node scripts/verify-local-reader-candidate.mjs '2 Kings' 13` → all 118 glosses match verse text; switch totals `pcm=25`, `yo=25`, `de=25`, `he=25`, `fr=4`, `ig=4`, `ha=4`, `jam=4`, `es=1`, `sw=1`. No HTML candidate was supplied, so inline reader scripts, navigation, and visual hover remain pending.
- Read undecorated templates against the saved source for order and narrative facts. Distinguish Judah's Joash from Israel's Joash/Jehoash; review Elisha's arrow sign, the revived dead man, and the three recovered battles independently before release.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
