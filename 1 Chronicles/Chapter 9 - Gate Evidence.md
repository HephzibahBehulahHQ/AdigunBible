# 1 Chronicles 9 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 9.txt`, extracted to this folder; 44 numbered verses.
- Draft: `Chapter 9 - Verse Data.mjs` generated 44 ordered verses covering exile and resettlement, Jerusalem's families, priests and Levites, gatekeeper duties, singers, and Gibeon's line through Azel. The 690, 956, 1,760, 212, and six-son figures are retained. Full independent review of genealogy, service details, and source meaning remains pending.
- `node --check '1 Chronicles/Chapter 9 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 9`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 9 - Working Draft.md'` passed. Compilation produced 44 verses and 194 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 9 - Working Draft.md'` reported zero heuristic flags. This does not prove natural whole-verse voice; repeated service-list phrasing needs editorial review.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 9` passed: 44 verses and 194 reader-matched glosses; pcm/yo/de/he each 44, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Independent genealogy/service review, native-language accuracy, contextual gloss precision, natural code-switch flow, full source meaning, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
