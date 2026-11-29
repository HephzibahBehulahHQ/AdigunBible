# 1 Chronicles 20 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 20.txt`, extracted here; 8 numbered verses.
- Draft: `Chapter 20 - Verse Data.mjs` generated 8 ordered verses; compiler produced `Chapter 20 - AdigunBible local draft.txt` and 50 hover gloss records. Source comparison kept Joab's Rabbah campaign with David in Jerusalem, the crown's one-talent weight, the severe treatment of Ammon's people, the three Philistine wars, Lahmi as Goliath's brother, the Gath fighter's 24 digits, and Jonathan son of Shimea. Independent source, idiom, native-language, and editorial review remains pending.
- `node --check '1 Chronicles/Chapter 20 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 20`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 20 - Working Draft.md'` passed.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 20 - Working Draft.md'` passed hard checks but marked 7 verses for plain-voice review. That advisory finding remains open.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 20` passed: 8 verses, 50 reader-matched glosses; pcm/yo/de/he each 8, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Whole-verse original Gen Z voice, natural multilingual joins, native accuracy, exact gloss meaning, full Scripture meaning, and hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
