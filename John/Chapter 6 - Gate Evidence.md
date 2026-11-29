# John 6 local draft gate

Status: In review. This is a complete local draft, not approved for merge, publication, or deployment.

- Source: bundled `bible.zip`, `bible/John/Chapter 6.txt` (71 verses). The tagged draft follows verses 1–71 in order, and the generated module and readable draft are synchronized by `build-chapter-6.mjs`.
- Structural checks: builder confirms all 71 ordered verses, at least four glossed words per verse for Nigerian Pidgin, Yoruba, German, and Hebrew; French, Igbo, Hausa, Jamaican Patois, Spanish, and Swahili each appear across at least four verses; palette emoji on every word token; and rendering of all 308 annotated hover glosses. Jesus speech spans render wherever marked.
- Syntax: `node --check John/chapter-6.js` passes.
- Emoji-free editorial pass: all 71 generated verse lines were read without emojis. The pass moved quoted switches back inside the proper speakers' dialogue in verses 7, 9, 12, 14, 20, 25, 28, 30–31, 34, 42, 52, and 60. It replaced an incorrect Hebrew verb for “grumble” in verse 43, removed an invented response in verse 62, clarified the ascension in verse 62, and redistributed clauses in verses 33, 35, 37–40, 45, 48–51, 53–58, 61, 63, 65, and 70. A source-meaning scan of verses 1–71 found no definite missing verse or event; full independent line-by-line and native-speaker language reviews remain pending.
- Voice limit: brief sayings such as verses 4, 43, 47–48, 55, and 67 have too little distinct source content for sixteen required Pidgin/Yoruba/German/Hebrew words without some repeated meaning. Other verses still contain same-meaning reinforcement, and some cross-language syntax needs a fluent editorial read. The voice gate is not approved.
- Reader review: this chapter is not registered in `index.html`, so navigation, live hover behavior, and red-letter visual appearance are unverified. No release evidence is marked approved.
- Publication: no Git operation, merge, or deployment was performed for this draft.
