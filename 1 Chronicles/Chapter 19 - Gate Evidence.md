# 1 Chronicles 19 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 19.txt`, extracted here; 19 numbered verses.
- Draft: `Chapter 19 - Verse Data.mjs` generated 19 ordered verses; compiler produced `Chapter 19 - AdigunBible local draft.txt` and 94 hover gloss records. Hanun's insult to David's messengers, David's care for their shame, Joab and Abishai's battle positions, the 32,000 chariots, and the later 7,000 chariot fighters/40,000 foot soldiers are present. I checked stripped prose against the saved source and repaired obvious duplicated joins. Independent source/meaning and language review remains pending.
- `node --check '1 Chronicles/Chapter 19 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 19`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 19 - Working Draft.md'` passed.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 19 - Working Draft.md'` passed hard checks but marked all 19 verses for plain-voice review. This is an open advisory failure for final editorial readiness.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 19` passed: 19 verses, 94 reader-matched glosses; pcm/yo/de/he each 19, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Whole-verse original Gen Z voice, natural multilingual joins, native accuracy, exact gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
