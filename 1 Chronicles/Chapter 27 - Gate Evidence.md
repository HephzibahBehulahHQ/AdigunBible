# 1 Chronicles 27 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 27.txt`, extracted here; 34 numbered verses.
- Draft: `Chapter 27 - Verse Data.mjs` generated 34 ordered verses; compiler produced `Chapter 27 - AdigunBible local draft.txt` and 154 hover gloss records. Source comparison retained twelve monthly 24,000-person army courses, the first four commanders' additional details, the tribal rulers, the incomplete census and its wrath, property stewards, and royal advisers. Independent source, name, number, native-language, and editorial review remains pending.
- `node --check '1 Chronicles/Chapter 27 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 27`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 27 - Working Draft.md'` passed.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 27 - Working Draft.md'` passed hard checks but marked all 34 verses for plain-voice review. This advisory finding remains open.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 27` passed: 34 verses, 154 reader-matched glosses; pcm/yo/de/he each 34, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Whole-verse original Gen Z voice, natural multilingual joins, native accuracy, exact gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
