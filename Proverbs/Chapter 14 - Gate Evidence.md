# Proverbs 14 — local draft evidence

Status: **provisional local draft; not release ready**. No Git, reader, merge, or deployment edits were made.

- Source: existing `Proverbs/Chapter 14.txt` from the saved local Bible corpus; 35 numbered verses. `scripts/draft-local-proverbs-14.mjs` generated the ordered `Working Draft.md`; compiler produced local draft text and 158 hover gloss records.
- `node --check scripts/draft-local-proverbs-14.mjs`, `node scripts/draft-local-proverbs-14.mjs`, and `node scripts/compile-local-chapter.mjs 'Proverbs/Chapter 14 - Working Draft.md'` passed.
- `node scripts/verify-local-wisdom.mjs Proverbs 14` passed: 35 ordered verses, all 158 gloss phrases matched reader tokens; pcm/yo/de/he each 35, fr/ig/ha/jam each 4, es/sw each 1.
- A full 35-verse emoji-stripped pass rewove the additional chapter languages, corrected duplicated English around switches, revised verse 16's fool/raging phrase, and corrected verse 31's German contextual gloss. After regeneration, `node scripts/audit-local-voice.mjs --strict --details 'Proverbs/Chapter 14 - Working Draft.md'` passed hard checks and marked verses 10, 13, and 32 for plain-cue review. Those three retain a sober pain/death tone; cue counts alone do not establish final voice quality.
- Verse-by-verse meaning, original whole-verse Gen Z voice, natural code-switch flow, native-language accuracy, contextual gloss precision, reader registration, hover/navigation, and visual rendering remain **pending**. Review the descriptive wealth/friendship saying in verse 20 and the death/hope saying in verse 32 without turning either into an endorsement or a promise beyond its wording. Do not mark the chapter complete or merge-ready.
