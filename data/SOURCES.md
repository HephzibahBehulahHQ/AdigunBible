# Standalone version sources

The files in `raw/` are local inputs for `merge_bible_versions.py`. They are not served directly by the reader.

The separate `ai-edition/` files are the original Adigun Edition verse wording from [Adigun-AiBible](https://github.com/HephzibahBehulahHQ/Adigun-AiBible/tree/main/data/editions/adigun-edition), based on the public-domain World English Bible. They retain their separate edition identity and are served only for chapters with matching verse-number sets. This source has 31,103 verse records; this reader has 31,102. Romans 14 and 16 differ in verse numbering and fall back to the AdigunBible mix. Four other aligned verses have empty source wording and also fall back. Exact coverage is 31,048 reader verses. The source's existing `NOTICE.txt` still says Genesis 1–21 despite its full-bible manifest; this reader uses the full manifest and preserves the edition attribution.

Eight more named editions from the Adigun-AiBible edition store are in `extra-editions/`, with a complete source `NOTICE.txt` next to each set of 66 book files. These are not treated as generic language translations: Elberfelder 1905, Textbibel 1906, and Luther 1912 remain three separate German choices. The eight imported editions are Elberfelder 1905 (`deu-elberfelder1905`), Textbibel 1906 (`deu-textbibel1906`), Louis Segond 1910 (`fra-lsg1910`), Reina Valera 1909 (`spa-rv1909`), Open Hausa Contemporary Bible (`hausa2020`), Open Igbo Contemporary Bible (`igbo2020`), Arabic Van Dyck (`arb-vandyck`), and American Standard Version 1901 (`eng-asv`). The Hausa and Igbo texts are CC BY-SA 4.0 with Biblica attribution and trademark conditions; the other six are provider-declared public domain. The reader serves an edition only when every numbered verse in that chapter aligns with the base reader chapter. See each edition's notice for full rights and source details.

| Version | Source | Rights | Scope |
| --- | --- | --- | --- |
| Yoruba | [Biblica Open Yoruba Contemporary Bible eBible VPL](https://ebible.org/Scriptures/yor_vpl.zip) | Copyright © 2009, 2017 Biblica, Inc.; [CC BY-SA 4.0 terms](https://ebible.org/yor/copyright.htm). Text is kept unchanged; the merger changes only data structure and skips chapters whose verse numbering differs. Yoruba text and any adaptations must retain the required attribution and share-alike license. | Old and New Testaments |
| German | [Luther 1912 eBible VPL](https://ebible.org/Scriptures/deu1912_vpl.zip) | Public domain, per [eBible details](https://ebible.org/bible/details.php?id=deu1912) | Old and New Testaments |
| Hebrew Old Testament | [Westminster Leningrad Codex eBible VPL](https://ebible.org/Scriptures/hboWLC_vpl.zip) | Public-domain Scripture text, per [eBible details](https://ebible.org/bible/details.php?id=hboWLC). Morphology is not imported. | Old Testament |
| Hebrew New Testament | [Salkinson eBible VPL](https://ebible.org/Scriptures/hebsg_vpl.zip) | Public domain, per [eBible details](https://ebible.org/bible/details.php?id=hebsg) | New Testament |

The existing AdigunBible mixed wording comes from the reader source files through `scripts/export-reader-corpus.mjs`. The merger matches book, chapter, and verse IDs and skips an entire chapter if its verse-number set differs. `version-coverage.json` records every skipped chapter. Identical counts alone do not prove textual or theological alignment; independent review remains necessary.

The exporter also writes `data/base/adigunbible_glosses.json` from the reader's contextual glosses. `scripts/derive-genz-from-mix.py` replaces glossed phrases in the project's own mixed wording to prepare separate pending Gen Z candidates. Its output is never imported automatically; unmatched glosses and remaining foreign script are flagged per verse, and meaning, voice, and emoji still require editorial checks.

`scripts/check-pidgin-voice.py` trains a small warning classifier from the same reader glosses where `language` is `pcm`, pairing each original Pidgin phrase with its contextual English meaning. No external Pidgin Bible text or model weights are used for that check. Its held-out phrase metrics are a triage measure only; the report never approves or imports a verse.

`scripts/check-genz-voice.py` uses the repository's separately named Adigun-AiBible edition as a style comparison against the local formal Scripture source. Its held-out books and reports contain scores and hashes only; no wording from that separate edition is copied into original AdigunBible Gen Z drafts. Style scores are review warnings, never editorial approval or evidence of faithful meaning.

No complete Nigerian Pidgin or standalone Gen Z corpus is included. Owner-directed provisional drafts cover Genesis 1–50, Exodus 1–40, and Leviticus 1–18 (3,282 verses per mode); all other schema fields remain `null`, so the reader uses the mixed verse fallback. The provisional texts retain pending editorial review and are not an approved complete edition. Do not copy a source solely because a repository's *software* license is open; Scripture-text rights must be verified separately.

## Local draft models

Pending Pidgin drafts may be generated with [NaijaPidgin-Qwen3-4B](https://huggingface.co/ahmadabdulnasir/NaijaPidgin-Qwen3-4B) (Apache 2.0), trained on the [NaijaPidgin general-domain dataset](https://huggingface.co/datasets/ahmadabdulnasir/naijaPidgin) (CC BY 4.0; credit Ahmad Abdulnasir Shuaib). Pending English Gen Z drafts may use [Qwen3-8B-GGUF](https://huggingface.co/Qwen/Qwen3-8B-GGUF) (Apache 2.0). Both run with [llama.cpp](https://github.com/ggml-org/llama.cpp) locally. These models are drafting tools, not Scripture text sources. Their output needs independent meaning, voice, and emoji review before import; model or dataset licenses do not establish that a generated verse is accurate.

[Qwen3-14B-GGUF](https://huggingface.co/Qwen/Qwen3-14B-GGUF) (Apache 2.0) is used only for optional local meaning triage. Its automated report is a review aid, never editorial approval.

## Yoruba attribution

Biblica® ní oore ọ̀fẹ́ láti lo Bíbélì Mímọ́ ní Èdè Yorùbá Òde-Òní™<br>
Ẹ̀tọ́ àdàkọ © 2009, 2017 Biblica, Inc.<br>
Biblica® Open Yoruba Contemporary Bible™<br>
Copyright © 2009, 2017 by Biblica, Inc.

The original work by Biblica, Inc. is available for free at [biblica.com](https://www.biblica.com/) and [open.bible](https://www.open.bible/). The Yoruba text is licensed under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/). The merger stores the original verse wording in JSON and omits chapters with mismatched verse numbers; these structural changes are by AdigunBible and do not imply Biblica's endorsement. The `yoruba` fields and any adaptations are distributed under CC BY-SA 4.0. “Biblica” is a registered trademark; use of the mark requires permission from Biblica, Inc.
