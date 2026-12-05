# Standalone version sources

The files in `raw/` are local inputs for `merge_bible_versions.py`. They are not served directly by the reader.

| Version | Source | Rights | Scope |
| --- | --- | --- | --- |
| Yoruba | [Biblica Open Yoruba Contemporary Bible eBible VPL](https://ebible.org/Scriptures/yor_vpl.zip) | Copyright © 2009, 2017 Biblica, Inc.; [CC BY-SA 4.0 terms](https://ebible.org/yor/copyright.htm). Text is kept unchanged; the merger changes only data structure and skips chapters whose verse numbering differs. Yoruba text and any adaptations must retain the required attribution and share-alike license. | Old and New Testaments |
| German | [Luther 1912 eBible VPL](https://ebible.org/Scriptures/deu1912_vpl.zip) | Public domain, per [eBible details](https://ebible.org/bible/details.php?id=deu1912) | Old and New Testaments |
| Hebrew Old Testament | [Westminster Leningrad Codex eBible VPL](https://ebible.org/Scriptures/hboWLC_vpl.zip) | Public-domain Scripture text, per [eBible details](https://ebible.org/bible/details.php?id=hboWLC). Morphology is not imported. | Old Testament |
| Hebrew New Testament | [Salkinson eBible VPL](https://ebible.org/Scriptures/hebsg_vpl.zip) | Public domain, per [eBible details](https://ebible.org/bible/details.php?id=hebsg) | New Testament |

The existing AdigunBible mixed wording comes from the reader source files through `scripts/export-reader-corpus.mjs`. The merger matches book, chapter, and verse IDs and skips an entire chapter if its verse-number set differs. `version-coverage.json` records every skipped chapter. Identical counts alone do not prove textual or theological alignment; independent review remains necessary.

No complete Nigerian Pidgin or standalone Gen Z corpus is included. Their schema fields are `null`, so the reader uses the mixed verse fallback. Do not copy a source solely because a repository's *software* license is open; Scripture-text rights must be verified separately.

## Yoruba attribution

Biblica® ní oore ọ̀fẹ́ láti lo Bíbélì Mímọ́ ní Èdè Yorùbá Òde-Òní™<br>
Ẹ̀tọ́ àdàkọ © 2009, 2017 Biblica, Inc.<br>
Biblica® Open Yoruba Contemporary Bible™<br>
Copyright © 2009, 2017 by Biblica, Inc.

The original work by Biblica, Inc. is available for free at [biblica.com](https://www.biblica.com/) and [open.bible](https://www.open.bible/). The Yoruba text is licensed under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/). The merger stores the original verse wording in JSON and omits chapters with mismatched verse numbers; these structural changes are by AdigunBible and do not imply Biblica's endorsement. The `yoruba` fields and any adaptations are distributed under CC BY-SA 4.0. “Biblica” is a registered trademark; use of the mark requires permission from Biblica, Inc.
