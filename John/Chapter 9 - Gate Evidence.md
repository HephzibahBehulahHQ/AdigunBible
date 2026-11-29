# John 9 local chapter gate

Status: Complete 41-verse local draft in editorial review. No merge, publication, or deployment approval.

- Source: bundled `bible.zip`, `bible/John/Chapter 9.txt` (41 ordered verses). The tagged draft generates the readable draft and chapter module with contextual phrase hover meanings and marked Jesus speech.
- Automated checks: `node John/build-chapter-drafts.mjs 9` passes: 41 verses, 186 rendered hover glosses, at least four glossed Pidgin/Yoruba/German/Hebrew words in every verse, French/Igbo/Hausa/Jamaican Patois in four or more verses, Spanish and Swahili switches, palette emoji on every word, and rendered Jesus-speech spans. `node --check John/chapter-9.js` passes.
- Emoji-free/source pass: read all 41 generated lines without emojis against the bundled source. The man born blind, clay and Siloam, Sabbath dispute, parents' fear, man's testimony, expulsion, Jesus' follow-up, worship, and judgment conversation remain in verse order. Jesus' words are marked in verses 3–5, 7, 35, 37, 39, and 41.
- Remaining review: short verses still repeat the same meaning across required core switches; fluent multilingual and whole-verse voice review is needed. Independent source comparison, reader navigation, live hover behavior, and red-letter visual appearance are unverified. No tracked reader file was edited.
