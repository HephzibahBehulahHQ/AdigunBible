# 1 Chronicles 16 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 16.txt`, extracted to this folder; 43 numbered verses.
- Draft: `Chapter 16 - Verse Data.mjs` generated 43 ordered verses. Ark placement and offerings, portions to every Israelite, Asaph's assignment, the praise and covenant song (8–36), and the continuing daily ministry at the ark and Gibeon are represented. I corrected duplicated prose joins after stripping emojis. Full independent theological, poetic, service-name, and source-meaning review remains pending.
- `node --check '1 Chronicles/Chapter 16 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 16`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 16 - Working Draft.md'` passed. Compilation produced 43 verses and 190 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 16 - Working Draft.md'` reported zero heuristic flags. This does not prove original natural whole-verse voice; the long song's rhythm and multilingual joins need editorial review.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 16` passed: 43 verses and 190 reader-matched glosses; pcm/yo/de/he each 43, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Independent source/theological review, native-language accuracy, contextual gloss precision, natural code-switch flow, full source meaning, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
