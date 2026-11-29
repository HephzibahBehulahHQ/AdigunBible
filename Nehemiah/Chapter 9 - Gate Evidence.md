# Nehemiah 9 — local draft evidence

Status: **provisional local draft; not editorially complete or release ready**.

- Source: saved `bible.zip/bible/Nehemiah/Chapter 9.txt`; local `Chapter 9.txt` is byte-for-byte identical (8,180 bytes).
- Verse order and completeness: 38 of 38 source verses, sequential; passed.
- Syntax and compilation: `node Nehemiah/draft-chapter-9.mjs` and `node scripts/compile-local-chapter.mjs "Nehemiah/Chapter 9 - Working Draft.md"` passed; 38 decorated verses and 170 hover-gloss entries produced.
- Local source/meaning sweep: every verse was read without emojis beside its saved source in order. The prayer keeps the creation → Abraham/covenant → Egypt/sea → wilderness/Sinai → land → rebellion/mercy → present distress → written pledge sequence. Names in 9:4, 5, and 8, and all source/draft/compiled verse positions pass `node Nehemiah/verify-chapter-9.mjs`; all 170 hover phrases occur in the rendered verses. This is a local check, not an independent theological review.
- Switch structure: Nigerian Pidgin, Yoruba, German, and Hebrew provide at least four words in every verse, as enforced by the compiler. Chapter extras: French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1. Native-language and gloss accuracy remain unverified independently.
- Structural voice audit: `node scripts/audit-local-voice.mjs --strict "Nehemiah/Chapter 9 - Working Draft.md"` passed with zero parallel-layout, repeated-core-gloss, overused-core-phrase, or sparkle-heavy flags. All 38 verses lack one of its fixed slang cues because the prayer was kept solemn; a full independent emoji-stripped verse-voice review is still needed.
- Specific editorial item: 9:22 clarifies Sihon as Heshbon's king and Og as Bashan's king. Confirm the saved source's wording and these identifications in independent meaning review.
- Independent Scripture-meaning/speaker review, native-language and contextual hover-gloss review, reader navigation, mouse-hover and visual rendering: **pending**. Do not mark this chapter complete or merge it as a final chapter release.

Parent spot review restored the distinct "they and our ancestors" wording at 9:16 and replaced "furnished houses" with houses stocked with goods at 9:25. The chapter was regenerated, recompiled, and passed its local verifier afterward.
