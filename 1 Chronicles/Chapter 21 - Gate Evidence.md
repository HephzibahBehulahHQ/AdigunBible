# 1 Chronicles 21 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 21.txt`, extracted here; 30 numbered verses.
- Draft: `Chapter 21 - Verse Data.mjs` generated 30 ordered verses; compiler produced `Chapter 21 - AdigunBible local draft.txt` and 138 hover gloss records. Source comparison retained Satan's provocation, Joab's objection, Israel's 1,100,000 and Judah's 470,000 sword-bearing men, 70,000 plague deaths, the angel at Ornan's floor, David's confession, the full-price purchase for 600 gold shekels, the altar/fire response, and Gibeon. I repaired obvious duplicated joins, but independent theological, voice, and language review remains pending.
- `node --check '1 Chronicles/Chapter 21 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 21`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 21 - Working Draft.md'` passed.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 21 - Working Draft.md'` passed hard checks but marked all 30 verses for plain-voice review. This advisory finding remains open.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 21` passed: 30 verses, 138 reader-matched glosses; pcm/yo/de/he each 30, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Whole-verse original Gen Z voice, natural multilingual joins, native accuracy, exact gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
