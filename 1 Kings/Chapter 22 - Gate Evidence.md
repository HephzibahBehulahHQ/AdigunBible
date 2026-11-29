# 1 Kings 22 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 22.txt` (also saved here as `Chapter 22.txt`); 53 numbered verses.
- Draft: `Chapter 22 - Working Draft.md` generated from `Chapter 22 - Verse Data.mjs` and `Chapter 22 - Woven Revision.mjs` by `scripts/draft-local-first-kings.mjs`; 53 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 22 - Working Draft.md'` → 53 verses, 230 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 22 - Working Draft.md'` → zero parallel patterns, zero identical four-core gloss sets, zero overused core phrases, zero verses without a prose voice cue, zero sparkle-heavy verses.
- Structural revision: rewrote all 53 verse templates so the core switches carry details inside each scene, with chapter languages woven where relevant. Read the undecorated text against the saved source for Micaiah's vision, the battle and death, the royal chronicle, Jehoshaphat's reign, and Ahaziah's succession. Independent editorial and language review remain pending; automated checks are not release approval.
- Source syntax: `node --check` passed on both verse-data and woven revision modules.
- Chapter switch groups: Nigerian Pidgin 53, Yoruba 53, German 53, Hebrew 53, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Micaiah's vision and the lying spirit, the two kings' roles and disguises, Ahab's death and the dogs, Jehoshaphat's mixed reform record, and Ahaziah's succession.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
