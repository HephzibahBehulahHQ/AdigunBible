# Proverbs 15 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: existing `Proverbs/Chapter 15.txt` from the saved local Bible corpus; 33 numbered verses. `scripts/draft-local-proverbs-15.mjs` generated the ordered `Working Draft.md`; compiler produced local draft text and 150 hover gloss records.
- `node --check scripts/draft-local-proverbs-15.mjs`, `node scripts/draft-local-proverbs-15.mjs`, and `node scripts/compile-local-chapter.mjs 'Proverbs/Chapter 15 - Working Draft.md'` passed.
- `node scripts/verify-local-wisdom.mjs Proverbs 15` passed: 33 ordered verses, all 150 gloss phrases matched reader tokens; pcm/yo/de/he each 33, fr/ig/ha/jam each 4, es/sw each 1.
- A full 33-verse emoji-stripped pass revised spoken rhythm, rewove the chapter's additional languages inside sentences, and corrected the German pursuit-of-righteousness phrase in verse 9, the timely-word gloss in verse 23, the wicked-people referent in verse 29, and the life-giving correction phrase in verse 31. After regeneration, `node scripts/audit-local-voice.mjs --strict --details 'Proverbs/Chapter 15 - Working Draft.md'` passed hard checks and marked eight verses for plain-cue review (4, 19, 22, 24–26, 28, 31). Cue counts alone do not establish final voice quality.
- Verse-by-verse meaning, original whole-verse Gen Z voice, natural code-switch flow, native-language accuracy, contextual gloss precision, reader registration, hover/navigation, and visual rendering remain **pending**. Review verse 11's Sheol/ruin wording and verse 27's "gifts" in its corrupt-gain context. Do not mark the chapter complete or merge-ready.
