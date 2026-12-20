# Psalm 50 — local draft evidence

Status: **local draft; do not release as a final chapter**. The source is the saved `bible.zip` copy at `Psalms/Chapter 50.txt`.

- Verse order and completeness: 23 of 23 source verses, sequential; passed.
- Word-level palette emoji and four-or-more switched words per verse for Nigerian Pidgin, Yoruba, German, and Hebrew: compiler passed.
- Chapter language mix: French 5, Igbo 5, Hausa 5, Jamaican Patois 4, Spanish 2, Swahili 2 glossed phrases; structural count passed.
- Hover gloss matching: 115 of 115 phrases match reader tokens; passed.
- Reader integration: the provisional Psalm 50 was published in batch PR #229 and displayed in the live reader with 23 verses. The current second-pass edits are local only; their aggregate candidate parses and matches all 115 hover glosses.
- Independent source review identified omissions or softened meaning in verses 9, 11, 18, 21, and 23; those lines were revised. The conditional in verse 12, the consuming fire in verse 3, and two Hebrew word boundaries were also corrected. The chapter still needs a second editorial pass.
- Focused Hebrew/Hausa check corrected verse 7's Hebrew and Hausa word forms, verse 18's Hebrew gloss for approving a thief, and verse 23's Hebrew verb form and gloss. Other language phrases still need independent native review.
- A read-only core-language and additional-language audit compared all 23 draft verses and gloss entries with the saved source. Its concrete corrections were applied to Yoruba in verses 1, 22, and 23; Pidgin in verses 9, 18, and 21; German in verse 12; Jamaican in verses 8 and 18; Igbo in verse 22; and Hausa in verse 23. Native-speaker review of the revised phrases remains pending.
- An independent meaning/dialogue pass flagged the invented single-word summons in verse 1 and ambiguity about burnt offerings in verse 8; both were revised, then the reviewer confirmed the objections resolved against the saved source. An independent emoji-stripped voice pass flagged flat repetition or tone in verses 2, 3, 4, 5, 10, 12, 17, 20, and 21; the prose was revised without changing verse order or switches.
- Second source-and-voice pass: all 23 verses were read without emojis against the saved source and revised for direct speech and spoken rhythm. The pass restored the faithful covenant people in verse 5, kept God as the one shining from Zion in verse 2, and corrected the past tense of God's silence in verse 21. The regenerated reader candidate passes 23/23 verses and 115/115 hover glosses. This is not a completed chapter review.
- Automated voice scan after revisions: no parallel layout, repeated core gloss, overused core phrase, or sparkle-heavy verse. Twenty-two verses have no main-prose cue under the narrow vocabulary heuristic; the independent voice reviewer judged the switched spoken lines by context instead of adding catchphrases to God's solemn speech. The heuristic is not final editorial approval.
- A local source-versus-draft read covered all 23 verses and corrected the identified past-tense issue in verse 21. Independent theological review, native language grammar and gloss accuracy, visual rendering of the current edits, and browser hover inspection: **pending**. A local browser preview was attempted but its UI service timed out; Edge and Chrome headless exits produced no screenshot. No visual pass is claimed.

This evidence does not mark Psalm 50 editorially complete.

## Current local editorial pass

- Re-read all 23 saved source verses against the emoji-stripped local draft. Reworked the chapter-specific generator to keep God's direct speech and the Psalm's judgments in spoken form; corrected duplicated joins in verses 13, 17–20 and retained the devouring fire in verse 3.
- Regenerated and compiled the chapter: 23/23 ordered verses and 115 hover gloss entries. `verify-local-reader-candidate.mjs Psalms 50` passed with 23 each of Pidgin, Yoruba, German and Hebrew; French 5, Igbo 5, Hausa 5, Jamaican 4, Spanish 2, Swahili 2. The strict voice audit passed its structural failures but still flagged 21/23 verses for no main-prose cue.
- Full editorial voice approval remains **pending**: several verses still repeat the same source clause across multiple switched phrases, so the joins need a deeper rewrite for distinct grammatical roles. Independent native-language, theological, current-reader rendering and hover checks also remain **pending**. These local edits are not a release gate pass.

## Stricter source/voice follow-up, 29 November 2026

