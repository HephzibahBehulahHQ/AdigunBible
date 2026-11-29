# Ecclesiastes 9 — local draft evidence

Status: **in review; not eligible for merge or deployment**.

The saved `bible.zip` source was extracted to `Chapter 9.txt` (18 ordered verses). The original AdigunBible prose retains God's hand over the righteous and wise, the shared fate of all, hope among the living, the Teacher's statements about the dead under the sun, joyful meals and marriage, wholehearted work, time and chance, sudden disaster, the poor wise man who saved a besieged city yet was forgotten, and wisdom's strength even when ignored.

Local checks passed: the existing compiler found 18 verses, word-level palette emojis, and 90 contextual glosses; the strict voice audit found zero plain-cue, parallel-layout, or sparkle-heavy verses; `node scripts/verify-local-wisdom.mjs Ecclesiastes 9` confirmed sequential source/draft verses, 4+ Nigerian Pidgin/Yoruba/German/Hebrew words per verse, 4 phrases each in French/Igbo/Hausa/Jamaican Patois across the chapter, Spanish and Swahili, and all 90 gloss phrases matching reader tokens.

Retrofit: each verse now spreads shorter Pidgin, Yoruba, and German clauses through its counsel or imagery alongside the Hebrew text. This remains a local editorial draft; source fidelity, literary voice, and language/gloss precision need independent review beyond the mechanical checks.

Second pass: verses 1, 4, and 15 now give the four core switches distinct source details instead of repeating one gloss. The tightened strict audit reported `repeated-core-gloss=0`; the compiler and hover verifier still pass for all 18 verses and 90 phrases. This heuristic does not replace independent semantic or language review.

Reader registration, visual hover/rendering, independent language review, and final editorial sign-off are **pending**. No tracked reader file, merge, or deployment was changed in this draft.
