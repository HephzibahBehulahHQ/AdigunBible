# Proverbs 30 — local draft evidence

Status: **in review; not eligible for merge or deployment**.

The saved `bible.zip` source was extracted to `Chapter 30.txt` (33 ordered verses). The original AdigunBible prose retains Agur’s identity and humble questions, God’s pure word, prayer for truth and enough food, warnings about accusations, arrogance, and preying on the poor, the numbered lists of insatiable things and astonishing paths, the contrast between small animals and their wisdom, stately movement, and the link between provoked anger and strife. Verses 1, 4, 16–17, 19–23, 26, 28, and 31 have textual or culturally sensitive wording needing independent source and language review; the English source’s “conies,” “spider,” and “greyhound” have interpretive uncertainty.

Local checks passed: the existing compiler found 33 verses, word-level palette emojis, and 166 contextual glosses; the strict voice audit found zero plain-cue, parallel-layout, or sparkle-heavy verses; `node scripts/verify-local-wisdom.mjs Proverbs 30` confirmed sequential source/draft verses, 4+ Nigerian Pidgin/Yoruba/German/Hebrew words per verse, 8 phrases each in French/Igbo/Hausa/Jamaican Patois across the chapter, Spanish and Swahili, and all 166 gloss phrases matching reader tokens. A Hausa punctuation mismatch in verse 15 was corrected before final verification.

Local retrofit: all 33 verses now use shorter core switches within Agur’s prayers, warnings, and numbered images rather than four appended full translations. The tightened strict audit reports `repeated-core-gloss=0` and `overused-core-phrase=0`; compiler and hover verifier pass for all 33 verses and 166 phrases. This does not settle disputed animal identifications, culturally sensitive lines, translation precision, or literary quality.

Reader registration, visual hover/rendering, independent language review, and final editorial sign-off are **pending**. No tracked reader file, merge, or deployment was changed in this draft.
