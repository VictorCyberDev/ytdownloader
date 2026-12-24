# MIZELO project status

Last updated: 2026-12-23

## Repository and safety state
- Repository: VictorCyberDev/ytdownloader.
- Active work branch: feat/mizelo-foundation.
- Product code and research documents remain isolated on the feature branch.
- No merge to main, deployment, domain purchase, DNS change or Providia production write was performed.
- Providia Supabase inspection was read-only.

## Workstream status

| Workstream | Status | Evidence / remaining work |
|---|---|---|
| Engineering CI | VERIFIED | GitHub Actions run 51236186139 passed dependency audit, TypeScript, production build and browser E2E. |
| Preview URL cleanup / JPEG background | CI-VERIFIED | Changes and tests included in the passing run. Broader browser/device and edge-case coverage remains. |
| ZIP and duplicate filenames | TESTED | Earlier Playwright run verified ZIP entries and duplicate-name handling. |
| Full privacy verification | NOT COMPLETE | Need comprehensive request-body, query, beacon, third-party request, browser storage and production network audit. |
| Competitor public UI audit | COMPLETE FOR INITIAL SET | Appliory, UploadFixer, OlivEZ, Scholar2Go inspected at public interface level. |
| Expanded competitive landscape | DESK RESEARCH COMPLETE | Foundant, Submittable, AwardSpring, Tactiv, SurveyMonkey Apply, Cloudinary, ImageKit, Photoroom and Claid reviewed from public product/pricing material. Full account/file/checkout benchmarking not done. |
| Providia funnel baseline | MEASURED WITH LIMITATIONS | Read-only Supabase snapshot documented. Event attribution and identity reconciliation are incomplete. |
| Applicant interviews | 0/10 | Need opt-in recruitment and real interviews. |
| Organization interviews | 0/5 | Five invitations sent; awaiting responses. |
| Concierge pilot | NOT STARTED | Must be justified by interview evidence and participant consent. |
| Commercial decision | HOLD / NO-GO FOR FURTHER FEATURE INVESTMENT | No validated unmet need, repeat behaviour, partner commitment or willingness-to-pay evidence yet. Reassess after interviews and pilot. |
| Brand, UX, SEO, monetization roadmap | DEFERRED | Finalize only after commercial gate. |
| Deployment | NOT STARTED | No production launch authorized. |

## CI evidence
GitHub Actions run 51236186139 completed successfully. The quality job passed dependency audit, TypeScript, production build and browser end-to-end tests:
https://github.com/VictorCyberDev/ytdownloader/actions/runs/51236186139

This is a verified CI baseline, not a complete production acceptance or privacy certification.

## Providia funnel snapshot — 2026-12-23
- 299 registered profiles; 38 created in the last 30 days.
- 528 opportunity cycles: 257 marked live, 187 expired, 62 closed, 20 archived, 2 rejected.
- Of the 257 live cycles, 177 were marked verified/unchanged and 80 source-confirmed with unknown change state.
- 516 opportunity source records; 510 active; 258 checked in the last 30 days.
- Last 30 days: 1,495 analytics visitor IDs, 1,598 sessions, 2,484 page-view events.
- Product journey stream: 13 application-start events, 15 vault-add events, 6 official scholarship clicks, 2 save events. These are event counts/anonymous IDs, not confirmed unique active applicants.
- SEO aggregate through 2026-12-20: 344 organic sessions, 8 attributed signups. ChatGPT referral aggregate: 109 sessions, 7 attributed signups.
- Applications table had zero rows; dedicated growth_events had one event in 90 days. Current active application funnel cannot be reliably calculated.
- GSC property metrics unavailable because connected GSC account returned subscription_required.

See docs/PROVIDIA_ACTIVE_FUNNEL_AUDIT.md for caveats and detailed tables.

## Competitive conclusions
- Appliory covers multi-document checklists, technical validation, readiness and ZIP export.
- UploadFixer offers source-linked technical presets and image/PDF correction.
- OlivEZ includes paste/screenshot-based requirements intake.
- Scholar2Go positions a broad scholarship discovery/readiness/application journey.
- Provider-side administration is mature: Foundant, Submittable, AwardSpring, Tactiv and SurveyMonkey Apply.
- General image processing is commoditized by Cloudinary, ImageKit, Photoroom and Claid.
- A possible applicant-owned, cross-portal execution layer with evidence provenance remains a hypothesis only.

