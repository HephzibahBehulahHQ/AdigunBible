# Esther 10 — local draft evidence

Status: **provisional; not editorially complete or release ready**.

- Source: saved `bible.zip/bible/Esther/Chapter 10.txt`, extracted locally.
- Completeness and syntax: 3 of 3 ordered verses; `node Esther/verify-local.mjs 10` passed source/draft/compiled/gloss agreement and 30 hover phrases. The compiler passed palette emoji and four-word Nigerian Pidgin/Yoruba/German/Hebrew quotas in every verse.
- Chapter languages: French 4, Igbo 4, Hausa 4, Jamaican Patois 4, Spanish 1, Swahili 1 switches. The four core extras each require more than one switch in some verses because the chapter has only three verses.
- Local meaning sweep: Ahasuerus's tribute on land and sea islands, royal/Mordecai chronicles in Media and Persia, Mordecai's second rank, welcome among Jews, care for his people, and speech of peace to their descendants remain in order.
- Structural voice audit: `node scripts/audit-local-voice.mjs --strict "Esther/Chapter 10 - Working Draft.md"` passed hard checks; all 3 verses lack a fixed slang cue. Independent full-verse emoji-stripped voice, native-language/hover, Scripture-meaning, and reader-rendering review are **pending**.
- Specific editorial check: verify whether 10:3's “seed” is best rendered as the descendants of Mordecai's people, and whether “welcomed by many of his kin” fully conveys the source's acceptance claim.
- 2026-11-29 voice revision: shortened the chapter's switched units and wove them into the tax, chronicle, and welfare/peace clauses. Regenerated and recompiled all three verses; `node Esther/verify-local.mjs 10` still passes (3 verses, 30 glosses). The dense switch sequences and native phrasing still need an independent editorial read; this remains provisional.
