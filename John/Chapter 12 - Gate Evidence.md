# John 12 local chapter gate

Status: Complete 50-verse local draft in editorial review. No merge, publication, or deployment approval.

- Source: bundled `bible.zip`, `bible/John/Chapter 12.txt` (50 ordered verses). The tagged draft generates the readable draft and chapter module with contextual phrase hover meanings and marked Jesus speech.
- Automated checks: `node John/build-chapter-drafts.mjs 12` passes: 50 verses, 226 rendered hover glosses, at least four glossed Pidgin/Yoruba/German/Hebrew words in every verse, French/Igbo/Hausa/Jamaican Patois in four or more verses, Spanish and Swahili switches, palette emoji on every word, and rendered Jesus-speech spans. `node --check John/chapter-12.js` passes.
- Emoji-free/source pass: read all 50 generated lines without emojis against the bundled source. The anointing and Judas' objection, Lazarus plot, Jerusalem entry, Greeks' request, hour and wheat image, heavenly voice, Isaiah quotation, leaders' fear, and final public teaching remain in verse order. Jesus' words are marked in verses 7–8, 23–28 (his clause only in verse 28), 30–32, 35–36, and 44–50.
- Remaining review: short verses still repeat meaning among required core switches; fluent multilingual and whole-verse voice review is needed. Independent source comparison, reader navigation, live hover behavior, and red-letter visual appearance are unverified. No tracked reader file was edited.
