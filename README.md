# AdigunBible

## Provisional standalone Pidgin and original Gen Z versions

The Pidgin and original AdigunBible Gen Z options each contain 3,282 provisional verses across Genesis 1–50, Exodus 1–40, and Leviticus 1–18. The separately named Adigun Edition (AI Bible) is a different edition. A chapter count below N means the missing verses use the mixed-text fallback.

The owner confirmed review of Leviticus 19–22 on 20 December 2026 and requested publication. PR #265 adds 121 reviewed verses to each standalone reader edition for a total of 3,403 verses each. The 108 earlier chapters remain provisional. These figures describe the candidate build. Check the deployment before treating them as live coverage.

On 20 December 2026 a local headless Chrome check loaded the actual reader with these drafts supplied in memory in the Leviticus version response. It selected English Gen Z, both editions together and Nigerian Pidgin alone, moved forward from chapter 19 to 22 and back to 21, and compared the displayed verse spans with the drafts. All 363 verse displays per width matched at 390 and 1,440 CSS pixels. No verse paragraph overflowed horizontally. The review records reflect owner confirmation. The browser check alone does not establish editorial quality.

Run `python scripts/standalone-progress.py` to see valid draft verse counts, complete pending chapters, the next unfinished chapter, and separate per-book reader coverage. The 108 released chapters are still editorially pending and visibly labelled provisional in the selector.
On this Windows checkout, run these Python commands with `.\.tools\python-3.13.17\python.exe` in place of the unavailable `python` alias. GitHub Actions uses `python3`.

