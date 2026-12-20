# AdigunBible handoff · 20 December 2026

## Start here

The owner asked to stop after the Leviticus release and this handoff. No new chapter or project is in progress. Read AGENTS.md and README.md, confirm the repository and current main branch, then check the open PRs and current coverage before editing. Keep the two standalone editions, the mixed canonical text and the separately named AI edition distinct.

If the owner resumes standalone drafting, the next unfinished chapter in both Nigerian Pidgin and English Gen Z is **Leviticus 23**. Confirm that with `python scripts/standalone-progress.py` first. Use the existing Python 3.13 interpreter where available. Start with the local source and preserve verse order and meaning. Keep drafts pending until independent review. This handoff grants no further publishing authority.

## Last verified content release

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

The exact PR #265 release check is pinned to the original release tree. This documentation update carries separate evidence for the handoff only. Never reuse either authorization for edits. Keep the existing product, account, privacy and Scripture gates intact. The broader product checks remain pending. Follow the independent review and hover-gloss rules in AGENTS.md for mixed-edition work. Use a PR and verify the active Worker after each authorized release.

## Separate unfinished editorial work

A local branch named `codex/psalms-final-voice-review` holds five unpublished commits ending at `4c2fa32` after PR #240. Those edits were outside this release and require separate reconciliation before any further Psalm work. Do not assume a fresh checkout contains them.
