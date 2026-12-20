# AdigunBible handoff · 20 December 2026

## Start here

The owner asked to stop after closing out the existing provisional Psalm work and handoff. No new chapter or project is in progress. Read AGENTS.md and README.md, confirm the repository and current main branch, then check the open PRs and current coverage before editing. Keep the two standalone editions, the mixed canonical text and the separately named AI edition distinct.

If the owner resumes standalone drafting, the next unfinished chapter in both Nigerian Pidgin and English Gen Z is **Leviticus 23**. Confirm that with `python scripts/standalone-progress.py` first. Use the existing Python 3.13 interpreter where available. Start with the local source and preserve verse order and meaning. Keep drafts pending until independent review. This handoff grants no further publishing authority.

## Standalone edition release

- [PR #265](https://github.com/HephzibahBehulahHQ/AdigunBible/pull/265) merged at `3cb850edaf4168e6aec456372d5d39692c298330`. The [Cloudflare Worker deployment](https://github.com/HephzibahBehulahHQ/AdigunBible/actions/runs/50620526626) succeeded.
- [Open the reader](https://adigunbible.hephzibahbehulah.com/). Choose Leviticus, then chapters 19 through 22. Check each standalone edition alone and both together. The normal guest entry returned HTTP 200 and all 242 live edition verses matched the owner-reviewed records. Chapter counts per edition are 37, 27, 24 and 33.
- Each standalone edition has 3,403 verses across 112 chapters. The 121 verses in Leviticus 19–22 have owner-confirmed review. The previous 3,282 verses across 108 chapters remain provisional. Missing standalone text falls back to the mixed text. Registered coverage of 66 books and 1,189 chapters does not establish final editorial approval.
- The eight review records live under `data/standalone-drafts/{genz,pidgin}/LEV/`. Compare their text with `data/books/LEV.json` and `data/adigunbible_master.json`. Check `data/version-coverage.json` for the reviewed and provisional counts. An ordinary approved-only rebuild will omit earlier pending chapters. Preserve their existing authorized status.

## Verification and release limits

The release passed 11 reader tests, the main editorial check, provisional batch audit, Worker build and both GitHub product and editorial jobs. The local browser preview checked 363 verse displays per width at 390 and 1,440 CSS pixels with forward and back navigation. For a fresh validation use the repository commands below.

```sh
python scripts/standalone-progress.py
node --test scripts/reader-version-store.test.mjs scripts/reader-language-views.test.mjs
node scripts/release-gate.mjs --main
node scripts/audit-provisional-batch.mjs
node scripts/build-product.mjs
node scripts/product-release-gate.mjs --report
```

## Existing provisional Psalm work · [PR #269](https://github.com/HephzibahBehulahHQ/AdigunBible/pull/269)

The owner requested completion and publication of the existing provisional batch. The five previously local commits ending at `4c2fa32` are preserved in this branch history. The content commit is `8622bce423c328beffcc554f438099f466489682`. Verify the merged PR and [production workflow](https://github.com/HephzibahBehulahHQ/AdigunBible/actions/workflows/pages.yml) before assuming live status. Use the Worker, since the legacy Pages job may be skipped.

- Psalms 50–66, 84–106 and 117–129 remain explicitly provisional. The scope is 53 existing chapters, 938 verses and 5,089 contextual glosses. The previously unfinished Psalm 129 generator is compiled and included. Only 696 mixed verse texts changed. The other editions retain their previous text.
- The strict structural voice check passed. The fixed voice cue heuristic flagged 915 lines for review. These are editorial leads. Start any owner-authorized follow-up with the saved source, working draft and gate evidence for each chapter. Check the stripped wording, language usage, emotional weight, meaning, emoji context and visual presentation independently before any final release.
- The provisional batch audit verified 414 chapters, 9,704 verses and 47,077 rendered glosses. Browser checks at 390 and 1,440 CSS pixels verified all 53 labels, verse and gloss counts, nonempty hover titles, previous and next navigation and zero verse paragraph overflow. Twelve reader and Psalm helper tests passed.
- The exact releases in PRs #265, #268 and #269 are pinned to their own sources. Do not reuse their authorizations. Preserve the existing account, mixed-edition and privacy checks. The broader product gates remain pending. Verify each future authorized release through a PR, production workflow and live reader.

The owner did not request new chapters. Stop after the release. Preserve local-only research files separately from published Bible content.