Free local drafting uses [NaijaPidgin-Qwen3-4B](https://huggingface.co/ahmadabdulnasir/NaijaPidgin-Qwen3-4B) for Pidgin and [Qwen3-8B-GGUF](https://huggingface.co/Qwen/Qwen3-8B-GGUF) for Gen Z with the [official llama.cpp Windows CPU runtime](https://github.com/ggml-org/llama.cpp/releases). Keep their Apache 2.0 model files in the ignored `.tools/models/` folder and the runtime in `.tools/llama.cpp/bin/`. On this Windows checkout, run `powershell -ExecutionPolicy Bypass -NoProfile -File scripts/run-standalone-local.ps1 -Mode pidgin -Book GEN -Chapter 1 -MaxRequests 1`; use `-Mode genz` for the other draft. Omit `-Book` to draft in canonical book order. Use `-ChunkSize 4` to request four local verses at once; rejected batch rows are recorded individually with `-ContinueOnError`, and `-RetryFailed` revisits them on a later run. With the default one-verse chunk, `-ContinueOnError` records verses rejected after three local attempts. `-PreferMixSource` uses the project's own mixed text as model input where every contextual gloss resolves, preserves Pidgin switches for Pidgin drafting, records per-verse provenance, and still checks output against the local Scripture source; it falls back to the source where glosses are absent. Unambiguous day markers and father-child chains use fixed Pidgin templates with per-verse method metadata, avoiding unnecessary model requests; they still require editorial review. Use `-RepairInvalid` to regenerate structurally invalid pending rows or `-ReviseVerses 18 -RevisionHint '...'` with one book and chapter for a meaning correction. The command starts a loopback-only model server, writes resumable unreviewed JSON under `data/standalone-drafts/`, and stops the server. Its context-based palette markers are provisional and must be checked word by word. No generation command publishes verses. The manual GitHub workflow is an optional Cloudflare path; the existing deployment token returned HTTP 401 for Workers AI.

A bounded Exodus 30 local Pidgin trial copied source syntax and omitted a material qualifier; its four rows were discarded. The draft validator now rejects this source-like grammar. Automated structural checks still do not establish faithful meaning.

After a whole chapter passes independent meaning, voice, word-emoji, completeness, and rendering review, record `reviewStatus: "approved"`, `reviewedBy`, `reviewedAt`, and true values for those five `reviewChecks`. By default, `python merge_bible_versions.py` imports only approved whole chapters into static per-book reader files. The owner-directed provisional release used `python merge_bible_versions.py --include-pending` to import complete, structurally valid pending chapters while retaining their pending status and review issues. Rebuild and verify coverage before any subsequent release. The current website has no offline cache, so offline reader behavior still needs implementation and testing.

Optional local AI meaning triage uses [Qwen3-14B-GGUF](https://huggingface.co/Qwen/Qwen3-14B-GGUF): `powershell -ExecutionPolicy Bypass -NoProfile -File scripts/run-standalone-local.ps1 -Audit -Mode pidgin -Book GEN -Chapter 1 -Verses 18 -MaxRequests 1`. It saves resumable flags under `data/standalone-audits/` with `reviewStatus: "ai-triage-only"`. A model claim that a verse is faithful never approves it; a human editor must resolve all recorded issues and complete the chapter checks.

Pidgin voice triage uses only the reader's contextual Pidgin/English gloss pairs: `python scripts/check-pidgin-voice.py --dry-run` prints a summary, and omitting `--dry-run` writes `data/standalone-voice-audits/pidgin.json`. The current report flags 148 of 3403 drafts as English sounding. Its held-out phrase recall is 97.26% for Pidgin and 96.0% for English; these figures do not measure whole-verse accuracy. The report stores verse hashes and `reviewStatus: "voice-triage-only"`. A positive score never approves meaning, idiom, or emojis. Genesis 1–50, Exodus 1–40, and Leviticus 1–22 have complete drafts in each mode, with 3,403 verses across 112 chapters per mode. Four chapters in each mode have owner-confirmed review. Run `python scripts/standalone-progress.py` for current per-chapter coverage. Genesis 11 uses 15 exact source-pattern genealogy templates per mode; independent meaning, idiom, voice, emoji context, and rendering review remains open. Both modes are imported provisionally into the reader.

Original Gen Z voice triage uses the separately owned Adigun-AiBible edition only as a style comparison against the local formal source: `python scripts/check-genz-voice.py --dry-run`. Its report flags 136 of 3403 drafts as formal sounding. Across held-out books, the style classifier recognized 96.92% of the separate edition's verses and 97.8% of source verses; that does not measure our drafts' meaning or guarantee Gen Z voice. It stores only scores and draft hashes, never wording from the separate edition. A positive score does not approve any verse.

For a faster original Gen Z starting point, `node scripts/export-reader-corpus.mjs` also exports the reader's contextual glosses, then `python scripts/derive-genz-from-mix.py` prepares pending English candidates from the owned AdigunBible mix. The current export yields 5,343 candidates across 168 chapters in `data/standalone-candidates/genz/`; 125 candidates contain at least one unmatched gloss and are marked in their verse rows. These files are editorial aids, not approved version data or toggle coverage. Compare each verse with its source and check natural Gen Z voice before importing it. This route uses existing project text and glosses; the local open models remain available for the other verses and for revisions.

AdigunBible is one original, contemporary Scripture edition and its reading website. The production reader currently registers **66 books and all 1,189 canonical chapters**. Some chapters are explicitly marked **provisional** in the reader; their independent editorial, language accuracy, meaning, and visual reviews remain open. Chapter presence is not a claim of final editorial approval.

## What is in this repository

| Part | Current implementation |
| --- | --- |
| Public studio | `studio/index.html`, `studio/studio.css`, and `studio/studio.js`; **3** sample verses and **3** canvas presets (Orbit, Focus, Constellation) |
| Reader | `index.html` plus **609** referenced chapter and rendering scripts, **2** pilot language-view scripts, one reusable version store, **66** base version files, **66** separate Adigun Edition files, and **528** files for eight additional named editions; book and chapter navigation, verse text, contextual language glosses, and a floating version selector |
| Access | `worker/index.mjs`; a four minute guest trial, email registration and verification, password sign in, session cookies, and protected reader assets |
| Hosting | Cloudflare Worker at `adigunbible.hephzibahbehulah.com`; the legacy GitHub Pages redirect runs only when Pages is enabled (currently disabled) |
| Editorial records | Chapter source files, local drafts, gloss data, and `release-evidence/` are retained because the release audits use them |

The UI has **2 HTML source pages**: the studio and the reader. It uses plain HTML, CSS, and JavaScript, with no component framework or package manifest. The Worker build copies the studio, reader, and per-book edition files into `dist-worker/`; it does not publish editorial source files, the full master JSON, or source Bible archives as reader assets.

## Local commands

Use the existing Node.js installation. No dependency installation is required for these commands.

```powershell
node scripts/build-product.mjs
node --test scripts/product-access.test.mjs scripts/reader-language-views.test.mjs scripts/reader-version-store.test.mjs
node scripts/edition-coverage.mjs
node scripts/build-legacy-redirect.mjs
node scripts/release-gate.mjs --main
node scripts/audit-provisional-batch.mjs
```

The first command builds the Worker asset directory. The second tests access and authentication. The edition coverage command verifies all imported book files and their verse-number alignment, then writes `data/edition-coverage.json`. The legacy redirect build writes `dist-legacy/`. The last two commands validate the published chapter evidence and provisional batch from the repository root; they do not replace independent editorial review.

To rebuild language data after changing the mixed reader corpus or licensed source archives, run `node scripts/export-reader-corpus.mjs`, then `python merge_bible_versions.py` with Python 3.13 or another compatible Python 3 installation. The merger takes the local VPL archives in `data/raw/` by default; `--base`, `--yoruba`, `--german`, `--hebrew-ot`, `--hebrew-nt`, and `--output` accept other paths. Its output is `data/adigunbible_master.json`, `data/version-coverage.json`, and 66 `data/books/*.json` files. It imports only chapters whose numbered verse sets match the reader, recording mismatches for review. No UI source code contains generated translations.

Deployment is defined in `.github/workflows/pages.yml`: pull requests run the editorial and product checks; pushes to `main` build and deploy the active Cloudflare Worker. The legacy GitHub Pages redirect runs only when Pages is enabled for the repository. `wrangler.toml` defines the Worker route and asset binding. Secrets belong in the deployment environment, never in this repository.

## Editorial status and rules

`AGENTS.md` and `adigun bibel global prompt.md` define the canonical voice and release process. `release-evidence/owner-provisional-batch.json` identifies the owner-authorized provisional chapters and the reviews still pending. `release-evidence/migrated-chapters.json` records the audited migrated chapter scripts. The chapter working drafts and gate notes are editorial records, not current release-status summaries.

The saved `bible.zip` is a local English source reference cited by chapter records and drafting tools. It is not part of the Worker asset build. The floating selector offers **15 choices**: the original AdigunBible mix, its provisional original Gen Z and Pidgin versions, the distinct Adigun-AiBible Adigun Edition, Yoruba, Hebrew, three named German editions, and named French, Spanish, Hausa, Igbo, Arabic, and English editions. The Adigun Edition has text for **31,048 / 31,102** reader verses; Romans 14 and 16 have different verse-number sets and four other aligned verses have empty source text, so those references fall back to the mix. Yoruba covers **30,514 / 31,102**; German Luther 1912 covers **31,102 / 31,102**; Hebrew covers **28,014 / 31,102**. The candidate Gen Z and Pidgin versions each cover **3,403 / 31,102** verses. Other named editions are imported by their exact edition ID, so German editions and the two different Gen Z texts remain separate. Any missing selected text safely falls back to the original mixed verse. Selecting several available editions displays their full texts in the same verse; the aligned Genesis language pilot keeps its segment-level code-switching. The selector shows chapter coverage. See `data/edition-coverage.json`, `data/SOURCES.md`, and the reader's source-rights page for exact coverage, licenses, and alignment limits.

### Interface preferences

View settings on the overview and reading Studio provides English, German, Yoruba and Nigerian Pidgin common interface controls and a persistent light/dark theme. These preferences stay separate from the named Scripture edition selector and do not translate or rewrite verse wording. The original reader theme button shares the preference. Search chapter focuses the existing current-chapter text filter; Account opens the existing product sign-in route. The secondary canvas view can search its three existing Scripture samples and opens the actual sample through its original passage selector. No account or trial is simulated in browser storage.
