# Isaiah 65 local chapter gate

Status: Complete 25-verse local draft in editorial review. No merge, publication, or deployment approval.

- Source: bundled `bible.zip`, `bible/Isaiah/Chapter 65.txt` (25 ordered verses). Tagged source generates the readable draft, hover JSON, and chapter module.
- Automated checks: `node Isaiah/build-local-isaiah.mjs 65` passes with 25 verses and 131 rendered hover spans. It confirms four or more glossed Pidgin/Yoruba/German/Hebrew words per verse; French/Igbo/Hausa/Jamaican Patois across at least four verses each; Spanish and Swahili rotating switches; and palette emoji on every word. `node --check Isaiah/chapter-65.js` passes.
- Emoji-free/source pass: all 25 generated verses were read without emojis against the bundled source. The rejected summons, false worship, remnant, servant/opponent contrast, new creation, long lives, secure work, prompt divine answer, and peaceful holy mountain are retained. Verse 11 names the figures behind the KJV's “that troop” and “that number” as Gad/Fortune and Meni/Destiny, consistent with [NET's note](https://classic.net.bible.org/verse.php?book=Isa&chapter=65&theme=false&verse=11) and [USCCB's note](https://bible.usccb.org/bible/isaiah/65).
- Remaining review: full fluent multilingual review, same-meaning repetition review, and actual reader navigation/hover appearance remain open. Isaiah is not registered in the tracked reader.
