# Proverbs 13 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: existing `Proverbs/Chapter 13.txt` from the saved local Bible corpus; 25 numbered verses. `scripts/draft-local-proverbs-13.mjs` generated the ordered `Working Draft.md`; compiler produced local draft text and 118 hover gloss records.
- `node --check scripts/draft-local-proverbs-13.mjs`, `node scripts/draft-local-proverbs-13.mjs`, and `node scripts/compile-local-chapter.mjs 'Proverbs/Chapter 13 - Working Draft.md'` passed.
- `node scripts/verify-local-wisdom.mjs Proverbs 13` passed: 25 ordered verses, all 118 gloss phrases matched reader tokens; pcm/yo/de/he each 25, fr/ig/ha/jam each 4, es/sw each 1.
- A full 25-verse emoji-stripped pass rewove chapter-language phrases and removed repeated English. Verse 8 now preserves the source's literal “does not hear rebuke” without choosing a threat interpretation; verse 23 keeps “judgment” open rather than asserting a specific social or personal cause; verse 24 preserves the rod/love contrast without adding editorial notes to Scripture text. After regeneration, `node scripts/audit-local-voice.mjs --strict --details 'Proverbs/Chapter 13 - Working Draft.md'` passed hard checks and marked those three sober/ambiguous verses for plain-cue review. Cue counts alone do not establish final voice quality.
- Independent verse-by-verse meaning, final whole-verse Gen Z voice and natural multilingual flow, native-language accuracy, contextual gloss precision, reader registration, hover/navigation, and visual rendering remain **pending**. Recheck verses 8, 23, and 24 against source context before any release. Do not mark the chapter complete or merge-ready.
