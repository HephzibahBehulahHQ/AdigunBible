# Proverbs 11 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: existing `Proverbs/Chapter 11.txt` from the saved local Bible corpus; 31 numbered verses. `scripts/draft-local-proverbs-11.mjs` generated the ordered `Working Draft.md`; compiler produced local draft text and 142 hover gloss records.
- `node --check scripts/draft-local-proverbs-11.mjs`, `node scripts/draft-local-proverbs-11.mjs`, and `node scripts/compile-local-chapter.mjs 'Proverbs/Chapter 11 - Working Draft.md'` passed.
- `node scripts/verify-local-wisdom.mjs Proverbs 11` passed: 31 ordered verses, all 142 gloss phrases matched reader tokens; pcm/yo/de/he each 31, fr/ig/ha/jam each 4, es/sw each 1.
- `node scripts/audit-local-voice.mjs --strict --details 'Proverbs/Chapter 11 - Working Draft.md'` passed hard checks but marked all 31 verses for plain-voice review. That advisory finding remains open.
- Verse-by-verse meaning, original whole-verse Gen Z voice, natural code-switch flow, native-language accuracy, contextual gloss precision, reader registration, hover/navigation, and visual rendering remain **pending**. Specifically review verse 22's analogy and verse 30's “wins souls” wording against source meaning. Do not mark the chapter complete or merge-ready.
