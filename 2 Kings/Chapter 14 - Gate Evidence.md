# 2 Kings 14 — local draft evidence

Status: **draft; do not merge or deploy**. Independent voice, language, meaning, reader hover, and visual review remain pending.

- Source: `bible.zip` → `bible/2 Kings/Chapter 14.txt`, extracted only into `Chapter 14.txt`; 29 numbered verses.
- Draft: `Chapter 14 - Working Draft.md` generated from `Chapter 14 - Verse Data.mjs` by the existing historical chapter drafter; 29 verses in source order. Four core switches per verse are woven into the main sentence with contextual hover glosses.
- Syntax, generator, and compiler passed. `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 14 - Working Draft.md'` → 29 verses, 145 hover glosses, palette emoji after every word, and at least four switched words from each core language in every verse.
- Strict voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 14 - Working Draft.md'` → `parallel=0`, `repeated-core-gloss=0`, `overused-core-phrase=0`, `main-prose-without-voice-cue=0`, `sparkle-heavy=0`. This is a structural minimum, not editorial approval.
- Reader-candidate data check passed: `node scripts/verify-local-reader-candidate.mjs '2 Kings' 14` → 145 glosses match verse text; switch totals `pcm=29`, `yo=29`, `de=29`, `he=29`, `fr=7`, `ig=7`, `ha=7`, `jam=6`, `es=1`, `sw=1`. No HTML candidate was supplied, so inline reader scripts, navigation, and visual hover remain pending.
- Read undecorated templates against the saved source for verse order and narrative facts. Independently review the Amaziah/Jehoash exchange, the royal succession and regnal years, and the Hamath/Damascus record before release.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
