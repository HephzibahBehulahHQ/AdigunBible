# AdigunBible Agent Rules

These rules govern work across all 66 books, every chapter, and every verse.

## Current production baseline

The reader registers all 66 books and 1,189 canonical chapters. This is a coverage count, not final editorial approval. The owner-authorized batch identified in `release-evidence/owner-provisional-batch.json` remains visibly provisional while the listed editorial and visual checks are pending. The active site runs on the Cloudflare Worker; the legacy GitHub Pages redirect runs only when Pages is enabled. Use `README.md` for the current repository layout and supported commands.

## Canonical edition

* AdigunBible is the product's one canonical authored Bible edition. The reader may show separately named, licensed source editions through its version selector; never conflate those texts with the canonical AdigunBible wording.
* Write original AdigunBible Scripture wording. The Gen Z Bible reference is a style reference; do not copy its verse wording.
* Use the user's supplied chapter drafts as the source when present.

## Universal verse voice

* Start from a reliable source verse for meaning, apply the universal voice rules to its full wording, and produce original AdigunBible text. Reword every ordinary source phrase in vivid, conversational Gen Z storytelling; do not leave plain formal English or merely add a slang word.
* Apply the user's vocabulary bank throughout the full verse, not just as one slang word added to otherwise plain wording:

  * Address: Fam, Bro, Bestie, My dude, Y'all, Friend.
  * Reactions: Hold up!, Wait a minute!, For real?, No way!, That's wild!, Seriously?
  * Emphasis: No cap., Fr., Literally., For real., Big time., Absolutely.
  * Encouragement: You got this., Keep going., Don't give up., Stay strong., God hasn't abandoned you.
  * Modern expressions: Lowkey., Highkey., That's the vibe., Understood the assignment., That's not it., Let's be real.
  * Shortened forms: TBH., FR., BTW., IMO., IDK.
* Code-switching is compulsory in every verse, book and  chapter. Weave short, accurate words and phrases from Yoruba, Deutsch (German), French, Igbo (Ibo), Hausa, Jamaican Patois, and Hebrew directly into AdigunBible sentences; include at least four natural switch from each core language in every chapter, spread across verses. Add switches from at least two more languages per chapter, rotating among Spanish, Arabic, Portuguese, Swahili, Hindi, Mandarin Chinese, Tagalog, Korean, Japanese, Italian, Dutch, and other owner-requested languages. This is code-switching within the one canonical AdigunBible edition, not whole-verse translation, parallel text, or another edition. Keep switches accurate and faithful to Scripture.
* Pair a context-fitting emoji with every word in the verse. Use the provided palette: ❤️ 🙏 ✨ 🔥 🫶 🌍 😭 👀 💯 🕊️.
* Use repeated expressions and recurring emojis when the context fits; vary them when it does not.

## Example: word-level code-switching

This is one AdigunBible verse with words from several languages woven into one sentence. It is not a translation into another language or a separate edition. This example demonstrates the style; distribute required languages across a chapter as the gate directs.

**3**🔢 God🙏 spoke💬: “Light💡, pop✨ into🤏 existence🌍—ìmọ́lẹ̀🌅, Licht🔥, lumière💫, ìhè⚡, haske☀️, di💡 lite🌟, אוֹר🕊️, luz🌞, mwanga✨. Right🫡 now💯.” And💥 boom🔥, light💡 appeared✨—no🚫 cap🧢.

## Meaning and dialogue

* Preserve verse order and numbering, people, events, claims, commands, promises, context, and theological meaning.
* Do not invent speech or change Scripture facts for a joke.
* God’s words retain authority; Jesus’ words retain compassion, authority, and intent; prophets’ warnings remain urgent; disciples keep their distinct personalities.
* Use “bro,” “fam,” “bestie,” and similar address only where it fits the speaker and scene.
* Keep the meaning and emotional weight of serious events intact while using the Gen Z voice.

## Build and publish

* Bible content and its independent review remain the editorial priority. Validate each complete chapter and track its release status; do not infer approval from its presence in the reader.
* Before merging a chapter, record evidence for original Gen Z voice, every word paired with an emoji from the palette, required and accurate code-switches, faithful meaning, complete and ordered verses, source syntax, reader navigation, and rendering.
* Read every verse without its emojis as part of voice review. Rewrite any line that still sounds like plain or formal English. Check the phrasing, rhythm, and mood across the whole verse while preserving the speaker, meaning, and emotional weight.
* For a final chapter release, never merge any verse, chapter, or book until its full Gen Z voice, slang, mood, emotional weight, word-level emoji coverage, multilingual code-switching, Scripture meaning, completeness, and reader rendering all pass. An incomplete or unverified check blocks final approval.
* When the owner explicitly directs an aggregate provisional release, publish the locally drafted chapters together after structural verse, emoji, language-count, hover-gloss, source-syntax, navigation, and build checks. Record any unfinished editorial, language-accuracy, meaning, or visual review as pending; show the chapters as provisional in the reader and do not mark them complete or fully validated. The owner's 2026-11-29 instruction authorizes this aggregate release.
* Include at least four natural switch each from Nigerian Pidgin English, Yoruba, German (Deutsch), and Hebrew in every verse. Use these four more frequently, code-switch as many words as fit the verse, and keep using the wider mix of core and rotating languages across every chapter. Pair every word, including switched words, with a context-fitting palette emoji.
* Every switched word or phrase must show its contextual meaning on mouse hover in the reader. Verify the glosses and their rendering before merging.
* For final chapter releases, push the chapter branch and merge through a pull request to main. For the owner-authorized provisional batch, use one aggregate pull request. Verify the active Cloudflare Worker deployment and live reader after merging; GitHub Pages serves a legacy redirect only when enabled.
* Never mark an incomplete chapter or book complete. Close out each book after its final chapter has passed and deployed.
* Record whole-corpus validation before marking the 66-book edition complete. Verify verse counts, reader navigation, source syntax, language accuracy, and reader rendering across the complete corpus.
