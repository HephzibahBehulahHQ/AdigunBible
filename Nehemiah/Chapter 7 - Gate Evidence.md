# Nehemiah 7 — local draft evidence

Status: **provisional local draft; not editorially complete or release ready**.

- Source: saved `bible.zip/bible/Nehemiah/Chapter 7.txt`; local `Chapter 7.txt` is byte-for-byte identical (8,255 bytes). No external source was substituted.
- Verse order and completeness: 73 of 73 source verses, sequential; passed.
- Syntax and compilation: `node Nehemiah/draft-chapter-7.mjs` and `node scripts/compile-local-chapter.mjs "Nehemiah/Chapter 7 - Working Draft.md"` passed; 73 decorated verses and 321 contextual hover-gloss entries produced.
- Local source checks: `node Nehemiah/verify-chapter-7.mjs` passed. It compared all 38 census lines' names and numbers, all 14 temple/servant family-name lines, compiled text, verse order, and all 321 hover phrases with the local source and outputs. Narrative verses 1–7 and 60–73 received a local meaning sweep; independent Scripture review remains pending.
- Census voice pass: verses 8–45 now put each source count into all four core-language switches, with the family, place, or service group named where natural. This removed generic register-only switches while retaining the source totals. The census prose remains formulaic and needs independent whole-verse voice review.
- Switch structure: Nigerian Pidgin, Yoruba, German, and Hebrew appear with at least four words in every verse, as enforced by the compiler. Chapter-wide switch counts: French 7, Igbo 6, Hausa 5, Jamaican Patois 5, Spanish 3, Swahili 3. Counts do not establish native-language accuracy.
- Structural voice audit: `node scripts/audit-local-voice.mjs --strict "Nehemiah/Chapter 7 - Working Draft.md"` reported zero parallel-layout, repeated-core-gloss, overused-core-phrase, or sparkle-heavy flags. It found 68 verses without one of its fixed English voice cues; the register is particularly repetitive and still needs a full emoji-stripped editorial voice review.
- Independent meaning/speaker review, native-language and contextual gloss review, reader navigation, mouse-hover and visual rendering: **pending**. Do not mark this chapter complete or merge it as a final chapter release.

Parent spot review corrected verse 63 so the priestly ancestor who adopted Barzillai's family name is not presented as already named Barzillai before marriage. The chapter was regenerated, recompiled, and passed its source/reader verifier afterward.

The census voice pass now carries each exact census count within all four core-language switches in verses 8–45. A further spot review corrected singular-place Hebrew wording (including the other Nebo in verse 33); regeneration and the source/reader verifier passed afterward.
