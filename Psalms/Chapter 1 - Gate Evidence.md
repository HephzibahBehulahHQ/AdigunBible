# Psalm 1 — local draft evidence

Status: **draft; not approved for merge or deployment**. Reviewed against `Psalms/Chapter 1.txt` from the repository's `bible.zip`.

| Check | Result |
| --- | --- |
| Source completeness and order | Pass: six source verses, six drafted verses, 1–6 in order |
| Word-level palette emoji | Pass: `compile-local-chapter.mjs` checks every token |
| Core switched words | Pass: at least four Nigerian Pidgin, Yoruba, German, and Hebrew words in each verse |
| Wider language mix | Pass: four switches each in French, Igbo, Hausa, Jamaican Patois; Spanish and Swahili also used |
| Hover phrase matching | Pass: all 42 regenerated gloss phrases occur exactly in the compiled text; current reader matching is pending |
| Voice audit | Pass: zero parallel, repeated-core-gloss, missing voice cue, or excessive generic emoji flags |
| Contextual code-switch flow | Revised again in verses 2, 4–6: distinct grammatical pieces now carry the law/meditation, chaff/wind, judgment/assembly, and righteous/wicked path; final editorial review remains pending |
| Reader syntax and book entry | Previous candidate parsed; candidate must be regenerated after this retrofit |
| Visual reader rendering | Pending |
| Final language and theological editorial review | Pending |

This is an editorial draft, not a release-gate pass. The former `Psalms/.psa1-candidate.html` still holds the earlier verse text; its successful syntax parse does not verify the current text in a rendered reader.

Meaning notes checked while drafting:

1. The blessed person's conduct rejects wicked counsel, sinners' path, and mockers' seat.
2. Delight and continuing day-and-night meditation center on the LORD's teaching.
3. The watered tree bears timely fruit, keeps its leaf, and depicts prospering work.
4. The wicked contrast with the rooted tree as chaff driven by wind.
5. The wicked cannot stand in judgment; sinners do not belong in the righteous gathering.
6. The LORD knows the righteous way, while the wicked way perishes.

Latest local checks:

```text
node scripts/draft-local-psalm-1.mjs
node scripts/compile-local-chapter.mjs 'Psalms/Chapter 1 - Working Draft.md'
node scripts/audit-local-voice.mjs --strict --details 'Psalms/Chapter 1 - Working Draft.md'
```
