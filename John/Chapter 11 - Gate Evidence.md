# John 11 local chapter gate

Status: Complete 57-verse local draft in editorial review. No merge, publication, or deployment approval.

- Source: bundled `bible.zip`, `bible/John/Chapter 11.txt` (57 ordered verses). The tagged draft generates the readable draft and chapter module with contextual phrase hover meanings and marked Jesus speech.
- Automated checks: `node John/build-chapter-drafts.mjs 11` passes: 57 verses, 253 rendered hover glosses, at least four glossed Pidgin/Yoruba/German/Hebrew words in every verse, French/Igbo/Hausa/Jamaican Patois in four or more verses, Spanish and Swahili switches, palette emoji on every word, and rendered Jesus-speech spans. `node --check John/chapter-11.js` passes.
- Emoji-free/source pass: read all 57 generated lines without emojis against the bundled source. Lazarus' illness and death, two-day delay, four days in the tomb, both sisters' exchanges with Jesus, Jesus' grief, the stone, prayer, summons, restored man, and council plot remain in verse order. Jesus' words are marked in verses 4, 7, 9–11, 14–15, 23, 25–26, 34, 39–44, with mixed speaker verses marking only Jesus' clauses.
- Remaining review: brief verses still repeat meaning among the four required core switches; fluent multilingual and whole-verse voice review is needed. Independent source comparison, reader navigation, live hover behavior, and red-letter visual appearance are unverified. No tracked reader file was edited.
