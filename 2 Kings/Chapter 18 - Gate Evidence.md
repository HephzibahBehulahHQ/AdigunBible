# 2 Kings 18 — local draft evidence

Status: **draft; do not merge or deploy**. Independent voice, language, meaning, reader hover, and visual review remain pending.

- Source: `bible.zip` → `bible/2 Kings/Chapter 18.txt`, extracted only into `Chapter 18.txt`; 37 numbered verses.
- Draft: `Chapter 18 - Working Draft.md` generated from `Chapter 18 - Verse Data.mjs` by the existing historical chapter drafter; 37 verses in source order. Four core switches per verse are woven into the main sentence with contextual hover glosses.
- Syntax, generator, and compiler passed. `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 18 - Working Draft.md'` → 37 verses, 170 hover glosses, palette emoji after every word, and at least four switched words from each core language in every verse.
- Strict voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 18 - Working Draft.md'` → `parallel=0`, `repeated-core-gloss=0`, `overused-core-phrase=0`, `main-prose-without-voice-cue=0`, `sparkle-heavy=0`. This is a structural minimum, not editorial approval.
- Reader-candidate data check passed: `node scripts/verify-local-reader-candidate.mjs '2 Kings' 18` → 170 glosses match verse text; switch totals `pcm=37`, `yo=37`, `de=37`, `he=37`, `fr=5`, `ig=5`, `ha=4`, `jam=5`, `es=2`, `sw=1`. No HTML candidate was supplied, so inline reader scripts, navigation, and visual hover remain pending.
- Read undecorated templates against the saved source for verse order and narrative facts. Independently review the Hezekiah reforms, Assyrian dates and tribute, Rabshakeh dialogue and its speaker attribution, and the siege threats before release.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
