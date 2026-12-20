# Account rollout · review batch, not a completed release

Owner requested the cross-product account/login/private-saving specification stored in hallo. This implementation is product-local; hallo is not a runtime dependency. Native Scripture, editions, editorial status and cinematic content are unchanged.

## Concrete changes

- Compact same-origin account dialog uses the actual server forms and HttpOnly challenge. Reopening retains an active code challenge rather than requesting another email. Provider Retry-After is preserved when supplied; limits remain intact.
- Login can seal the verified stable provider userID/access token in a scoped HttpOnly cookie. Compact encoding is capped below 3,800 bytes; oversized/missing identity data does not mint a private workspace identity. Reader legacy sessions remain separately scoped, rather than inheriting guest work.
- Private account/project/profile API revalidates the provider identity, enforces same-origin mutations, constrains stable owner/product fields and uses product-specific RLS tables. Profile images have bounded allowed data-image formats. No provider token is returned to the browser or written to local storage.
- Requests are streamed with a hard byte limit and cancellation. Native study payloads require `adigunbible-study-v1` and saved verse references. Updates require expected revision; conflicting saves do not silently overwrite.
- Native saved verses are namespaced by user (or guest/legacy session). Existing unassigned `adigun-saved` data is retained, not automatically adopted. An explicit import action describes source and destination. Downloads are actual JSON study files. Account changes invalidate previous-reader UI.
- Profile/cloud controls are unavailable until configured. They do not report browser saving as cloud saving. Cloud/profile APIs and interface exist, but the migration and enablement are not applied by this batch.

## Database/configuration review needed

Review `supabase/migrations/20261220093000_adigunbible_private_workspace.sql` centrally before applying to the owning Supabase project. It references the existing product membership function and creates only product-specific project/profile tables and helper functions. Existing password activation functions are unchanged. After migration, verify RLS with two real owner-approved accounts before setting **PRIVATE_PROJECTS_ENABLED=true** on the product Worker. Do not enable this on the preview account prefix against production tables; use isolated staging first.

Provider user identity is rechecked on API requests. The existing reader session remains bounded to its original hour. A sealed identity token can expire earlier; API access then requires sign-in again. No universal SSO or refresh behaviour is invented.

## Validation / pending gates

40 Node tests passed after the final renderer transform and rebuild. Actual isolated PostgreSQL owner/product/membership RLS, A/B direct IDs/CRUD/profile, native payload schema, revision predicates and anonymous denial checks also passed. New tests include bounded streaming, cookie limits, native payload schema, revision preconditions, provider revocation/subject mismatch, account namespaces, explicit legacy import preservation and OTP resume/retry evidence. These are controlled synthetic provider tests, not real email delivery or live two-user privacy acceptance.

The local browser harness uses synthetic provider responses only. First attempt stopped on a hidden language selector inside the closed settings disclosure; test selector corrected. Browser evidence, final four-locale/mobile/focus checks, actual SQL isolation result, complete original release checks, reviewed source fingerprint, live account delivery/recovery and two-account ownership tests must be recorded before completion. New account/profile copy still needs complete four-locale review; recovery is not implemented in the existing backend and remains an explicit missing feature.

No shared database, provider quotas, live accounts or mail were changed. No deployment authorised by passing unit tests alone. Existing release gates remain in force. Remaining assigned products (AiBible/GTA/FIFA) are read-only until this product is complete or root reassigns sequencing. FIFA requires coordination with its active owner before edits.