- Reread all 23 saved source verses against emoji-stripped prose and gloss strings. Removed verse 3's unsupported claim that the fire devours “everything in its path”; kept the devouring fire before God and tempest around him. Verse 6 no longer invents a seated posture for God as judge.
- Regenerated 23/23 ordered verses, 115/115 reader-matched hover phrases; strict audit has zero hard failures and 21 advisory main-prose cue flags. Many short verses still repeat a source clause across several languages and need a natural weaving/native-language pass. Final meaning, voice, live hover/navigation, and rendering gates remain open.

## Independent final-quality follow-up, 29 November 2026

- Read all 23 saved source verses against the emoji-stripped draft. Revised the chapter-local script's narration and divine speech, removing unsupported witness language in verse 4, a flippant opener and closing aside, and several repetitive English tails. The devouring fire, covenant sacrifice, God's direct rebuke, and final salvation promise remain in place.
- Recompiled 23 ordered verses and 115 hover glosses. Reader-candidate verifier passed all verse/gloss matches and language counts; strict voice audit has zero hard flags and 23 main-prose cue advisories. The spoken joins remain dense and often repeat the same claim across languages, so full natural voice approval is **pending**. Independent native-language/contextual gloss, theological, and live reader rendering checks are **pending**. This is a provisional editorial follow-up, not final approval.

## Editorial continuation, 1 December 2026

- Revised verse 1 against the saved source: the Mighty One/LORD speaks and calls the entire earth from sunrise to sunset. The Yoruba phrase now carries the sunrise boundary, German the sunset boundary, and French the extent of the earth, reducing repeated full-clause translations while keeping the four core languages and a spoken Gen Z narrator.
- Regenerated and compiled all 23 ordered verses; the local reader-candidate verifier matched all 115 hover glosses and the strict voice audit found zero hard flags. Its main-prose cue advisories fell from 23 to 22.
- The rest of Psalm 50 still needs the natural-weaving pass. Native-language, theological, live hover, navigation, and rendering review remain **pending**; this is not final chapter approval.
- Verse 2 now keeps Zion's beauty and God's shining in a more conversational narration. The saved source, all 23 verse positions, 115 hover glosses, four core switches per verse, and strict structural audit still pass. Main-prose cue advisories are 21; spoken voice and native-language approval remain pending.

## Editorial continuation, 1 December 2026 (verses 3–7)

- Reworked the storm and fire in verse 3, the heaven/earth summons and judgment in verse 4, the covenant-by-sacrifice summons in verse 5, and God's testimony against Israel in verse 7. Verse 7 Pidgin now explicitly says God testifies against the people. Verse 6 was reviewed without a wording change.
- Regenerated 23 ordered verses and 115 reader-matched glosses; strict structural audit remains clear. Main-prose cue advisories are 18. Full independent meaning, native-language, whole-verse voice, hover/navigation, and visual rendering checks remain pending.
- Opened the aggregate local reader candidate in Chrome from the project folder. Psalms 50 rendered from verse 1 through verse 23; the chapter selector showed Psalms 50 of 150, the Next control opened Psalm 51, and the accessibility tree exposed meanings for the first verse's gloss groups. This checks local display and forward navigation for these chapters. Mouse-hover interaction, other chapters, native-language accuracy, and final editorial approval remain pending.
- Verse 9 now states only the source's refusal to take a bull or goat; the extra “I need none of them” inference was removed. Verse 9 was regenerated with the same 23/23 verse and 115/115 gloss checks passing.
- Verses 11–12 now use a more conversational cadence while retaining God's knowledge of every mountain bird, ownership of field creatures, the hypothetical hunger, and ownership of the whole world. Recompiled 23 verses and 115 hover glosses; reader verifier and strict structural audit pass. These changes do not constitute final voice or native-language approval.
- Verses 22–23 now retain the warning's direct force and the final promise to whoever orders their way rightly, without adding a command in place of that promise. Recompiled 23/23 verses with 115/115 matched glosses; strict structural audit passes with 16 voice-cue advisories. Final editorial and native-language review remains pending.
- Rewove verse 2 once more so the Yoruba “from Zion, perfect beauty” phrase attaches to the spoken clause without treating “from Zion” as a name for Zion. Verse count, gloss matching, and strict audit remain clear.
- The German switches in verses 15 and 23 now punctuate their clauses correctly, and the verse 22 warning no longer leaves the final rescue clause in a lowercase fragment. Regenerated 23 ordered verses and 115 matched glosses; strict structural audit passes. This is a targeted language edit, not a full native-language sign-off.
- Replaced plain-English-looking Pidgin in verses 4, 17, and 23 with more distinct spoken Pidgin while preserving the summons, rejection of God's words, and thanksgiving promise. The chapter still passes the 23-verse, 115-gloss verifier and strict structural audit; independent Pidgin review remains pending.

