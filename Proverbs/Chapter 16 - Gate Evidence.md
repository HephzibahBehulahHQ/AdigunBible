# Proverbs 16 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: existing `Proverbs/Chapter 16.txt` from the saved local Bible corpus; 33 numbered verses. `scripts/draft-local-proverbs-16.mjs` generated the ordered `Working Draft.md`; compiler produced the local draft text and 150 contextual hover gloss records.
- `node --check scripts/draft-local-proverbs-16.mjs`, `node scripts/draft-local-proverbs-16.mjs`, and `node scripts/compile-local-chapter.mjs 'Proverbs/Chapter 16 - Working Draft.md'` passed.
- `node scripts/verify-local-wisdom.mjs Proverbs 16` passed: 33 ordered verses, all 150 gloss phrases matched reader tokens; pcm/yo/de/he each 33, fr/ig/ha/jam each 4, es/sw each 1.
- A full 33-verse emoji-stripped voice pass rewove the chapter's French, Igbo, Hausa, Jamaican, Spanish, and Swahili phrases into sentences, removed repeated English after switched phrases, and revised spoken rhythm. After regeneration, `node scripts/audit-local-voice.mjs --strict --details 'Proverbs/Chapter 16 - Working Draft.md'` passed hard checks and marked verses 20, 30, and 31 for plain-cue review. Cue counts alone do not establish final voice quality.
- Verse 4's statement that the LORD made all things, including the wicked for the day of evil, and verse 10's language about a king's judgment need careful theological/contextual review. Verse-by-verse meaning, original whole-verse Gen Z voice, natural code-switch flow, native-language accuracy, contextual gloss precision, reader registration, hover/navigation, and visual rendering remain **pending**. Do not mark the chapter complete or merge-ready.
