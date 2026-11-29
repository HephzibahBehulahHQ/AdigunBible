# 1 Kings 18 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 18.txt` (also saved here as `Chapter 18.txt`); 46 numbered verses.
- Draft: `Chapter 18 - Working Draft.md` generated from `Chapter 18 - Verse Data.mjs` and `Chapter 18 - Woven Revision.mjs` by `scripts/draft-local-first-kings.mjs`; 46 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 18 - Working Draft.md'` → 46 verses, 202 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 18 - Working Draft.md'` → zero parallel patterns, zero identical four-core gloss sets, zero overused core phrases, zero verses without a prose voice cue, zero sparkle-heavy verses.
- Structural revision: rewrote all 46 verse templates so the four core switches carry verse details inside the sentence, with chapter languages woven into their relevant scenes. Read undecorated verses against the saved source for Obadiah's risk, exact prophet counts, the altar test, Elijah's prayer, the Kishon execution, and the seven sea checks. Independent editorial and language review remain pending; automated checks are not release approval.
- Source syntax: `node --check` passed on both verse-data and woven revision modules.
- Chapter switch groups: Nigerian Pidgin 46, Yoruba 46, German 46, Hebrew 46, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Obadiah's risk and hidden prophets, Carmel's exact prophet counts and fire test, Baal prophets' self-injury, Elijah's prayer, fire and judgment at Kishon, and seven sea checks before the rain.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