## Independent source and core-gloss follow-up, 1 December 2026

- Compared all 23 saved source verses with the emoji-stripped active draft and reviewed the core-language phrases with their contextual glosses. Verse 21's German now explicitly lays the deeds out in order before the hearer. Verse 23's German now preserves God's first-person promise to show salvation.
- Improved spoken Nigerian Pidgin in verse 3 (`E dey come, e no go keep quiet`) and verse 14 (`bring thanks come pay wetin you promise`), retaining the source's coming without silence, thanksgiving, and vow.
- Regenerated Psalm 50 and compiled 23 ordered verses with 115 hover glosses. The reader-candidate verifier matched all 115 glosses and found 23 switches each for Yoruba, Pidgin, Hebrew, and German; the strict voice audit had zero hard failures and 16 main-prose cue advisories.
- Independent native-language fluency, full theological/editorial voice approval, and actual mouse-hover and current-reader rendering checks remain pending. This pass does not mark the chapter final.

## Hebrew form follow-up, 5 December 2026

- Compared the Psalm 50:18 and 50:22 Hebrew switches with the [MAM Hebrew text and transliteration](https://freely-given.org/BibleOriginals/Hebrew/AccentsPhrasing/Files/Psalm50Tr.html). Corrected `vatiretzu` to `vatirets` (verse 18) and `shocheche` to `shokhchei` (verse 22). The English hover meanings are unchanged.
- Regenerated and compiled 23 ordered verses and 115 glosses. The reader-candidate verifier matched all 115 glosses; the strict voice audit had no structural failures and 16 main-prose cue advisories.
- Full native-language, theological and Gen Z voice review, plus current-reader visual and mouse-hover verification, remain pending. This is not final chapter approval.

## Shared emoji-token correction, 5 December 2026

- Regenerated this chapter with the corrected word-aware emoji mapper. Previously, substring matches treated unrelated words such as “sing,” “toward,” “away,” and “taking” as sin, war, way, or king. The corrected palette mapping keeps the verse text and hover meanings intact.
- Recompiled the ordered verses and hover glosses; strict structural voice audit passed with advisory cue flags. Full editorial, native-language, theological, and visual hover/rendering approval remains pending. The chapter remains provisional.

- Independent source/tone review corrected verse 3: God's fiery, storm-wrapped arrival now says he will not keep quiet; the device joke was removed. Regenerated 23 verses and 115 glosses, with compiler, strict structural audit, and reader matcher passing. Final voice and visual approval remain pending.

## Solemn speech review, 5 December 2026

- Re-read God's speech in verses 7–23 against the saved source. Verse 23 now states the promise of showing God's salvation in spoken language without an informal tag that diminished its gravity. The thanksgiving, ordered way, and salvation claims remain intact.
- Regenerated 23 ordered verses and 115 glosses. Strict structural audit passed with 18 prose-cue advisories; reader token matching passed 115/115. Final native-language, theological, full voice and actual visual hover/rendering approval remains pending; still provisional.

- German grammar spot check: Psalm 50:14 now places the recipient before the vows ("erfülle dem Höchsten deine Gelübde"), preserving the command to pay vows to the Most High. Regenerated 23 verses; 115/115 hover glosses matched. Broader native-language approval remains pending.

- Source-order check: verse 4 now states that God calls heaven and earth as he prepares to judge his people; the earlier wording implied judgment had already happened. Regenerated 23 verses and matched 115 glosses. Final editorial and rendering approval remains pending.

## Hausa vocative check, 5 December 2026

- Compared the short Psalm 50:7 Hausa address with the [Hausa Psalm 50 reference](https://ebible.org/pdf/hausa/hausa_ntp.pdf#page=492). Added the vocative comma in `Ku ji, ya mutanena` (“hear, O my people”) so God's address is clear without changing its words. Regenerated 23 verses and matched all 115 glosses.
- This targeted punctuation check does not establish full native-language fluency or close the visual review.
