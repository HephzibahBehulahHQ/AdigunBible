# Ecclesiastes 4 — local draft evidence

Status: **in review; not eligible for merge or deployment**.

The saved `bible.zip` source was extracted to `Chapter 4.txt` (16 ordered verses). The original AdigunBible prose retains the oppressed people’s tears and lack of comfort, the Teacher’s anguished comparison of living and dead, envy of skilled work, folly and overwork, the lonely worker with no child or brother, the help and strength of companions, and the poor wise youth succeeding a foolish king before later acclaim fades. Verses 1–3 require independent review of the grave comparison and its context; verses 14–16 require review of the succession sequence.

Local checks passed: the existing compiler found 16 verses, word-level palette emojis, and 82 contextual glosses; the strict voice audit found zero plain-cue, parallel-layout, or sparkle-heavy verses; `node scripts/verify-local-wisdom.mjs Ecclesiastes 4` confirmed sequential source/draft verses, 4+ Nigerian Pidgin/Yoruba/German/Hebrew words per verse, 4 phrases each in French/Igbo/Hausa/Jamaican Patois across the chapter, Spanish and Swahili, and all 82 gloss phrases matching reader tokens.

Retrofit: shorter core phrases now interrupt and carry the verse's own reasoning rather than forming an appended multilingual paraphrase. The oppression and death comparison in verses 1–3 needs particularly careful source and tone review. Independent voice, language, and reader visual checks remain pending.

Second pass: revised verses 2–11, 15, and 16 so the core switches carry more distinct parts of each scene or comparison. The tightened strict audit reported `repeated-core-gloss=0`; compiler and hover verifier pass for 16 verses and 82 phrases. The oppression and death comparison still requires independent contextual review.

Reader registration, visual hover/rendering, independent language review, and final editorial sign-off are **pending**. No tracked reader file, merge, or deployment was changed in this draft.
