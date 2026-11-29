# 2 Chronicles 4 — local provisional draft evidence

Status: **local draft; not a final chapter release**. Independent voice, native-language, meaning, reader navigation, hover interaction, and visual rendering review remain pending.

- Source: `bible.zip` → `bible/2 Chronicles/Chapter 4.txt`, saved locally as `Chapter 4.txt`; 22 numbered verses.
- Draft: `Chapter 4 - Verse Data.mjs` produced the 22-verse `Working Draft.md` in source order. All verses were read without emojis against the saved source. The altar and Sea dimensions, decorative and supporting oxen, ten washbasins and their distinct use, lamps and tables, courts, Huram's bronze work, casting place, and golden sanctuary vessels remain in sequence.
- Source syntax and compiler: `node --check '2 Chronicles/Chapter 4 - Verse Data.mjs'`; `node scripts/draft-local-historical-chapter.mjs '2 Chronicles' 4`; `node scripts/compile-local-chapter.mjs '2 Chronicles/Chapter 4 - Working Draft.md'`. Compilation yielded 22 ordered verses and 111 contextual hover glosses with a palette emoji after every word and at least four switched words from each core language in each verse.
- Strict voice heuristic: `node scripts/audit-local-voice.mjs --strict --details '2 Chronicles/Chapter 4 - Working Draft.md'` passed with zero parallel patterns, repeated core glosses, overused core phrases, verses lacking a voice cue, or sparkle-heavy verses. This is a structural signal, not independent editorial approval.
- Local reader-data check: `node scripts/verify-local-reader-candidate.mjs '2 Chronicles' 4` passed all 111 phrase-to-token matches and verse counts. Switch groups: Nigerian Pidgin 22, Yoruba 22, German 22, Hebrew 22, French 6, Igbo 5, Hausa 5, Jamaican Patois 5, Spanish 1, Swahili 1. No HTML candidate was supplied; navigation and actual hover rendering remain pending.
- Verse 13's German switch was corrected to say **two rows on each wreath**, preserving the source's count. Verse 16 retains Huram without resolving the KJV's `Huram his father` identity; independent comparison with 2 Chronicles 2:13 remains pending.
- No branch switch, staging, push, merge, or deployment was performed.
