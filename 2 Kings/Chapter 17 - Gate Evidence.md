# 2 Kings 17 — local draft evidence

Status: **draft; do not merge or deploy**. Independent voice, language, meaning, reader hover, and visual review remain pending.

- Source: `bible.zip` → `bible/2 Kings/Chapter 17.txt`, extracted only into `Chapter 17.txt`; 41 numbered verses.
- Draft: `Chapter 17 - Working Draft.md` generated from `Chapter 17 - Verse Data.mjs` by the existing historical chapter drafter; 41 verses in source order. Four core switches per verse are woven into the main sentence with contextual hover glosses.
- Syntax, generator, and compiler passed. `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 17 - Working Draft.md'` → 41 verses, 185 hover glosses, palette emoji after every word, and at least four switched words from each core language in every verse.
- Strict voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 17 - Working Draft.md'` → `parallel=0`, `repeated-core-gloss=0`, `overused-core-phrase=0`, `main-prose-without-voice-cue=0`, `sparkle-heavy=0`. This is a structural minimum, not editorial approval.
- Reader-candidate data check passed: `node scripts/verify-local-reader-candidate.mjs '2 Kings' 17` → 185 glosses match verse text; switch totals `pcm=41`, `yo=41`, `de=41`, `he=42`, `fr=4`, `ig=4`, `ha=4`, `jam=4`, `es=2`, `sw=2`. No HTML candidate was supplied, so inline reader scripts, navigation, and visual hover remain pending.
- Read undecorated templates against the saved source for verse order and narrative facts. Independently review the fall of Samaria, causes of exile, judgment speech, relocation of populations, and the distinction between claimed and true fear of the LORD before release.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
