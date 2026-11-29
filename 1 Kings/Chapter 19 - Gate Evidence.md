# 1 Kings 19 — local draft evidence

Status: **draft; do not merge or deploy**. Final editorial and language review, reader integration, hover interaction, and visual rendering are pending.

- Source: `bible.zip` → `bible/1 Kings/Chapter 19.txt` (also saved here as `Chapter 19.txt`); 21 numbered verses.
- Draft: `Chapter 19 - Working Draft.md` generated from `Chapter 19 - Verse Data.mjs` by `scripts/draft-local-first-kings.mjs`; 21 verses in source order.
- Compiler passed: `node scripts/compile-local-chapter.mjs '1 Kings/Chapter 19 - Working Draft.md'` → 21 verses, 102 contextual hover glosses, palette emoji after each word, and four or more switched words from each core language in every verse.
- Voice heuristic passed: `node scripts/audit-local-voice.mjs --strict --details '1 Kings/Chapter 19 - Working Draft.md'` → zero parallel patterns, zero verses without a voice cue, zero sparkle-heavy verses.
- Chapter switch groups: Nigerian Pidgin 21, Yoruba 21, German 21, Hebrew 21, French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1.
- Meaning focus for final review: Jezebel's threat, Elijah's despair and provision, the quiet voice after wind/earthquake/fire, the Hazael/Jehu/Elisha commissions, the preserved seven thousand, and Elisha's departure.
- Reader navigation, live hover, and visual rendering: **pending**. This chapter has not passed the release gate.
