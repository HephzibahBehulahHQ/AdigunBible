# 1 Chronicles 28 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 28.txt`, extracted here; 21 numbered verses.
- Draft: `Chapter 28 - Verse Data.mjs` generated 21 ordered verses; compiler produced the local draft text and 102 hover gloss records. The draft follows David's assembly and speech, the conditional charge to Solomon, and the handed-over temple plans, weights, and skilled workers. Independent source/detail review remains pending.
- `node --check '1 Chronicles/Chapter 28 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 28`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 28 - Working Draft.md'` passed.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 28` passed: 21 verses, 102 reader-matched glosses; pcm/yo/de/he each 21, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 28 - Working Draft.md'` passed hard checks but marked all 21 verses for plain-voice review.
- Whole-verse original Gen Z voice, natural multilingual joins, native accuracy, exact contextual gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Recheck verse 4's election order and verses 11–18's architectural/object detail. Do not mark the chapter complete or merge-ready.
