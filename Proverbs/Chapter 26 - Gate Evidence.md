# Proverbs 26 — local draft evidence

Status: **in review; not eligible for merge or deployment**.

The saved `bible.zip` source was extracted to `Chapter 26.txt` (28 ordered verses). The original AdigunBible prose retains the fool and sluggard images, the paired counsel in verses 4–5, the danger of a poor messenger, warnings against meddling, deceit excused as joking, gossip that fuels quarrels, hidden hatred, and harm returning to its maker. Verses 3, 7, 10, 15, 18–19, and 22–26 need independent source, cultural, or language review; verse 10 in the saved English source is especially disputed, and the gloss/transliteration is provisional. Main prose and switch placement need review beyond the automated cue audit.

Local checks passed: the existing compiler found 28 verses, word-level palette emojis, and 138 contextual glosses; `node scripts/verify-local-wisdom.mjs Proverbs 26` confirmed sequential source/draft verses, 4+ Nigerian Pidgin/Yoruba/German/Hebrew words per verse, 6 phrases each in French/Igbo/Hausa/Jamaican Patois across the chapter, Spanish and Swahili, and all 138 gloss phrases matching reader tokens.

Local retrofit: all 28 verses now use shorter core switches within the comparison or warning instead of four appended full translations. The tightened strict audit reports `repeated-core-gloss=0` and `overused-core-phrase=0`; compiler and hover verifier pass for 28 verses and 138 phrases. Verse 10 wording and the disability, discipline, and household images still require independent source, editorial, and language review.

Provisional whole-verse voice pass: all 28 verses were read without emojis after replacing the old canned commentary and stock cue endings. Verse 18's mistaken Agur attribution was removed; verse 19's Pidgin gloss was corrected. The fixed-cue audit flags all 28 as `main-prose-without-voice-cue` because its trigger list misses conversational rewrites without stock slang tags; no parallel-layout or sparkle-heavy flags remain. Verse 22 retains the saved KJV “wounds” versus alternate Hebrew “morsels” ambiguity for independent source review. This manual pass is not final editorial, native-language, or rendering approval.

Reader registration, visual hover/rendering, independent language review, and final editorial sign-off are **pending**. No tracked reader file, merge, or deployment was changed in this draft.
