# AdigunBible

AdigunBible is one original, contemporary Scripture edition and its reading website. The production reader currently registers **66 books and all 1,189 canonical chapters**. Some chapters are explicitly marked **provisional** in the reader; their independent editorial, language accuracy, meaning, and visual reviews remain open. Chapter presence is not a claim of final editorial approval.

## What is in this repository

| Part | Current implementation |
| --- | --- |
| Public studio | `studio/index.html`, `studio/studio.css`, and `studio/studio.js`; **3** sample verses and **3** canvas presets (Orbit, Focus, Constellation) |
| Reader | `index.html` plus **609** referenced chapter and rendering scripts, **2** pilot language-view scripts, one reusable version store, and **66** lazy-loaded book files; book and chapter navigation, verse text, contextual language glosses, and a floating reading-language selector |
| Access | `worker/index.mjs`; a four minute guest trial, email registration and verification, password sign in, session cookies, and protected reader assets |
| Hosting | Cloudflare Worker at `adigunbible.hephzibahbehulah.com`; the legacy GitHub Pages redirect runs only when Pages is enabled (currently disabled) |
| Editorial records | Chapter source files, local drafts, gloss data, and `release-evidence/` are retained because the release audits use them |

The UI has **2 HTML source pages**: the studio and the reader. It uses plain HTML, CSS, and JavaScript, with no component framework or package manifest. The Worker build copies the studio, reader, and per-book version files into `dist-worker/`; it does not publish editorial source files, the full master JSON, or source Bible archives as reader assets.

## Local commands

Use the existing Node.js installation. No dependency installation is required for these commands.

```powershell
node scripts/build-product.mjs
node --test scripts/product-access.test.mjs scripts/reader-language-views.test.mjs scripts/reader-version-store.test.mjs
node scripts/build-legacy-redirect.mjs
node scripts/release-gate.mjs --main
node scripts/audit-provisional-batch.mjs
```

The first command builds the Worker asset directory. The second tests access and authentication. The legacy redirect build writes `dist-legacy/`. The last two commands validate the published chapter evidence and provisional batch from the repository root; they do not replace independent editorial review.

To rebuild language data after changing the mixed reader corpus or licensed source archives, run `node scripts/export-reader-corpus.mjs`, then `python merge_bible_versions.py` with Python 3.13 or another compatible Python 3 installation. The merger takes the local VPL archives in `data/raw/` by default; `--base`, `--yoruba`, `--german`, `--hebrew-ot`, `--hebrew-nt`, and `--output` accept other paths. Its output is `data/adigunbible_master.json`, `data/version-coverage.json`, and 66 `data/books/*.json` files. It imports only chapters whose numbered verse sets match the reader, recording mismatches for review. No UI source code contains generated translations.

Deployment is defined in `.github/workflows/pages.yml`: pull requests run the editorial and product checks; pushes to `main` build and deploy the active Cloudflare Worker. The legacy GitHub Pages redirect runs only when Pages is enabled for the repository. `wrangler.toml` defines the Worker route and asset binding. Secrets belong in the deployment environment, never in this repository.

## Editorial status and rules

`AGENTS.md` and `adigun bibel global prompt.md` define the canonical voice and release process. `release-evidence/owner-provisional-batch.json` identifies the owner-authorized provisional chapters and the reviews still pending. `release-evidence/migrated-chapters.json` records the audited migrated chapter scripts. The chapter working drafts and gate notes are editorial records, not current release-status summaries.

The saved `bible.zip` is a local English source reference cited by chapter records and drafting tools. It is not part of the Worker asset build. The floating selector offers the original AdigunBible mix and standalone Yoruba, German, Hebrew, Nigerian Pidgin, and Gen Z views. Yoruba (Biblica Open Yoruba Contemporary Bible, CC BY-SA 4.0) covers **30,514 / 31,102** reader verses; 16 chapters with differing verse-number sets remain mixed. German (Luther 1912) covers **31,102 / 31,102**. Hebrew (Westminster Leningrad Codex for the Old Testament and Salkinson for the New Testament) covers **28,014 / 31,102**; 140 chapters with differing verse-number sets remain mixed. The earlier authored Genesis 1:1 pilot supplies the other standalone views for that verse. No whole-corpus Pidgin or standalone Gen Z source has been imported, so those choices remain unavailable elsewhere. Any missing selected text safely falls back to the original mixed verse. Selecting several available languages displays their full texts in the same verse; the aligned Genesis pilot keeps its segment-level code-switching. The selector shows chapter coverage, and these views do not imply editorial approval of the mixed edition. See `data/SOURCES.md` and the reader's source-rights page for licenses and alignment limits.
