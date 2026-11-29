# 2 Kings 23 — local draft evidence

Status: **draft; do not merge or deploy**. Independent voice, language, meaning, reader hover, and visual review remain pending.

- Source: `bible.zip` → `bible/2 Kings/Chapter 23.txt`, extracted only into `Chapter 23.txt`; 37 numbered verses.
- Draft: `Chapter 23 - Working Draft.md` generated from `Chapter 23 - Verse Data.mjs` by the existing historical chapter drafter; 37 verses in source order. Four core switches per verse are woven into the main sentence with contextual hover glosses.
- Syntax, generator, and compiler passed. `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 23 - Working Draft.md'` → 37 verses, 184 hover glosses, palette emoji after every word, and at least four switched words from each core language in every verse.
- Strict voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 23 - Working Draft.md'` → `parallel=0`, `repeated-core-gloss=0`, `overused-core-phrase=0`, `main-prose-without-voice-cue=0`, `sparkle-heavy=0`. This is a structural minimum, not editorial approval.
- Reader-candidate data check passed: `node scripts/verify-local-reader-candidate.mjs '2 Kings' 23` → 184 glosses match verse text; switch totals `pcm=37`, `yo=37`, `de=37`, `he=37`, `fr=9`, `ig=9`, `ha=8`, `jam=8`, `es=1`, `sw=1`. No HTML candidate was supplied, so inline reader scripts, navigation, and visual hover remain pending.
- Read undecorated templates against the saved source for verse order and narrative facts. Independently review cultic terms, Josiah's reform geography, Passover claims, Pharaoh Necho's campaign, Josiah's death and chapter 22's promise, and the later royal succession before release.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
