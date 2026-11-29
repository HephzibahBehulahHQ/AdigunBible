# Proverbs 17 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: existing `Proverbs/Chapter 17.txt` from the saved local Bible corpus; 28 numbered verses. `scripts/draft-local-proverbs-17.mjs` generated the ordered `Working Draft.md`; compiler produced the local draft text and 130 contextual hover gloss records.
- `node --check scripts/draft-local-proverbs-17.mjs`, `node scripts/draft-local-proverbs-17.mjs`, and `node scripts/compile-local-chapter.mjs 'Proverbs/Chapter 17 - Working Draft.md'` passed.
- `node scripts/verify-local-wisdom.mjs Proverbs 17` passed: 28 ordered verses, all 130 gloss phrases matched reader tokens; pcm/yo/de/he each 28, fr/ig/ha/jam each 4, es/sw each 1.
- A full 28-verse emoji-stripped pass revised rhythm, repeated English, and the placement of French/Igbo/Hausa/Jamaican/rotating-language phrases. The two remaining plain-cue advisory verses (21 and 25) retain a sober family-grief tone. `node scripts/audit-local-voice.mjs --strict --details 'Proverbs/Chapter 17 - Working Draft.md'` passed hard checks and marked 2 verses for plain-cue review. Cue counts alone do not establish final voice quality.
- Independent verse-by-verse source meaning, final whole-verse Gen Z voice and natural multilingual flow, native-language accuracy, contextual gloss precision, reader registration, hover/navigation, and visual rendering remain **pending**. The draft has been read without emojis, but some concise proverbs inevitably restate concepts across several required languages; an independent editor should challenge each join. Do not mark the chapter complete or merge-ready.
