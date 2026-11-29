# Song of Solomon 8 — local draft evidence

Status: **in review; not eligible for merge or deployment**.

Source: `bible.zip` → `bible/Song Of Solomon/Chapter 8.txt`, saved locally as `Chapter 8.txt`. Meaning was checked against all 14 source verses. Hebrew was cross-checked with Sefaria Song of Songs 8; Yoruba, Nigerian Pidgin, Hausa, and Igbo wording was checked against the corresponding eBible chapter where available. The AdigunBible wording is original.

| Check | Result |
| --- | --- |
| Source verse count and order | 14 of 14, sequential; local verifier passed |
| Every word has a palette emoji | Local compiler passed |
| Four or more Pidgin, Yoruba, German, Hebrew words in each verse | Local compiler and verifier passed |
| French, Igbo, Hausa, Jamaican Patois | Four contextual phrases each across the chapter |
| Rotating languages | Spanish and Swahili present |
| Hover meanings | 74 nonempty contextual glosses; all phrases match the reader's token rules |
| Main prose voice | Local strict audit: zero plain-cue, parallel-layout, or sparkle-heavy flags; contextual switch integration revised; independent literary review pending |
| Reader integration and visual rendering | Pending; no tracked `index.html` edit or live deployment |
| Final language and theological editorial sign-off | Pending independent review |

## Verse meaning review

| Verse | Source details retained |
| --- | --- |
| 1 | The imagined brotherlike bond, public kiss, and freedom from shame. |
| 2 | Mother's house and instruction; spiced wine and pomegranate juice. |
| 3 | Left hand under the head; right hand embracing. |
| 4 | Daughters of Jerusalem warned not to awaken love before its time. |
| 5 | Woman from wilderness leaning on beloved; apple tree and mother's birth. |
| 6 | Seal on heart and arm; love, jealousy, grave, and blazing fire. |
| 7 | Waters and floods cannot quench love; wealth cannot purchase it. |
| 8 | Young sister and the family's question about her future marriage. |
| 9 | Wall with silver structure or door with cedar boards. |
| 10 | Woman as wall, breasts as towers, and favor in his eyes. |
| 11 | Solomon's Baalhamon vineyard, keepers, and thousand silver pieces. |
| 12 | Her own vineyard, Solomon's thousand, and keepers' two hundred. |
| 13 | Garden dweller, listening companions, and request to hear her voice. |
| 14 | Beloved urged to hurry like gazelle or young stag over spice mountains. |

Local checks: `node scripts/draft-local-song-8.mjs`, `node scripts/compile-local-chapter.mjs "Song of Solomon/Chapter 8 - Working Draft.md"`, `node scripts/audit-local-voice.mjs --strict --details "Song of Solomon/Chapter 8 - Working Draft.md"`, `node scripts/verify-local-song.mjs 8`.

Retrofit note: the earlier four-language tail lists were rewritten into shorter contextual switches within the verse flow. The 14-verse compiler, strict cue audit, and hover verifier were rerun successfully after that change. The text is still an in-review draft; naturalness, theological/language accuracy, and reader visual rendering require independent sign-off.

Second pass: verses 3, 4, 6, and 13 had core switches that still restated the same image or command. Their Pidgin, Yoruba, and German phrases now carry separate clauses or grammatical roles, with narrower hover glosses. The tightened strict audit reports zero identical core-gloss flags, but semantic overlap and literary naturalness still need independent review.