See:
- docs/HANDS_ON_COMPETITOR_AUDIT.md
- docs/EXPANDED_COMPETITOR_LANDSCAPE.md

## Recruitment
Five tailored organization interview invitations were sent on 2026-12-23 from the connected Gmail account:
- UNILAG Student Affairs
- HALI Access Network
- i-Scholar Initiative
- ScholAfrik
- Rex Mafiana Foundation

No responses or completed interviews have yet been recorded. Applicant contact details have not been extracted or shared. Applicant recruitment must use an authorized Providia communication channel and explicit opt-in.

See docs/RECRUITMENT_PIPELINE.md.

## Commercial decision gate
Current decision: HOLD / NO-GO for additional feature investment, public launch or paid acquisition until evidence is collected. This is not a permanent rejection; it is a stop-investment decision under uncertainty.

Reconsider only when:
1. Ten applicants have been interviewed and recent real application workflows observed.
2. Five organizations/partners have been interviewed.
3. At least one repeated, high-cost unmet problem is demonstrated beyond existing tools.
4. A concierge pilot shows real applicant progress and repeat use, not just positive feedback.
5. At least one distribution partner commits to a repeatable introduction/channel.
6. Willingness to pay or another credible economic buyer is evidenced.
7. Privacy, source accuracy and operational support costs are acceptable.

Only after those gates should branding, UX, SEO, monetization and implementation scope be finalized.

## Reporting standard
- IMPLEMENTED = code or documentation exists.
- TESTED = a test was run.
- VERIFIED = acceptance evidence passed.
- RESEARCHED = public sources or interfaces inspected.
- VALIDATED = real target users/partners demonstrated the behaviour or commitment.
Do not promote status without evidence.


## Execution continuation update — 2026-12-24

### Repository verification
- Confirmed the feature branch exists: `feat/mizelo-foundation`.
- Confirmed `main` also exists. No open pull request was returned by the connected GitHub search at this check.
- Re-read the current README, package manifest, application page, image Worker, Playwright suite, CI workflow, testing checklist, strategic decision and interview plan.
- The README confirms the product remains an early implementation slice; resizing, cropping, before/after preview, institutional presets, full browser compatibility, privacy verification and SEO pages are outstanding.

