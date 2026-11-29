# 1 Chronicles 14 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 14.txt`, extracted to this folder; 17 numbered verses.
- Draft: `Chapter 14 - Verse Data.mjs` generated 17 ordered verses. Hiram's supplies and craftsmen, David's Jerusalem children, both Philistine campaigns, both inquiries of God, the changed second instruction, Gibeon-to-Gezer battle extent, and the LORD's spreading of David's reputation are represented. Full independent source, child-name, and God-speech review remains pending.
- `node --check '1 Chronicles/Chapter 14 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 14`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 14 - Working Draft.md'` passed. Compilation produced 17 verses and 88 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 14 - Working Draft.md'` reported zero heuristic flags. This does not prove natural whole-verse voice; roster and repeated location phrasing remain editorial concerns.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 14` passed: 17 verses and 88 reader-matched glosses; pcm/yo/de/he each 17, fr/ig each 5, ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Independent historical/theological review, native-language accuracy, contextual gloss precision, natural code-switch flow, full source meaning, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
