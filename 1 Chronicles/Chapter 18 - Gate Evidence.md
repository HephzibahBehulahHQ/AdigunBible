# 1 Chronicles 18 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 18.txt`, extracted here; 17 numbered verses.
- Draft: `Chapter 18 - Verse Data.mjs` generated 17 ordered verses; compiler produced `Chapter 18 - AdigunBible local draft.txt` and 86 hover gloss records. I checked the stripped prose against the saved source for the 1,000 chariots, 7,000 horsemen, 20,000 footmen, 100 retained chariots, 22,000 Syrians, 18,000 Edomites, named cities and officials, and the LORD's preservation of David. Independent source, native-language, and editorial review remains pending.
- `node --check '1 Chronicles/Chapter 18 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 18`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 18 - Working Draft.md'` passed.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 18 - Working Draft.md'` passed hard checks but marked 16 verses for plain-voice review. This advisory finding remains open.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 18` passed: 17 verses, 86 reader-matched glosses, pcm/yo/de/he each 17, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Whole-verse original Gen Z voice, natural language joins, native accuracy, exact gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
