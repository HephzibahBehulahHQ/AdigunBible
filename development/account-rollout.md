# Account rollout · review batch, not a completed release

Owner requested the cross-product account/login/private-saving specification stored in hallo. This implementation is product-local; hallo is not a runtime dependency. Native Scripture, editions, editorial status and cinematic content are unchanged.

## Concrete changes

- Compact same-origin account dialog uses the actual server forms and HttpOnly challenge. Reopening retains an active code challenge rather than requesting another email. Provider Retry-After is preserved when supplied; limits remain intact.
- Login can seal the verified stable provider userID/access token in a scoped HttpOnly cookie. Compact encoding is capped below 3,800 bytes; oversized/missing identity data does not mint a private workspace identity. Reader legacy sessions remain separately scoped, rather than inheriting guest work.
- Private account/project/profile API revalidates the provider identity, enforces same-origin mutations, constrains stable owner/product fields and uses product-specific RLS tables. Profile images have bounded allowed data-image formats. No provider token is returned to the browser or written to local storage.
- Requests are streamed with a hard byte limit and cancellation. Native study payloads require `adigunbible-study-v1` and saved verse references. Updates require expected revision; conflicting saves do not silently overwrite.
- Native saved verses are namespaced by user (or guest/legacy session). Existing unassigned `adigun-saved` data is retained in quarantine; no app preview/import/export is offered without verified ownership. Downloads are actual JSON study files. Account changes invalidate previous-reader UI.
- Profile/cloud controls are unavailable until configured. They do not report browser saving as cloud saving. Cloud/profile APIs and interface exist, but the migration and enablement are not applied by this batch.

## Database/configuration review needed

Review `supabase/migrations/20261220093000_adigunbible_private_workspace.sql` centrally before applying to the owning Supabase project. It references the existing product membership function and creates only product-specific project/profile tables and helper functions. Existing password activation functions are unchanged. After migration, verify RLS with two real owner-approved accounts before setting **PRIVATE_PROJECTS_ENABLED=true** on the product Worker. Do not enable this on the preview account prefix against production tables; use isolated staging first.

Provider user identity is rechecked on API requests. The existing reader session remains bounded to its original hour. A sealed identity token can expire earlier; API access then requires sign-in again. No universal SSO or refresh behaviour is invented.

## Validation / pending gates

40 Node tests passed after the final renderer transform and rebuild. Actual isolated PostgreSQL owner/product/membership RLS, A/B direct IDs/CRUD/profile, native payload schema, revision predicates and anonymous denial checks also passed. New tests include bounded streaming, cookie limits, native payload schema, revision preconditions, provider revocation/subject mismatch, account namespaces, explicit legacy import preservation and OTP resume/retry evidence. These are controlled synthetic provider tests, not real email delivery or live two-user privacy acceptance.

The local browser harness uses synthetic provider responses only. After correcting selectors for the native cinematic Preferences dialog, eight browser checks passed on the actual mobile account popup across all four interface locales, with close/reopen, iframe Escape and one email request after verification-page reload. This exposed and fixed a real POST-resubmission issue: successful code requests now use Post/Redirect/Get. The screenshot is evidence/account-rollout/compact-mobile.png. The backend/profile availability gate remains off. Complete original release checks, reviewed source fingerprint, live delivery/recovery and two-real-account cloud/ownership checks remain pending. New account/profile strings have four-locale UI mappings but still need full native-speaker review; recovery is not implemented in the existing backend and remains an explicit missing feature.

No shared database, provider quotas, live accounts or mail were changed. No deployment authorised by passing unit tests alone. Existing release gates remain in force. Remaining assigned products (AiBible/GTA/FIFA) are read-only until this product is complete or root reassigns sequencing. FIFA requires coordination with its active owner before edits.

Publisher safety: the existing Worker publish job lacked concurrency and main-head verification. This batch adds a product-specific non-cancelling publishing lock and fresh-main guards before Worker and legacy publication. Before any merge, recheck latest main, all open PR changed files and active/queued publishers, and coordinate the release window with root. No force-push or overlapping publisher is allowed.

