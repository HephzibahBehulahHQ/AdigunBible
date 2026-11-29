# 1 Chronicles 11 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 11.txt`, extracted to this folder; 47 numbered verses.
- Draft: `Chapter 11 - Verse Data.mjs` generated 47 ordered verses. David's Hebron covenant and anointing, Zion's capture, Joab's command, the mighty men's exploits, David's refusal to drink the risked water, and the named warrior roll are present. A source check corrected the first-person pronoun in the LORD's quoted promise at verse 2. Full independent names, ranks, counts, and source-meaning review remains pending.
- `node --check '1 Chronicles/Chapter 11 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 11`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 11 - Working Draft.md'` passed. Compilation produced 47 verses and 206 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 11 - Working Draft.md'` reported zero heuristic flags. This does not prove natural whole-verse voice; repetitive roster endings and several switched-clause joins remain editorial concerns.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 11` passed: 47 verses and 206 reader-matched glosses; pcm/yo/de/he each 47, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Independent historical review, native-language accuracy, contextual gloss precision, natural code-switch flow, full source meaning, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
