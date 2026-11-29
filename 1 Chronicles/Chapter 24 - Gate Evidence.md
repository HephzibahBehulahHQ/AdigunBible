# 1 Chronicles 24 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 24.txt`, extracted here; 31 numbered verses.
- Draft: `Chapter 24 - Verse Data.mjs` generated 31 ordered verses; compiler produced `Chapter 24 - AdigunBible local draft.txt` and 142 hover gloss records. Source comparison preserved Aaron's four sons, Eleazar/Ithamar's 16/8 leadership split, Shemaiah's record, all 24 lots and their names in order, and the remaining Levite kinship list. The lots use a repeated roster pattern and require a substantial independent whole-verse voice, number-word, native-language, and name review.
- `node --check '1 Chronicles/Chapter 24 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 24`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 24 - Working Draft.md'` passed.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 24 - Working Draft.md'` passed hard checks but marked all 31 verses for plain-voice review. This advisory finding remains open.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 24` passed: 31 verses, 142 reader-matched glosses; pcm/yo/de/he each 31, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Whole-verse original Gen Z voice, natural multilingual joins, native accuracy, exact gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
