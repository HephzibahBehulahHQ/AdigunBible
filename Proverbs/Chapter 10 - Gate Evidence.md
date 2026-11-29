# Proverbs 10 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: existing `Proverbs/Chapter 10.txt` from the saved local Bible corpus; 32 numbered verses. `scripts/draft-local-proverbs-10.mjs` generated the ordered `Working Draft.md`; compiler produced local draft text and 146 hover gloss records.
- `node --check scripts/draft-local-proverbs-10.mjs`, `node scripts/draft-local-proverbs-10.mjs`, and `node scripts/compile-local-chapter.mjs 'Proverbs/Chapter 10 - Working Draft.md'` passed.
- `node scripts/verify-local-wisdom.mjs Proverbs 10` passed: 32 ordered verses, all 146 gloss phrases matched reader tokens; pcm/yo/de/he each 32, fr/ig/ha/jam each 4, es/sw each 1.
- `node scripts/audit-local-voice.mjs --strict --details 'Proverbs/Chapter 10 - Working Draft.md'` passed hard checks but marked all 32 verses for plain-voice review. That advisory finding remains open.
- Verse-by-verse meaning, original whole-verse Gen Z voice, natural code-switch flow, native-language accuracy, contextual gloss precision, reader registration, hover/navigation, and visual rendering remain **pending**. In particular review the source-text choices for verses 3, 15, and 26. Do not mark the chapter complete or merge-ready.
