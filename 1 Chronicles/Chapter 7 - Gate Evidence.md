# 1 Chronicles 7 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: saved `bible.zip` entry `bible/1 Chronicles/Chapter 7.txt`, extracted to this folder; 40 numbered verses.
- Draft: `Chapter 7 - Verse Data.mjs` generated 40 ordered verses across Issachar (1–5), Benjamin (6–12), Naphtali (13), Manasseh (14–19), Ephraim (20–29), and Asher (30–40). The source's war totals, Ephraim's grief, Sherah's building, and town names are retained. Full independent name/kinship/territory review remains pending, especially ambiguous Manasseh relationships in verses 14–18.
- `node --check '1 Chronicles/Chapter 7 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 7`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 7 - Working Draft.md'` passed. Compilation produced 40 verses and 178 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 7 - Working Draft.md'` reported zero heuristic flags. This does not prove natural whole-verse voice; genealogy phrasing remains a substantive editorial review item.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 7` passed: 40 verses and 178 reader-matched glosses; pcm/yo/de/he each 40, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Native-language accuracy, contextual gloss precision, natural code-switch flow, full source meaning, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
