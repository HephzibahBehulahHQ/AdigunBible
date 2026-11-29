# 1 Kings 16 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 16.txt` (also saved here as `Chapter 16.txt`); 34 numbered verses.
- Draft: `Chapter 16 - Working Draft.md` generated from `Chapter 16 - Verse Data.mjs` and `Chapter 16 - Woven Revision.mjs` by `scripts/draft-local-first-kings.mjs`; 34 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 16 - Working Draft.md'` → 34 verses, 154 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 16 - Working Draft.md'` → zero parallel patterns, zero identical four-core gloss sets, zero verses without a prose voice cue, zero sparkle-heavy verses.
- Structural revision: rewrote all 34 verse templates to weave the four required switches into the sentence and added the chapter-level languages inside relevant verses. Read the undecorated templates against the saved source for Baasha's judgment, the Tirzah coups, Omri's accession, Ahab's worship, and Hiel's losses. Independent editorial and language review remain pending; the automated audit is not release approval.
- Source syntax: `node --check` passed on both the verse-data module and woven revision module.
- Chapter switch groups: Nigerian Pidgin 34, Yoruba 34, German 34, Hebrew 34, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Baasha's judgment, Elah and Zimri's killings, Omri's contested rise and Samaria purchase, Ahab's Baal worship, and Hiel's losses in Jericho. The [NET Bible](https://ebible.org/engnet/1KI16.htm) and [World English Bible](https://www.ebible.org/eng-web/1KI16.htm) support the contextual reading that Hiel's sons died at the foundation and gate (v34).
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
