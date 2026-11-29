# 1 Chronicles 15 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 15.txt`, extracted to this folder; 29 numbered verses.
- Draft: `Chapter 15 - Verse Data.mjs` generated 29 ordered verses. David's tent and Levite-only carrying instruction, the six Levite branch counts, the correction of prior handling, shoulder-and-pole carrying, named singers and gatekeepers, seven bulls and seven rams, linen clothing, and Michal's response are represented. Full independent name, instrument, count, and theological review remains pending.
- `node --check '1 Chronicles/Chapter 15 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 15`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 15 - Working Draft.md'` passed. Compilation produced 29 verses and 134 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 15 - Working Draft.md'` reported zero heuristic flags. This does not prove natural whole-verse voice; repeated roster endings, numerical echoes, and music terminology need editorial review.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 15` passed: 29 verses and 134 reader-matched glosses; pcm/yo/de/he each 29, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Independent source/name/count review, native-language accuracy, contextual gloss precision, natural code-switch flow, full source meaning, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
