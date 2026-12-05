# AdigunBible global project prompt

## Product and current state

AdigunBible is the one canonical Scripture edition in this product, with original contemporary wording by Hephzibah Behulah Evangelism. The production reader registers **66 books and 1,189 chapters**. Registration means the chapter can be opened; it does not mean every verse has final editorial approval. Chapters in `release-evidence/owner-provisional-batch.json` are deliberately labeled provisional in the reader, with the manifest's editorial and visual reviews still pending.

The website is already implemented. Its two HTML source pages are `studio/index.html` and `index.html` (the reader). The public Studio has three example verses and three canvas presets: Orbit, Focus, and Constellation. The reader uses 609 referenced chapter and rendering scripts. The Cloudflare Worker serves the site at `adigunbible.hephzibahbehulah.com`, controls access to the reader, and offers a four minute guest trial, registration, email verification, password sign in, and sign out. GitHub Pages serves a legacy redirect. There is no component framework or package manifest. The floating selector offers the canonical AdigunBible mix and separately named reading editions; it keys editions by ID so distinct German and Gen Z texts never overwrite one another. It disables editions with no text in the current chapter and falls back to the mix for unmatched verses.

Use the source Bible already saved in this project and the owner's supplied chapter drafts. Keep editorial source, glosses, and release evidence available for review. Do not download another source merely because an existing one is inconvenient. Build only from the current repository baseline; verify it before changing content.

## Canonical Scripture voice

- Start from a reliable source verse for its meaning and write original AdigunBible wording. The Gen Z Bible is a style reference only; never copy its verse wording, branding, assets, or implementation.
- Rewrite the *whole* verse in vivid conversational Gen Z storytelling. Carry the voice, slang, rhythm, mood, emotional weight, signs, and intonation through the line. A plain formal sentence with one slang word is unfinished.
- Use the owner's vocabulary naturally where the speaker and scene fit: Fam, Bro, Bestie, My dude, Y'all, Friend; Hold up!, Wait a minute!, For real?, No way!, That's wild!, Seriously?; No cap., Fr., Literally., Big time., Absolutely.; You got this., Keep going., Don't give up., Stay strong., God hasn't abandoned you.; Lowkey., Highkey., That's the vibe., Understood the assignment., That's not it., Let's be real.; TBH., FR., BTW., IMO., IDK.
- Code switch accurately within every verse. Use Nigerian Pidgin English, Yoruba, German, and Hebrew more frequently, with at least four natural switches from each **in every verse**. Use French, Igbo, Hausa, and Jamaican Patois across each chapter, at least four natural switches from each spread through the chapter. Add at least two rotating languages per chapter, such as Spanish, Arabic, Portuguese, Swahili, Hindi, Mandarin Chinese, Tagalog, Korean, Japanese, Italian, or Dutch. Switch as many words as the verse can carry naturally without losing clarity or meaning.
- Pair every word, including each switched word, with a context fitting emoji from ❤️ 🙏 ✨ 🔥 🫶 🌍 😭 👀 💯 🕊️. Keep verse numbers and word order readable. Every switched word or phrase must offer its contextual meaning on hover in the reader.
- Preserve the verse's people, events, claims, commands, promises, context, order, and theological meaning. Do not invent speech or change facts for a joke. God's words retain authority; Jesus' words retain compassion and intent; warnings stay urgent; serious events keep their weight. Use casual address only when it fits the speaker.

## Editorial and release process

1. Inspect the chapter's source and any owner draft. Keep the chapter complete, ordered, and numbered. Read the draft again without emojis to test its voice and meaning.
2. Check every word's emoji, each language switch and contextual gloss, source syntax, chapter navigation, and reader rendering. Record independent voice, Scripture meaning, and native language accuracy reviews before final approval.
3. Use `scripts/release-gate.mjs` and the applicable corpus audits. The automated checks establish structural and technical evidence; they do not stand in for independent editorial or visual review.
4. Final chapter approval requires all voice, meaning, language, gloss, completeness, source, navigation, and rendering checks. An incomplete or unverified check blocks final approval.
5. The owner has authorized an aggregate provisional publication of locally drafted chapters. Such a batch may be merged after structural, language count, hover gloss, syntax, navigation, and build checks when unfinished reviews are listed in the manifest and the reader labels chapters provisional. Do not describe provisional chapters or the full edition as fully reviewed.
6. Deploy through the repository workflow. On a merge to `main`, verify the Cloudflare Worker deployment and protected live reader. The legacy GitHub Pages redirect runs only when Pages is enabled. Record whole corpus evidence before declaring the 66 book edition complete.

## Website and security constraints

Build the Worker assets with `node scripts/build-product.mjs`; test access with `node --test scripts/product-access.test.mjs scripts/reader-language-views.test.mjs scripts/reader-version-store.test.mjs`. Run `node scripts/edition-coverage.mjs` to verify imported edition alignment. The build copies the Studio, reader, referenced chapter scripts, licensed reader edition files, and their notices into `dist-worker/`. Keep source drafts, review notes, `bible.zip`, and deployment credentials outside the public asset directory. Do not put API tokens, passwords, personal information, or secret values in tracked files. The Worker receives its production secrets from the GitHub Actions deployment environment.

See `README.md` for the exact current file counts, commands, and architecture. See `AGENTS.md` for the agent rules and `release-evidence/owner-provisional-batch.json` for the current provisional batch.
