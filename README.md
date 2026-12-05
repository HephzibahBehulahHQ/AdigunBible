# AdigunBible

AdigunBible is one original, contemporary Scripture edition and its reading website. The production reader currently registers **66 books and all 1,189 canonical chapters**. Some chapters are explicitly marked **provisional** in the reader; their independent editorial, language accuracy, meaning, and visual reviews remain open. Chapter presence is not a claim of final editorial approval.

## What is in this repository

| Part | Current implementation |
| --- | --- |
| Public studio | `studio/index.html`, `studio/studio.css`, and `studio/studio.js`; **3** sample verses and **3** canvas presets (Orbit, Focus, Constellation) |
| Reader | `index.html` plus **609** referenced chapter and rendering scripts and **2** language-view scripts; book and chapter navigation, verse text, contextual language glosses, and a draft reading-language selector |
| Access | `worker/index.mjs`; a four minute guest trial, email registration and verification, password sign in, session cookies, and protected reader assets |
| Hosting | Cloudflare Worker at `adigunbible.hephzibahbehulah.com`; the legacy GitHub Pages redirect runs only when Pages is enabled (currently disabled) |
| Editorial records | Chapter source files, local drafts, gloss data, and `release-evidence/` are retained because the release audits use them |

The UI has **2 HTML source pages**: the studio and the reader. It uses plain HTML, CSS, and JavaScript, with no component framework or package manifest. The Worker build copies the studio and reader assets into `dist-worker/`; it does not publish editorial source files or the source Bible archive as reader assets.

## Local commands

Use the existing Node.js installation. No dependency installation is required for these commands.

```powershell
node scripts/build-product.mjs
node --test scripts/product-access.test.mjs scripts/reader-language-views.test.mjs
node scripts/build-legacy-redirect.mjs
node scripts/release-gate.mjs --main
node scripts/audit-provisional-batch.mjs
```

The first command builds the Worker asset directory. The second tests access and authentication. The legacy redirect build writes `dist-legacy/`. The last two commands validate the published chapter evidence and provisional batch from the repository root; they do not replace independent editorial review.

Deployment is defined in `.github/workflows/pages.yml`: pull requests run the editorial and product checks; pushes to `main` build and deploy the active Cloudflare Worker. The legacy GitHub Pages redirect runs only when Pages is enabled for the repository. `wrangler.toml` defines the Worker route and asset binding. Secrets belong in the deployment environment, never in this repository.

## Editorial status and rules

`AGENTS.md` and `adigun bibel global prompt.md` define the canonical voice and release process. `release-evidence/owner-provisional-batch.json` identifies the owner-authorized provisional chapters and the reviews still pending. `release-evidence/migrated-chapters.json` records the audited migrated chapter scripts. The chapter working drafts and gate notes are editorial records, not current release-status summaries.

The saved `bible.zip` is a local English source reference cited by chapter records and drafting tools. It is not part of the Worker asset build. The floating selector starts at Genesis 1:1 with complete Gen Z English, Nigerian Pidgin, Yoruba, German, and Hebrew reading views for that verse. One selection shows that language throughout the verse; multiple selections code-switch only among those languages. Genesis 1:2–31 and other chapters retain the original mixed AdigunBible wording until complete reading views are authored and checked. The selector shows the covered verse count. These views belong to the one AdigunBible edition, not separate editions.
