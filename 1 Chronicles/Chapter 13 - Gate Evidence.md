# 1 Chronicles 13 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 13.txt`, extracted to this folder; 14 numbered verses.
- Draft: `Chapter 13 - Verse Data.mjs` generated 14 ordered verses. David's consultation and proposal, the ark's route from Kirjath-jearim, Abinadab's new cart, the instruments, Uzza's act and death, David's fear, the move to Obed-edom, and the three-month blessing are represented. The death and judgment are kept solemn. Full independent source and theological review remains pending.
- `node --check '1 Chronicles/Chapter 13 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 13`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 13 - Working Draft.md'` passed. Compilation produced 14 verses and 74 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 13 - Working Draft.md'` returned zero hard failures and **three plain-cue advisory flags (9, 10, 12)**. I did not add a flippant slang tag to the stumbling, death, and fear verses just to suppress these flags. Whole-verse voice remains pending.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 13` passed: 14 verses and 74 reader-matched glosses; pcm/yo/de/he each 14, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Independent source review, native-language accuracy, contextual gloss precision, natural code-switch flow, solemn whole-verse voice, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
