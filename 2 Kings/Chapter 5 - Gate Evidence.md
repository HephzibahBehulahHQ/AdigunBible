# 2 Kings 5 — local draft evidence

Status: **draft; do not merge or deploy**. Independent whole-verse voice editing, language review, reader integration, hover interaction, and visual rendering are pending. A cue heuristic does not establish editorial readiness.

- Source: `bible.zip` → `bible/2 Kings/Chapter 5.txt` (also saved here as `Chapter 5.txt`); 27 numbered verses.
- Draft: `Chapter 5 - Working Draft.md` generated from `Chapter 5 - Verse Data.mjs` and `Chapter 5 - Woven Revision.mjs` by `scripts/draft-local-historical-chapter.mjs`; 27 verses in source order. Four core switches per verse are woven into the sentence with contextual glosses; the original scaffold remains in the data module for comparison.
- Compiler passed: `node scripts/compile-local-chapter.mjs '2 Kings/Chapter 5 - Working Draft.md'` → 27 verses, 126 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '2 Kings/Chapter 5 - Working Draft.md'` → zero parallel patterns, zero repeated-core-gloss verses, zero overused-core-phrase verses, zero verses without a voice cue, zero sparkle-heavy verses. This is a structural minimum, not editorial approval.
- Chapter switch groups: Nigerian Pidgin 27, Yoruba 27, German 27, Hebrew 27, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: the captive girl's agency, Naaman's seven Jordan washings and confession, Elisha's refusal of payment, Naaman's Rimmon question, Gehazi's deceit, and the judgment on him and his descendants.
- Read undecorated verse templates against the saved source for order and narrative facts; retained the servants' respectful address, two mule loads of earth, and the full sequence of Gehazi's deceit. Independent Gen Z voice, language/gloss, and theological meaning review remain **pending**.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
