# 1 Chronicles 5 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: existing `bible.zip` entry `bible/1 Chronicles/Chapter 5.txt`, extracted to this folder; 26 numbered verses.
- Draft: `Chapter 5 - Verse Data.mjs` generated 26 ordered verses. Undecorated prose was checked against the saved source for Reuben's lost birthright and Judah/Joseph distinction (1–2), Reuben and Gad lineages/territory (3–17), the war and its exact counts (18–22), and Manasseh's land, apostasy, and exile (23–26).
- `node --check '1 Chronicles/Chapter 5 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 5`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 5 - Working Draft.md'` passed. Compilation produced 26 verses and 122 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 5 - Working Draft.md'` reported zero hard or advisory flags. This heuristic does not prove whole-verse natural voice.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 5` passed: 26 verses and 122 reader-matched glosses; pcm/yo/de/he each 26, fr/ig/ha/jam each 4, es/sw each 1. No actual rendered reader candidate was checked.
- Exact figures retained: 44,760 war-ready men (18); 50,000 camels, 250,000 sheep, 2,000 donkeys, and 100,000 men (21). The people are separated from the livestock in the prose. Pul and Tilgathpilneser are both named in the exile account (26).
- Independent historical/name review, native-language accuracy, contextual gloss precision, natural code-switch flow, full meaning, and actual hover/navigation/visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
