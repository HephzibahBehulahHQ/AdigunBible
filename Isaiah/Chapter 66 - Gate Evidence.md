# Isaiah 66 local chapter gate

Status: Complete 24-verse local draft in editorial review. No merge, publication, or deployment approval.

- Source: bundled `bible.zip`, `bible/Isaiah/Chapter 66.txt` (24 ordered verses). Tagged source generates the readable draft, hover JSON, and chapter module.
- Automated checks: `node Isaiah/build-local-isaiah.mjs 66` passes with 24 verses and 131 rendered hover spans. It confirms four or more glossed Pidgin/Yoruba/German/Hebrew words per verse; French/Igbo/Hausa/Jamaican Patois across at least four verses each; Spanish and Swahili rotating switches; and palette emoji on every word. `node --check Isaiah/chapter-66.js` passes.
- Emoji-free/source pass: all 24 generated verses were read without emojis against the bundled source. The four sacrifice comparisons, birth images, Jerusalem's comfort, fire and sword, the garden rites, Tarshish/Pul/Lud/Tubal/Javan and far islands, all transport types for the returned people, priests and Levites, recurring worship, and final judgment image remain present. Verse 9 retained the question form; verse 14 now names God's hand being known to servants.
- Remaining review: fluent multilingual and same-meaning repetition review, Isaiah navigation, and actual reader hover/visual rendering are unverified. The tracked reader was not changed.
