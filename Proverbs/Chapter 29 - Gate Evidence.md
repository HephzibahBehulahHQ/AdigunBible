# Proverbs 29 — local draft evidence

Status: **in review; not eligible for merge or deployment**.

The saved `bible.zip` source was extracted to `Chapter 29.txt` (27 ordered verses). The original AdigunBible prose retains warnings against stubbornness, corruption, flattery, angry speech, pride, and fear of people; contrasts between just and wicked rule; concern for poor people; family and household instruction; and trust in the LORD. Manual comparison with the source corrected verse 15 to retain the rod and verse 21 to retain the son comparison. Verses 10, 15, 18–21, and 24 still need independent contextual review, including historical household wording. Main prose and switch placement require independent editorial review beyond the automated cue audit.

Local checks passed: the existing compiler found 27 verses, word-level palette emojis, and 137 contextual glosses; the strict voice audit found zero plain-cue, parallel-layout, or sparkle-heavy verses; `node scripts/verify-local-wisdom.mjs Proverbs 29` confirmed sequential source/draft verses, 4+ Nigerian Pidgin/Yoruba/German/Hebrew words per verse, at least 6 phrases each in French/Igbo/Hausa/Jamaican Patois across the chapter, Spanish and Swahili, and all 137 gloss phrases matching reader tokens.

Local retrofit: all 27 verses now use shorter core switches in the proverbial contrasts and warnings rather than four appended full translations. The tightened strict audit reports `repeated-core-gloss=0` and `overused-core-phrase=0`; compiler and hover verifier pass for 27 verses and 137 phrases. Context, literary voice, and phrase-level language accuracy still require independent review.

Reader registration, visual hover/rendering, independent language review, and final editorial sign-off are **pending**. No tracked reader file, merge, or deployment was changed in this draft.
