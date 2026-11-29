# Proverbs 31 — local draft evidence

Status: **in review; not eligible for merge or deployment**.

The saved `bible.zip` source was extracted to `Chapter 31.txt` (31 ordered verses). The original AdigunBible prose retains Lemuel’s mother’s counsel on a ruler’s appetites, clear judgment, and advocacy for the voiceless; her contrasting words about drink for the perishing and distressed; and the poem’s depiction of a strong woman’s trustworthiness, work, enterprise, generosity, foresight, wisdom, kindness, and public praise. Verses 3 and 6–7 need contextual and pastoral review; verses 10–31 need independent literary and gender-language review. Hebrew transliterations and all translated switches need independent language review.

Local checks passed: the existing compiler found 31 verses, word-level palette emojis, and 150 contextual glosses; the strict voice audit found zero plain-cue, parallel-layout, or sparkle-heavy verses; `node scripts/verify-local-wisdom.mjs Proverbs 31` confirmed sequential source/draft verses, 4+ Nigerian Pidgin/Yoruba/German/Hebrew words per verse, 6 phrases each in French/Igbo/Hausa/Jamaican Patois across the chapter, Spanish and Swahili, and all 150 gloss phrases matching reader tokens.

Local retrofit: all 31 verses now place four shorter core switches inside the counsel or poem, with phrase-specific hover meanings, instead of appending four full translations. The tightened strict audit also reports `repeated-core-gloss=0` and `overused-core-phrase=0`; compiler and hover verifier pass for the complete 31 verses and 150 phrases. These automated checks are a floor, not independent language, literary, gender-context, or source approval.

Reader registration, visual hover/rendering, independent language review, and final editorial sign-off are **pending**. No tracked reader file, merge, or deployment was changed in this draft.
