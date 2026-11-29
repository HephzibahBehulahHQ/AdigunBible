# 1 Chronicles 25 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 25.txt`, extracted here; 31 numbered verses.
- Draft: `Chapter 25 - Verse Data.mjs` generated 31 ordered verses; compiler produced `Chapter 25 - AdigunBible local draft.txt` and 142 hover gloss records. Source comparison kept Asaph/Jeduthun/Heman's service, the 288 trained singers, and all 24 lots with their names and twelve-person groups. Verse 3 of the saved source lists five named sons of Jeduthun while stating six; the draft preserves the stated count and named list without inventing a sixth person. This discrepancy needs source review. The lot verses use a repeated roster pattern and require independent editorial review.
- `node --check '1 Chronicles/Chapter 25 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 25`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 25 - Working Draft.md'` passed.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 25 - Working Draft.md'` passed hard checks but marked all 31 verses for plain-voice review. This advisory finding remains open.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 25` passed: 31 verses, 142 reader-matched glosses; pcm/yo/de/he each 31, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Whole-verse original Gen Z voice, natural multilingual joins, native accuracy, exact gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
