# Proverbs 25 — local draft evidence

Status: **in review; not eligible for merge or deployment**.

The saved `bible.zip` source was extracted to `Chapter 25.txt` (28 ordered verses). The original AdigunBible prose retains the Hezekiah scribes’ heading; counsel about kings, timely speech, dispute, secrets, faithful messages, patience, moderation, neighbors, false testimony, grief, feeding an enemy, public conduct, and self-control. Verses 11, 20, 22–24, and 27 need independent source and language review, especially the images of golden “apples,” vinegar on nitre, coals on an enemy’s head, and a contentious household. Main prose and switch placement need editorial review beyond the automated cue audit.

Local checks passed: the existing compiler found 28 verses, word-level palette emojis, and 142 contextual glosses; `node scripts/verify-local-wisdom.mjs Proverbs 25` confirmed sequential source/draft verses, 4+ Nigerian Pidgin/Yoruba/German/Hebrew words per verse, 7 phrases each in French/Igbo/Hausa/Jamaican Patois across the chapter, Spanish and Swahili, and all 142 gloss phrases matching reader tokens. A Hausa token mismatch in verse 11 was corrected before final verification.

Local retrofit: all 28 verses now place shorter core switches inside each comparison or instruction instead of four appended full translations. The tightened strict audit reports `repeated-core-gloss=0` and `overused-core-phrase=0`; compiler and hover verifier pass for 28 verses and 142 phrases. Disputed images and word-level language accuracy remain pending independent review.

Provisional whole-verse voice pass: all 28 verses were read without emojis after the revised main-prose generator ran. The fixed-cue audit flags all 28 as `main-prose-without-voice-cue` because its trigger list does not recognize conversational rewrites without stock slang tags. No verse has a parallel-layout or sparkle-heavy flag. This manual pass does not constitute final editorial, native-language, or rendering approval. Source-sensitive images in verses 20, 21–23, and 27 remain for independent review.

Reader registration, visual hover/rendering, independent language review, and final editorial sign-off are **pending**. No tracked reader file, merge, or deployment was changed in this draft.
