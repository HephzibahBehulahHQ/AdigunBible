# 1 Chronicles 26 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 26.txt`, extracted here; 32 numbered verses.
- Draft: `Chapter 26 - Verse Data.mjs` generated 32 ordered verses; compiler produced `Chapter 26 - AdigunBible local draft.txt` and 146 hover gloss records. Source comparison retained the Korhite/Merari gatekeeper lines, 62 Obed-edom men, 18 Meshelemiah men, 13 Hosah men, the east/north/south/west lots and guard counts, Ahijah and the other treasury keepers, the Eliezer-to-Shelomith lineage, 1,700 west-Jordan officers, David's fortieth-year search, and 2,700 eastern leaders. Names, kinship, numeric statements, and native-language phrases need independent review.
- `node --check '1 Chronicles/Chapter 26 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 26`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 26 - Working Draft.md'` passed.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 26 - Working Draft.md'` passed hard checks but marked all 32 verses for plain-voice review. This advisory finding remains open.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 26` passed: 32 verses, 146 reader-matched glosses; pcm/yo/de/he each 32, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Whole-verse original Gen Z voice, natural multilingual joins, native accuracy, exact gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
