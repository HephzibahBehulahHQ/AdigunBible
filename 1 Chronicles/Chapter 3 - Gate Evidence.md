# 1 Chronicles 3 — local draft evidence

Status: **provisional draft; owner authorized immediate batch publication while editorial and visual checks remain pending**. This evidence does not mark the chapter final.

- Source: existing `bible.zip` entry `bible/1 Chronicles/Chapter 3.txt`, extracted to this folder; 24 numbered verses.
- Draft: `Chapter 3 - Verse Data.mjs` generates `Chapter 3 - Working Draft.md`; every source verse appears once, in order. The chapter includes David's Hebron and Jerusalem sons, Solomon's successor line, Josiah's sons, and the later Jeconiah/Zerubbabel families.
- `node --check '1 Chronicles/Chapter 3 - Verse Data.mjs'` and `node scripts/draft-local-historical-chapter.mjs '1 Chronicles' 3` passed.
- `node scripts/compile-local-chapter.mjs '1 Chronicles/Chapter 3 - Working Draft.md'` produced 24 verses and 115 hover glosses with palette emoji decoration.
- `node scripts/audit-local-voice.mjs --strict --details '1 Chronicles/Chapter 3 - Working Draft.md'` passed its structural minimum: parallel=0, repeated-core-gloss=0, overused-core-phrase=0, main-prose-without-voice-cue=0, sparkle-heavy=0. This does not establish whole-verse editorial quality; several genealogy lines repeat count and lineage wording.
- `node scripts/verify-local-reader-candidate.mjs '1 Chronicles' 3 Psalms/.owner-refresh-candidate.html` passed: 24 verses, 115 reader-matched glosses; pcm/yo/de/he each 24 verses, fr 5, ig/ha/jam each 4, es/sw each 1. The aggregate reader renderer audit passed, while visual mouse-hover inspection remains pending.
- Undecorated prose was read against the saved source for name order and family connections. Independent review remains necessary for spelling and kinship ambiguity in verses 17, 21, and 22, including the source's stated six in verse 22 alongside five listed names. The draft preserves the stated six without inventing a missing name.
- Native-language accuracy, contextual gloss precision, natural code-switch flow, full meaning, and actual hover/navigation/visual rendering remain **pending**. The reader must display a provisional notice; do not mark the chapter editorially complete.
