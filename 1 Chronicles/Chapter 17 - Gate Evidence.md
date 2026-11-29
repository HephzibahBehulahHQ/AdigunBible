# 1 Chronicles 17 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 17.txt`, extracted here; 27 numbered verses.
- Draft: `Chapter 17 - Verse Data.mjs` generated 27 ordered verses, compiled to `Chapter 17 - AdigunBible local draft.txt` and 126 contextual hover gloss records. The LORD's covenant speech (4–14) and David's prayer (16–27) retain their verse positions. I revised duplicated joins and checked the stripped prose against the saved source, but independent theological, original-voice, and native-language review remain pending.
- `node --check '1 Chronicles/Chapter 17 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 17`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 17 - Working Draft.md'` passed.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 17 - Working Draft.md'` passed structural checks, but marked 24 verses for plain-voice review. Those advisory flags remain open.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 17` passed: 27 verses and 126 reader-matched glosses; pcm/yo/de/he each 27, fr/ig/ha/jam each 4, es/sw each 1. No actual reader rendering was checked.
- Final whole-verse Gen Z voice, natural multilingual joins, native accuracy, meaning/gloss precision, and hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