## New bounded review policy

The original 18 December frontend-only authority is retained unchanged and cannot approve account changes. A separate `scripts/account-reviewed-release.mjs` policy and `development/account-reviewed-release.json` record require the current 20 December delegated instruction, root approval, a full tracked-source fingerprint, exact allowed changed paths against the reviewed base, the unchanged original thirteen pending gates, explicit private-cloud OFF in production and preview, and no migration activation/live-privacy certification. The record is initially **pending** for root review. This does not mark the complete product finished. New tests reject old authority, wrong instruction, Scripture/other-product changes, changed source, cloud activation and relabelled pending gates.

Cache audit: no service worker registration or CacheStorage use is present in the owned studio/UI/reader/build/Worker sources. Unknown service-worker routes are not served. Private API and authenticated HTML explicitly return browser and Cloudflare CDN no-store directives. Native device bookmarks remain scoped by stable owner and never become cloud merely because a user signs in.

BFCache/foreground defence: pageshow, focus and visibility events revalidate the active-owner marker, in addition to cross-tab storage events. Stale bookmark key access fails closed before writes; old reader requests are stopped and its surface invalidated. Existing owner drafts remain stored. A blocked storage channel shows a truthful unavailable state without deleting data or looping reloads. This is a UI/session boundary defence, not a promise of zero-frame OS/BFCache paint confidentiality.

## Mandatory owner privacy tightening: quarantine

Unknown legacy `adigun-saved` and old generic guest drafts are retained but no longer previewed, imported or exported by the app. A confirmation alone does not establish ownership. While server-backed provenance recovery is unfinished, each new guest page receives its own empty ephemeral page namespace; it cannot reopen an earlier guest page or the old shared guest bucket. The existing signed four-minute lease is unchanged and is not reset by page namespaces. Guest work can be downloaded from its creating page; retained earlier drafts await verified recovery. Different guest pages share only a non-private guest account-state marker, avoiding reload ping-pong while keeping draft keys separate. Verified users retain their own stable-user namespace; B cannot use an import button to read A. This is a conservative temporary limitation, not a claim that verified guest-draft recovery is already implemented.

## Canonical standard adoption · 20 December 2026 v1

