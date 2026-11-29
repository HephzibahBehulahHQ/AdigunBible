# 1 Chronicles 6 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 6.txt`, extracted to this folder; 81 numbered verses.
- Draft: `Chapter 6 - Verse Data.mjs` generated 81 ordered verses. The local draft follows Levi's lines, Aaron's priestly work, David's appointed singers, and the Levitical town allotments. I corrected several redundant names and awkward joins in the genealogy and town sections. Full independent name, relationship, and allotment review remains pending.
- `node --check '1 Chronicles/Chapter 6 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 6`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 6 - Working Draft.md'` passed. Compilation produced 81 verses and 342 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 6 - Working Draft.md'` reported zero heuristic flags. This does not prove natural whole-verse voice; repetitive town-list phrasing remains an editorial concern.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 6` passed: 81 verses and 342 reader-matched glosses; pcm/yo/de/he each 81, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Native-language accuracy, contextual gloss precision, natural code-switch flow, full source meaning, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
