# 1 Kings 21 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 21.txt` (also saved here as `Chapter 21.txt`); 29 numbered verses.
- Draft: `Chapter 21 - Working Draft.md` generated from `Chapter 21 - Verse Data.mjs` and `Chapter 21 - Woven Revision.mjs` by `scripts/draft-local-first-kings.mjs`; 29 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 21 - Working Draft.md'` → 29 verses, 134 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 21 - Working Draft.md'` → zero parallel patterns, zero identical four-core gloss sets, zero overused core phrases, zero verses without a prose voice cue, zero sparkle-heavy verses.
- Structural revision: rewrote all 29 verse templates to carry distinct facts through the four core switches and weave chapter languages into their scenes. Read the undecorated text against the saved source for Naboth's refusal, the forged proceedings, the killing, Elijah's judgment, and the delayed sentence. Independent editorial and language review remain pending; automated checks are not release approval.
- Source syntax: `node --check` passed on both verse-data and woven revision modules.
- Chapter switch groups: Nigerian Pidgin 29, Yoruba 29, German 29, Hebrew 29, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Naboth's inherited vineyard and refusal, Jezebel's sealed letters and false witnesses, Naboth's death, Ahab's possession, Elijah's judgment, and the deferral after Ahab's humbling.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
