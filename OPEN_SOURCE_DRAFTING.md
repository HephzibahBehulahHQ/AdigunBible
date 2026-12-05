# Review-only open-source drafting

The default provider for **Draft standalone Bible versions** is a local CPU model: Qwen3-4B-Instruct-2507, using pinned Q4_K_M GGUF weights. No paid inference API or AI API token is needed. It runs inside the existing GitHub Actions runner, using the account's normal runner allowance.

The Apache-2.0 upstream model is https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507. The quantised distribution, immutable revision, file size and SHA-256 are pinned in `scripts/open-model.json`. Only model weights are downloaded; source verses and drafts are not sent to an inference service. The downloader and loader both verify the pinned file. Model weights are temporary runner files and are never uploaded as artifacts.

Run the workflow manually, choose **local**, select Pidgin or Gen Z, and set a book/chapter and bounded batch count. The default batch has two verses. Generated JSON must pass the existing verse-number, non-copying, emoji and mode checks. These are structural checks, not proof of theological accuracy or editorial quality. Every output remains `reviewStatus: pending` in an artifact for human review; this workflow cannot change the reader or approve a draft.

Cloudflare remains an optional provider. Selecting it still requires valid account-scoped Workers AI credentials; the local provider receives no Cloudflare secrets and does not use a Cloudflare environment.

Validation status: source/output guards and local-provider tests run without network access or model weights. A real pinned-model smoke run is required separately before claiming inference works. The current development workspace lacks disk space for the 2.5GB weights; the smoke run uses the GitHub-hosted runner instead. No generated Scripture is published by a test run.
