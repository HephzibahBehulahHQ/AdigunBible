# Nehemiah 10 — local draft evidence

Status: **provisional local draft; not editorially complete or release ready**.

- Source: saved `bible.zip/bible/Nehemiah/Chapter 10.txt`; `Chapter 10.txt` was extracted into the existing Nehemiah folder and byte-for-byte matches the saved ZIP entry (4,475 bytes).
- Verse order and completeness: 39 of 39 source verses, sequential; passed.
- Syntax and compilation: `node Nehemiah/draft-chapter-10.mjs` and `node scripts/compile-local-chapter.mjs "Nehemiah/Chapter 10 - Working Draft.md"` passed; 39 decorated verses and 174 hover-gloss entries produced.
- Local source checks: `node Nehemiah/verify-chapter-10.mjs` passed. It checked all 87 source name occurrences in the signatory lines (10:1–27), ordered source/draft/compiled verses, and all 174 hover phrases. A local emoji-stripped comparison checked each covenant obligation in 10:28–39, including the oath, marriage boundary, Sabbath/seventh year, third-shekel amount, offerings, first produce and firstborn, tithes, storehouse, and final house-of-God vow.
- Switch structure: Nigerian Pidgin, Yoruba, German, and Hebrew provide at least four words in every verse, as enforced by the compiler. Chapter extras: French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1. Native-language and gloss accuracy remain unverified independently.
- Structural voice audit: `node scripts/audit-local-voice.mjs --strict "Nehemiah/Chapter 10 - Working Draft.md"` passed with zero parallel-layout, repeated-core-gloss, overused-core-phrase, or sparkle-heavy flags. All 39 verses lack one of its fixed English slang cues; the signatory register and solemn vows need an independent emoji-stripped verse-voice review.
- Specific editorial item: 10:36 phrases the firstborn-son duty as obeying the Law rather than implying sons were offered like animals. Confirm exact firstborn/redemption handling and the priest destination in independent theological review.
- Independent Scripture-meaning/speaker review, native-language and contextual hover-gloss review, reader navigation, mouse-hover and visual rendering: **pending**. Do not mark this chapter complete or merge it as a final chapter release.
