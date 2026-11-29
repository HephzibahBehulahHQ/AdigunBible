# Proverbs 12 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: existing `Proverbs/Chapter 12.txt` from the saved local Bible corpus; 28 numbered verses. `scripts/draft-local-proverbs-12.mjs` generated the ordered `Working Draft.md`; compiler produced local draft text and 130 hover gloss records.
- `node --check scripts/draft-local-proverbs-12.mjs`, `node scripts/draft-local-proverbs-12.mjs`, and `node scripts/compile-local-chapter.mjs 'Proverbs/Chapter 12 - Working Draft.md'` passed.
- `node scripts/verify-local-wisdom.mjs Proverbs 12` passed: 28 ordered verses, all 130 gloss phrases matched reader tokens; pcm/yo/de/he each 28, fr/ig/ha/jam each 4, es/sw each 1.
- `node scripts/audit-local-voice.mjs --strict --details 'Proverbs/Chapter 12 - Working Draft.md'` passed hard checks but marked all 28 verses for plain-voice review. That advisory finding remains open.
- Verse-by-verse meaning, original whole-verse Gen Z voice, natural code-switch flow, native-language accuracy, contextual gloss precision, reader registration, hover/navigation, and visual rendering remain **pending**. Specifically review verse 21's wisdom-saying scope and verse 26's source-text ambiguity. Do not mark the chapter complete or merge-ready.