Development reference: [HB account, saving and shared-computer isolation standard](https://github.com/HephzibahBehulahHQ/HephzibahBehulahHQ-Brand-Rules/blob/main/global-accounts-and-trials/account-and-saving-standard.md), Brand Rules main `41f8dcc`, version 1. This is a repository note only; no runtime/build fetch or dependency is introduced.

| Requirement | Current checked scope / remaining work |
|---|---|
| Compact account, challenge resume, separate registration/sign-in | Deployed bounded source, fixture/provider and live fetched-byte rendering checks. Real provider end-to-end account/recovery acceptance remains pending. |
| Named project Save, Rename, separate copy and explicit destinations | Larger source-only followup under development; not claimed implemented by this quarantine patch. Individual verse bookmarks do not trigger project naming. |
| Stable-owner device scope, stale-state invalidation, BFCache/foreground checks | Implemented and unit-tested; complete same-browser A→B→A hosted acceptance still pending. |
| Unknown legacy/shared-guest recovery | This patch removes app import/preview/export paths and retains the original bytes. New guest pages never load an old generic/previous-page bucket. Verified provenance recovery is not available yet. |
| Server ownership and private cloud/profile | Namespaced implementation and isolated PostgreSQL tests exist; new storage remains disabled and migration/real two-account hosted verification remain pending. |
| Four locales, themes and accessible popup | Local and verified-HTTPS-fetched live-byte rendering checked; full translations, recovery and all save-modal acceptance remain pending. |
| Trial and publication | Existing signed 240,000 ms lease unchanged; no reset from page namespaces. Normal serial/stale-main publisher and exact source review remain mandatory. |

No production privacy completion is inferred from this partial adoption record. Downloaded files are not browser device storage; explicit OS-selected files are outside app automatic-recovery ownership. Saved unknown data is not deleted to satisfy tests.

## Fresh authority and account epoch

The loaded reader now conceals its private surface and withholds private storage keys until a fresh same-origin account response confirms the expected stable user, server-validated signed-session nonce and unexpired identity deadline. Account endpoints return only this non-secret epoch/expiry metadata, never provider tokens. Page hide cancels/fences pending verification; page show, focus and visibility resume revalidate. Expiry conceals private work, while network failure stays fail-closed without deleting drafts. A separate local epoch records transitions, so missed B events cannot make an old A response valid after A→B→A. Cross-tab records invalidate only; they never grant authority. Guest pages remain separate under one unchanged signed guest lease, not a new trial. Actual provider/hosted session revocation and two-account acceptance remain pending; this does not assert instantaneous provider-wide revocation detection.

### Native reader browser isolation proof (20 December)

The actual built reader and Worker passed 13 same-browser checks against a synthetic provider: verified A saves, signs out, B cannot see A or quarantined legacy drafts, B saves, then verified A restores only its own saved verses. Three OTP requests reached the synthetic provider only. The fixture decodes URL-encoded asset paths and exercises actual signed cookies and fresh identity epochs. This is integration evidence, not hosted two-account privacy certification. New cloud remains OFF and the migration is unapplied.

### Named study projects and verified product-session follow-up

Adopts the20December v1 account-and-saving standard, as product-local source only. Ordinary verse bookmarks stay free, direct interactions. Manual Study projects/Ctrl+S requests a meaningful name, with **Save in this browser**, private cloud (disabled until installed/verified), and one native file action. Supporting browsers use `showSaveFilePicker` from the gesture; others show **Download a file** and explain browser download settings. Native cancellation does not write browser/cloud data. Existing projects offer revision-safe rename and a separately named copy. JSON is the actual validated study-project format, not a purported computer save in localStorage. Guest pages can download their own current work, with browser persistence disabled until verified provenance recovery exists.

The account page now installs fresh owner/session lifecycle protection before the cloud-unavailable branch, clears private image/file state, and conceals private content on suspension. The same guard protects the study dialog. Profile and project requests reject stale owners; no unknown legacy adoption exists.

An additive1030 SQL proposal reuses the existing product password helper and activation proof, checks fresh OTP AMR, confirmed matching user, live provider session, expiry and product binding, and prevents revoked binding reactivation. Root must apply the generated `supabase/deploy/adigunbible-private-workspace-atomic.sql` as one transaction, never the older workspace migration alone. Original0930 migration is preserved. The atomic bundle revokes unsafe inherited grants before explicit minimal grants; disposable actual PostgreSQL tests cover A/B CRUD, missing binding, wrong proof/password/email, stale OTP, provider/product revocation, expired JWT, unsafe default privileges and TRUNCATE denial. No new secret, provider setting, SQL application or cloud activation was performed here. Both flags remain false. Hosted two-account privacy, profile/cloud activation and password recovery acceptance remain pending centrally.

Root schema receipt (20December): root independently reran PostgreSQL fixtures and installed the exact atomic bundle SHA256 `8bada1c1a5569391da38b31dcce7e5e055855b4ca7fdedc069f2e74d739cf64d` in project `vnckoocsookbaqalybje`, migration `20261220103348_adigunbible_verified_private_workspace`. Hosted verification confirmed owner/session policies and denied authenticated TRUNCATE/session-table reads and anonymous reads. Do not replay. Feature activation remains distinct; both cloud flags are still false. The separate1040 fresh-OTP recovery proposal remains unapplied pending root review: it changes only the verified member's password, revokes all owner product-session bindings and returns to a separate sign-in. No new secret was added. The new source authority records the existing schema receipt rather than claiming the migration is still unapplied.
Root recovery receipt: exact1040 body SHA256 `bcfa92496a8c0adbb86a1cfdcf9566c8da7fe1003ee550c4681107f078c74aeb` installed centrally as `20261220103900_adigunbible_password_recovery` on `vnckoocsookbaqalybje`. Anonymous EXECUTE is false and authenticated EXECUTE true; no real user was invoked. Do not replay. This supersedes the earlier unapplied status; actual email/recovery acceptance remains pending.
