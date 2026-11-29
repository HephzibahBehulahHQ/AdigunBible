# 1 Chronicles 23 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 23.txt`, extracted here; 32 numbered verses.
- Draft: `Chapter 23 - Verse Data.mjs` generated 32 ordered verses; compiler produced `Chapter 23 - AdigunBible local draft.txt` and 146 hover gloss records. Source comparison retained David's handoff to Solomon, the 38,000 Levites from age 30, the 24,000/6,000/4,000/4,000 duty counts, the named Gershon/Kohath/Merari lines, and the later age-20 threshold and temple tasks. The roster and name transliterations need an independent source and native-language pass.
- `node --check '1 Chronicles/Chapter 23 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 23`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 23 - Working Draft.md'` passed.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 23 - Working Draft.md'` passed hard checks but marked all 32 verses for plain-voice review. This advisory finding remains open.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 23` passed: 32 verses, 146 reader-matched glosses; pcm/yo/de/he each 32, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Whole-verse original Gen Z voice, natural multilingual joins, native accuracy, exact gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
