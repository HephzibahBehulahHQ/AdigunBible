# Nehemiah 8 — local draft evidence

Status: **provisional local draft; not editorially complete or release ready**.

- Source: saved `bible.zip/bible/Nehemiah/Chapter 8.txt`; local `Chapter 8.txt` is byte-for-byte identical (4,031 bytes).
- Verse order and completeness: 18 of 18 source verses, sequential; passed.
- Syntax and compilation: `node Nehemiah/draft-chapter-8.mjs` and `node scripts/compile-local-chapter.mjs "Nehemiah/Chapter 8 - Working Draft.md"` passed; 18 decorated verses and 90 hover-gloss entries produced.
- Local source checks: `node Nehemiah/verify-chapter-8.mjs` passed. It checked ordered source/draft/compiled verses, all names in the platform and teaching lists (8:4, 7), and all 90 gloss phrases. A local emoji-stripped reading checked the solemn response (8:5–12), the seventh-month booth instruction (8:14–15), all named booth locations (8:16), the returnees and joy (8:17), and the seven-day feast with eighth-day assembly (8:18).
- Switch structure: Nigerian Pidgin, Yoruba, German, and Hebrew provide at least four words in every verse, as enforced by the compiler. Chapter extras: French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1. Native-language and contextual gloss accuracy still need independent review.
- Structural voice audit: `node scripts/audit-local-voice.mjs --strict "Nehemiah/Chapter 8 - Working Draft.md"` passed with zero parallel-layout, repeated-core-gloss, overused-core-phrase, or sparkle-heavy flags. It found 15 verses without one of its fixed English slang cues; reverent narrative and speech still need a full independent emoji-stripped voice review.
- Specific editorial review item: 8:17 renders “had not ... done so” as “had not kept it this way” to avoid implying that Israel never observed the feast between Jeshua son of Nun and this event. Confirm the historical nuance against a reliable source before final approval.
- Independent Scripture-meaning and speaker review, native-language and hover-gloss review, reader navigation, mouse-hover and visual rendering: **pending**. Do not mark this chapter complete or merge it as a final chapter release.
