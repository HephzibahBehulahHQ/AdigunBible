# 1 Chronicles 12 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 12.txt`, extracted to this folder; 40 numbered verses.
- Draft: `Chapter 12 - Verse Data.mjs` generated 40 ordered verses. David's Ziklag helpers, ambidextrous Benjaminite fighters, ordered Gadite captains, David's peace-or-betrayal speech, Amasai's Spirit-led reply, Manasseh's affiliation, tribal muster counts, and the three-day provision and joy at Hebron are represented. The two Jozabads in verse 20 and the large tribal numbers are retained. Full independent names, counts, and source-meaning review remains pending.
- `node --check '1 Chronicles/Chapter 12 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 12`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 12 - Working Draft.md'` passed. Compilation produced 40 verses and 178 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 12 - Working Draft.md'` reported zero heuristic flags. This does not prove natural whole-verse voice; repeated count and roster endings remain editorial concerns.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 12` passed: 40 verses and 178 reader-matched glosses; pcm/yo/de/he each 40, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Independent historical review, native-language accuracy, contextual gloss precision, natural code-switch flow, full source meaning, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
