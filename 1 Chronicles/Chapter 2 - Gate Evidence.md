# 1 Chronicles 2 — local draft evidence

Status: **draft; do not merge or deploy**. Independent genealogy, voice, language, meaning, reader hover, and visual review remain pending.

- Source: existing `bible.zip` → `bible/1 Chronicles/Chapter 2.txt`, extracted only into `Chapter 2.txt`; 55 numbered verses.
- Draft: `Chapter 2 - Working Draft.md` generated from `Chapter 2 - Verse Data.mjs` by the existing historical chapter drafter; 55 verses in source order. Four core switch phrases per verse are woven into the main sentence with contextual hover glosses.
- Syntax, generator, and compiler passed. `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 2 - Working Draft.md'` → 55 verses, 241 hover glosses, palette emoji after every word, and at least four switched words from each core language in every verse.
- Strict voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 2 - Working Draft.md'` → `parallel=0`, `repeated-core-gloss=0`, `overused-core-phrase=0`, `main-prose-without-voice-cue=0`, `sparkle-heavy=0`. This is a structural minimum, not editorial approval.
- Reader-candidate data check passed: `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 2` → 241 glosses match verse text; switch totals `pcm=55`, `yo=55`, `de=55`, `he=55`, `fr=5`, `ig=5`, `ha=5`, `jam=4`, `es=1`, `sw=1`. No HTML candidate was supplied, so inline reader scripts, navigation, and visual hover remain pending.
- Source-order pass on the undecorated templates: Israel's sons, Judah's branches, David's family, Hezron's descendants, Caleb's branches, and the Jabez scribal families stay in verse order. Independent name and relationship review remains necessary, especially verses 18, 23, 42, 49–50, and 52–55 where the source grammar is compact or ambiguous.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
