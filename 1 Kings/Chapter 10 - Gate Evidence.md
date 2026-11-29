# 1 Kings 10 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 10.txt` (also saved here as `Chapter 10.txt`); 29 numbered verses.
- Draft: `Chapter 10 - Working Draft.md` generated from `Chapter 10 - Verse Data.mjs` by `scripts/draft-local-first-kings.mjs`; 29 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 10 - Working Draft.md'` → 29 verses, 134 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 10 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses.
- Structural revision: rewrote all 29 verse templates so the four required language switches serve roles within the narrative or dialogue rather than a four-phrase append block. Read undecorated templates against the saved source for order, persons, objects, and numbers; independent editorial and language verification remain pending.
- Verse-data syntax: `node --check '1 Kings/Chapter 10 - Verse Data.mjs'` passed after revision.
- Chapter switch groups: Nigerian Pidgin 29, Yoruba 29, German 29, Hebrew 29, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Sheba's questions and gifts, exact gold and shield counts, throne and lion layout, Tarshish cargo, chariot/horse trade, and the source's linen-yarn wording.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
