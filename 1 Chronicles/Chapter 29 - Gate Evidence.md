# 1 Chronicles 29 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 29.txt`, extracted here; 30 numbered verses.
- Draft: `Chapter 29 - Verse Data.mjs` generated 30 ordered verses; compiler produced the local draft text and 138 hover gloss records. The draft follows David's materials and gifts, the leaders' gifts with stated counts, David's prayer, Solomon's anointing and reign, and David's death and cited records. Independent source/detail review remains pending.
- `node --check '1 Chronicles/Chapter 29 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 29`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 29 - Working Draft.md'` passed.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 29` passed: 30 verses, 138 reader-matched glosses; pcm/yo/de/he each 30, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 29 - Working Draft.md'` passed hard checks but marked all 30 verses for plain-voice review.
- Whole-verse original Gen Z voice, natural multilingual joins, native accuracy, exact contextual gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Recheck verse 7's amounts and units, verses 11–19's prayer wording, and verse 22's second anointing. Do not mark the chapter complete or merge-ready.
