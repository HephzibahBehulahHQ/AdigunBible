# 2 Kings 25 — local draft evidence

Status: **draft; do not merge or deploy**. Independent voice, language, meaning, reader hover, and visual review remain pending.

- Source: `bible.zip` → `bible/2 Kings/Chapter 25.txt`, extracted only into `Chapter 25.txt`; 30 numbered verses.
- Draft: `Chapter 25 - Working Draft.md` generated from `Chapter 25 - Verse Data.mjs` by the existing historical chapter drafter; 30 verses in source order. Four core switches per verse are woven into the main sentence with contextual hover glosses.
- Syntax, generator, and compiler passed. `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 25 - Working Draft.md'` → 30 verses, 150 hover glosses, palette emoji after every word, and at least four switched words from each core language in every verse.
- Strict voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 25 - Working Draft.md'` → `parallel=0`, `repeated-core-gloss=0`, `overused-core-phrase=0`, `main-prose-without-voice-cue=0`, `sparkle-heavy=0`. This is a structural minimum, not editorial approval.
- Reader-candidate data check passed: `node scripts/verify-local-reader-candidate.mjs '2 Kings' 25` → 150 glosses match verse text; switch totals `pcm=30`, `yo=30`, `de=30`, `he=30`, `fr=7`, `ig=7`, `ha=7`, `jam=7`, `es=1`, `sw=1`. No HTML candidate was supplied, so inline reader scripts, navigation, and visual hover remain pending.
- Read undecorated templates against the saved source for verse order and narrative facts. Independently review siege dates, Zedekiah's judgment, temple objects and measurements, captive list, Gedaliah's assassination, and Jehoiachin's release before release.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
