# 1 Chronicles 4 — local draft evidence

Status: **provisional draft; owner authorized immediate batch publication while editorial and visual checks remain pending**. This evidence does not mark the chapter final.

- Source: existing `bible.zip` entry `bible/1 Chronicles/Chapter 4.txt`, extracted to this folder; 43 numbered verses.
- Draft: `Chapter 4 - Verse Data.mjs` generates 43 verses in source order. The undecorated prose was compared with the saved source for Judah's genealogies (1–23), Jabez's naming and full prayer (9–10), Simeon's sons and towns (24–38), and the move to Gedor and Seir (39–43).
- `node --check '1 Chronicles/Chapter 4 - Verse Data.mjs'`, `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 4`, and `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 4 - Working Draft.md'` passed. Compilation produced 43 verses and 190 hover glosses with palette emoji decoration.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 4 Psalms/.owner-refresh-candidate.html` passed: 43 verses, 190 reader-matched glosses; pcm/yo/de/he each 43, fr/ig/ha/jam each 4, es/sw each 1. The aggregate reader renderer audit passed; visual mouse-hover inspection remains pending.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 4 - Working Draft.md'` reported zero hard flags and one prose advisory (verse 41). That verse describes destruction and displacement; its solemnity must be preserved in editorial review. The zero hard flags do not establish natural whole-verse voice.
- Independent name, kinship, and source-meaning review remains open, especially compact or ambiguous family wording in verses 3–4 and 17–19, the ancient names in 21–22, the ancestral chain in 35–37, and the violent events in 41–43. The draft does not resolve source ambiguities by inventing new relatives.
- Native-language accuracy, contextual gloss precision, natural code-switch flow, full meaning, and actual hover/navigation/visual rendering remain **pending**. The reader must display a provisional notice; do not mark the chapter editorially complete.