### New engineering changes
- Commit `d2253da91bc0075ea93d94fac277777b90e21399`: defer individual and ZIP download object-URL revocation rather than revoking synchronously after the click.
- Commit `e334a0407be1bdb4b42bdb98dc73d3e788310d80`: strengthen the privacy E2E test to inspect outgoing request URLs and bodies for image signatures, fixture bytes and filename leakage, and detect WebSocket connections.
- Commit `5c63f19fa35300c62d6968b0f77ffae5f2df6010`: add a browser test for deferred download object-URL cleanup.
- CI run 51636409103 (run #47) was observed in progress. Dependency audit, TypeScript and production build steps had passed; Chromium installation and browser tests were not yet complete at the time of this update. Do not call this run passed until its final conclusion is checked.
- The strengthened privacy test is still a bounded browser test, not a formal guarantee against every possible browser channel or third-party behavior.

### New market evidence
- Added `docs/COMPETITIVE_EVIDENCE_UPDATE_2026-12-24.md` after identifying additional competitors: DocuFix, FitThatPic, ResizerDoc, ReadyToSubmit, DocPixEdit, FitMyFile, Visa Resizer and FormPrep.
- The additional evidence makes the standalone image utility and generic application-checker theses less attractive. Strategy C remains a hypothesis, not a validated winner.

### Human validation blockers
- Applicant interviews remain 0/10.
- Organization interviews remain 0/5; five invitations were previously sent and no replies/interviews were recorded in the last verified snapshot.
- No participant response, interview or pilot is fabricated.
- Applicant recruitment requires an authorized, consent-appropriate channel and opt-in. The current evidence does not establish which Providia audience contacts are eligible for research invitations, so no bulk applicant invitation was sent.

### Current decision and scope
- Maintain HOLD / NO-GO for broad feature expansion and public launch pending real applicant/partner evidence.
- No merge to main, production deployment, DNS change, paid service, or Providia production write was performed.
- Immediate independent work continues on engineering correctness, competitor evidence, interview logistics and a pilot-ready protocol. Product UX, brand lock, SEO scale-out and monetization remain gated by validation.


## Product engineering continuation — 2026-12-24

### Implemented on `feat/mizelo-foundation`
- Added optional maximum width/height controls to the workspace.
- Worker scales images down proportionally to fit both bounds, does not upscale, and reports actual output dimensions.
- Added original/prepared thumbnail previews for completed jobs.
- Preview object URLs are tracked and released when a job is removed, the queue is cleared, or the page unmounts.
- Added E2E coverage for resize dimensions, output preview rendering and preview URL cleanup.
- Updated README, product requirements, known limitations and user guide.
- Added `docs/TESTER_GUIDE.md` with a controlled test sequence and safe-data rules.

### Verification status
- Prior CI run 51636409103 passed the complete quality job (dependency audit, typecheck, production build, browser E2E and evidence upload).
- New feature CI run 51637141040 completed successfully: dependency audit, TypeScript check, production build, Chromium installation, browser E2E tests and evidence upload all passed. The resize and preview changes are CI-verified in Chromium; this does not substitute for manual usability or cross-browser testing.
- No Firefox/Safari/iOS/Android cross-browser acceptance, accessibility audit, formal privacy audit, real-world participant testing or production deployment has been completed.

### Tester-readiness status
- Controlled internal testing is the next gate after the current CI run succeeds.
- The tester guide is available at `docs/TESTER_GUIDE.md`.
- Do not ask testers to upload identity documents, passport/visa photos, student records or other sensitive files. Use synthetic/non-sensitive samples.
- MIZELO remains a working name; it is not trademark-cleared.
- No main-branch merge or production deployment was performed.


### Additional image operations — 2026-12-24
- Added optional center-crop ratios: 1:1, 4:3, 3:2 and 16:9. The crop is centered, and the prepared preview shows the resulting composition.
- Crop occurs before bounded resizing; maximum dimensions are applied to the cropped image and the output is never enlarged.
- Added a Playwright E2E case that checks a square fixture becomes 2 × 1 under a 16:9 center crop.
- CI run 51637396653 is running against the current crop implementation and updated tester guide. Do not claim crop acceptance until the browser test passes.


## Engineering continuation — 2026-12-24 (custom requirements + browser matrix)

### Implemented on `feat/mizelo-foundation`
- Added `app/components/requirements-check.tsx` and integrated it into the preparation workspace.
- Users can enter custom maximum file size, minimum/maximum width and height, and required output format.
- Validation evaluates the actual exported Blob byte count, MIME type and measured output dimensions for each completed image.
- Each rule reports Passed, Needs attention or Not assessed. No institutional preset is represented as official or verified.
- Explicitly discloses that DPI, image content, identity, background suitability and portal acceptance are not assessed.
- Added an E2E test for a passing size/format and a failing minimum-width rule.
- Added Firefox and WebKit Playwright projects and CI browser installation. Added a real Worker-processing smoke test for both desktop engines.

### Commits
- `85e789ba02c524c23d63a9bf99fc14517b0ce319` — custom requirements validation component.
- `6491147ddb29ca32dbf79d06201a4716e5ee534f` — integrate validator into workspace.
- `a575906fbd191b3b045d863e443afd5392ddc1ef` — requirements validation E2E test.
- `f9bad9d61cd6bbf996defbfc110df947c207b0a6` — Firefox/WebKit Playwright projects.
- `560876239cd8c16f053330797f8e65032ebf0159` — install Firefox/WebKit in CI.
- `418c5ae7aa6ec20bb6f8f5b04d4eac2581a63216` — cross-browser Worker smoke test.
- `2101c51cf73072ef14baa735c4c5777787937bc9` — requirements scope documentation.
- `ae13642c0fdffc19a325d90524ef6fca0086b150` — acceptance checklist update.

### CI status at time of this update
- New CI runs are executing for the feature branch. The latest test commit has not yet received a final result in this status update.
- Prior Chromium CI run `51637486820` passed at commit `2cc5f527616f1284e0614d6a9e30834d760ccf7b`; it predates the new custom validator and Firefox/WebKit coverage.
- Do not promote the new validator or Firefox/WebKit compatibility to VERIFIED until the latest run passes and artifacts are reviewed.

### Still outstanding
- Manual testing on physical iOS and Android devices.
- Firefox/WebKit run result and failure remediation, if any.
- Drag/drop, malformed/incorrect MIME, JPEG/WebP/PNG matrix, failure recovery, memory and ZIP boundary acceptance.
- Interactive crop positioning (current crop is centered preset crop, not a draggable crop editor).
- DPI metadata support and independently validated official requirements library.
- Network-level privacy review of the deployed build, accessibility audit and Lighthouse/Core Web Vitals from a real preview.
- SEO tool routes and content pages; no rankings or traffic claims.
- Human validation interviews and product-market evidence.
- Hosted preview and release approval.

### Release state
The branch and PR remain unmerged. No deployment, domain/DNS changes, production release or paid infrastructure was performed. The project is not yet a production-ready public product.


## Delivery checkpoint — 2026-12-24

- Latest complete CI run: `51656931941`, commit `21b079b622bd6056ba2d9fc59ca422e0744df8b7`. Dependency audit, TypeScript, production build, Playwright browser installation, browser E2E and evidence upload all passed. The Playwright project matrix includes Chromium desktop, Pixel 7 Chromium, Firefox and WebKit. This is automated emulation/engine coverage, not physical-device acceptance.
- Created a public static preview on Render from `feat/mizelo-foundation`: https://mizelo-preview.onrender.com. Service `srv-dcmo4p4ipgvc739rcs2g`; deployment `dep-dcmo4pcipgvc739rcsg0` is LIVE at commit `21b079b622bd6056ba2d9fc59ca422e0744df8b7`. Auto-deploy follows the feature branch. No custom domain or DNS change.
- PR #1 is open, draft and unmerged. No production branch merge.
- Do not claim physical iOS/Android QA, independent privacy certification, accessibility audit, or verified institutional acceptance.
- Remaining product scope: verified source-backed institutional rules library; interactive freehand crop (current preset crop is center-only); DPI/PPI metadata support; dedicated lossless PNG optimization; cancellation of the currently executing file (queue-level stop is not implemented); additional format/error/memory stress matrix; human usability interviews; privacy/network review of the live preview; accessibility and performance audit; SEO route implementation and search validation.


## Requirements reference and SEO expansion — 2026-12-24
- Added `/requirements/`, a source-linked reference page for selected UK, US and Canadian digital passport-photo workflows. It explicitly warns users not to run MIZELO's current re-encoding workflow for these use cases because the authorities require original/unaltered photos.
- Primary source register: `docs/REQUIREMENTS_SOURCE_REGISTER.md`. This is an evidence register, not an automated preset engine. A read-only original-file checker and versioned source database remain unimplemented.
- Search-intent page set now includes the eight tool pages plus the requirements reference. Sitemap includes nine URLs including homepage (10 after requirements page); preview robots disallows crawling and metadata is noindex until a production domain is configured.
- E2E coverage added for the official requirements page, its warning and source links. CI run for this final page/test update is pending.


## Read-only requirements checker — 2026-12-24
- Added `app/components/original-photo-checker.tsx` to `/requirements/`. It reads the selected original file's byte size, MIME type and decodable pixel dimensions in-browser without re-encoding or uploading it.
- Supports read-only machine checks for UK digital passport size and minimum dimensions; US online renewal file size and listed MIME formats (HEIC/HEIF dimension decoding may be unavailable); Canada online renewal JPEG format, byte range, pixel bounds and portrait 2:3 aspect ratio.
- UK file format is deliberately marked not assessed because the cited GOV.UK page does not specify one. US pixel dimensions are not checked because the cited source does not state a numeric dimension rule.
- Unedited-original status and photo-content requirements always remain NOT ASSESSED. File metadata cannot prove an image has not been edited; the checker cannot inspect face/head size, pose, background, lighting, photo age or acceptance.
- A focused Playwright test has been added. Final CI and redeploy are pending.


## Final checker acceptance — 2026-12-24
- CI run `51663979153` passed at commit `d7f3925d4800f55f38b23285dff8297e5a1af105`, including dependency audit, TypeScript, production build, Chromium/Firefox/WebKit browser installation, Playwright E2E and evidence upload. This includes the read-only checker test, requirements source page and SEO route tests.
- The Render preview was subsequently deployed at commit `0cbedb71624ab7946af5384ca1bf6a94c264b96c` and is LIVE. The live requirements page HTML was inspected and the read-only checker is present.
- Preview robots.txt disallows crawling; sitemap.xml contains the intended static routes. Search indexing remains disabled until a production domain is configured.
