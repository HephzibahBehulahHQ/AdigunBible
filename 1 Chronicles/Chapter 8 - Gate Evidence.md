# 1 Chronicles 8 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 8.txt`, extracted to this folder; 40 numbered verses.
- Draft: `Chapter 8 - Verse Data.mjs` generated 40 ordered verses across Benjamin's family branches and the Saul lineage. Source names, Gibeon/Jerusalem locations, the Ono and Lod building notice, Gath expulsion, Ulam's archers, and the 150 descendants are present. The pronoun and marriage sequence in verses 6–8 needs independent source review.
- `node --check '1 Chronicles/Chapter 8 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 8`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 8 - Working Draft.md'` passed. Compilation produced 40 verses and 178 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 8 - Working Draft.md'` reported zero heuristic flags. This does not prove natural whole-verse voice; repeated genealogy phrasing remains an editorial concern.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 8` passed: 40 verses and 178 reader-matched glosses; pcm/yo/de/he each 40, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Independent name/kinship review, native-language accuracy, contextual gloss precision, natural code-switch flow, full source meaning, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
