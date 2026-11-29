# 1 Kings 15 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 15.txt` (also saved here as `Chapter 15.txt`); 34 numbered verses.
- Draft: `Chapter 15 - Working Draft.md` generated from `Chapter 15 - Verse Data.mjs` by `scripts/draft-local-first-kings.mjs`; 34 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 15 - Working Draft.md'` → 34 verses, 154 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 15 - Working Draft.md'` → zero parallel patterns, zero identical four-core gloss sets, zero verses without a prose voice cue, zero sparkle-heavy verses.
- Structural revision: manually rewrote 34 verse templates to place required core switches in distinct sentence roles rather than a trailing translated block. Read the undecorated templates against the saved source for accession dates, family ties, Asa's reforms, the treaty, and Baasha's coup. Independent editorial and language review remain pending; automated checks are not release approval.
- Verse-data syntax: `node --check '1 Kings/Chapter 15 - Verse Data.mjs'` passed after revision.
- Chapter switch groups: Nigerian Pidgin 34, Yoruba 34, German 34, Hebrew 34, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Abijam's short reign, Asa's reforms and remaining high places, the Ben-Hadad treaty and raids, Nadab's coup and Baasha's destruction of Jeroboam's house, and the repeated war statements. The archaic term in verse 12 follows the contextual “male shrine prostitutes” reading checked for 1 Kings 14:24 in the [Masoretic English Tanakh](https://ebible.org/engmet/1KI14.htm) and [NET Bible](https://ebible.org/engnet/1KI14.htm).
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
