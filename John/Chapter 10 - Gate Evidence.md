# John 10 local chapter gate

Status: Complete 42-verse local draft in editorial review. No merge, publication, or deployment approval.

- Source: bundled `bible.zip`, `bible/John/Chapter 10.txt` (42 ordered verses). The tagged draft generates the readable draft and chapter module with contextual phrase hover meanings and marked Jesus speech.
- Automated checks: `node John/build-chapter-drafts.mjs 10` passes: 42 verses, 192 rendered hover glosses, at least four glossed Pidgin/Yoruba/German/Hebrew words in every verse, French/Igbo/Hausa/Jamaican Patois in four or more verses, Spanish and Swahili switches, palette emoji on every word, and rendered Jesus-speech spans. `node --check John/chapter-10.js` passes.
- Emoji-free/source pass: read all 42 generated lines without emojis against the bundled source. The gate and shepherd images, hireling and wolf, other sheep, voluntary death and return, Dedication feast, Father's hand, oneness claim, Scripture argument, and Jordan withdrawal remain in verse order. Jesus' words are marked in verses 1–5, 7–18, 25–30, 32, and 34–38.
- Remaining review: brief verses still repeat meaning among the four required core switches; fluent multilingual and whole-verse voice review is needed. Independent source comparison, reader navigation, live hover behavior, and red-letter visual appearance are unverified. No tracked reader file was edited.
