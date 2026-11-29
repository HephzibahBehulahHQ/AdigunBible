# 1 Kings 20 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 20.txt` (also saved here as `Chapter 20.txt`); 43 numbered verses.
- Draft: `Chapter 20 - Working Draft.md` generated from `Chapter 20 - Verse Data.mjs` and `Chapter 20 - Woven Revision.mjs` by `scripts/draft-local-first-kings.mjs`; 43 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 20 - Working Draft.md'` → 43 verses, 190 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 20 - Working Draft.md'` → zero parallel patterns, zero identical four-core gloss sets, zero overused core phrases, zero verses without a prose voice cue, zero sparkle-heavy verses.
- Structural revision: rewrote all 43 verse templates to carry distinct facts through the four core switches, placing the chapter-level languages inside the relevant scenes. Read undecorated verses against the saved source for Ben-hadad's demands, two campaigns and counts, the prophet's sign, and the judgment. Independent editorial and language review remain pending; automated checks are not release approval.
- Source syntax: `node --check` passed on both verse-data and woven revision modules.
- Chapter switch groups: Nigerian Pidgin 43, Yoruba 43, German 43, Hebrew 43, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Ben-hadad's escalating demands, the 232 and 7,000 fighters, the LORD's promises and the Syrians' hill/valley claim, the 100,000 and 27,000 deaths, Ahab's covenant with Ben-hadad, and the prophet's judgment sign.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
