# Testing and acceptance

Status: TESTED — PARTIAL. At commit `0e13afe`, CI passed the dependency audit, TypeScript check, production static build and 3 active Playwright tests (3 project-filtered skips). Coverage: real PNG-to-JPEG processing, individual download, ZIP archive contents, duplicate-name handling, tested network-request checks and mobile no-horizontal-overflow.

## Required local commands
- `npm install`
- `npm run typecheck`
- `npm run build`

## File matrix
- JPEG small, large, portrait, landscape.
- PNG opaque, transparent, large.
- WebP.
- Tiny image and unusual aspect ratio.
- Corrupt file with valid extension.
- Valid file with incorrect extension/MIME.
- Unsupported format.
- EXIF orientation sample.
- Very large pixel dimensions within and above supported device limits.

## Functional acceptance
- [x] Add files via picker.
- [ ] Add files via drag and drop.
- [ ] Enforce queue limit without leaking object URLs.
- [ ] Enforce per-file byte limit.
- [ ] Reject mismatched file signatures.
- [x] Process a generated valid PNG fixture to a real JPEG output.
- [ ] Process a single JPEG to a real output.
- [ ] Process PNG and WebP to supported output formats.
- [ ] Measure exact output bytes.
- [ ] Never label an over-limit file as passed.
- [ ] Handle impossible PNG size targets honestly.
- [ ] Handle unsupported browser encoders.
- [ ] Batch processing continues after an individual failure.
- [ ] Remove file and clear queue.
- [x] Download individual output.
- [x] ZIP contains both completed outputs in the tested all-success batch.
- [x] ZIP archive contains valid output bytes and unique entries for duplicate input filenames.
- [x] Duplicate input names create unique ZIP entry names.
- [ ] ZIP size guard prevents unsafe in-browser memory use.
- [ ] Worker crash is surfaced and file can be retried.
- [ ] Test filenames with Unicode, spaces and duplicate base names.
- [ ] Verify alpha-to-JPEG background behavior.
- [ ] Verify output can be decoded by independent tools.

## Browser and privacy acceptance
- [x] Chromium desktop (CI).
- [x] Firefox desktop (CI run 51656931941).
- [x] WebKit desktop (CI run 51656931941; physical Safari still pending).
- [ ] Chrome Android.
- [ ] Safari iOS.
- [ ] Slow device and low-memory tests.
- [ ] Intercept all network requests.
- [ ] Confirm no image bytes or EXIF are transmitted.
- [ ] Confirm no analytics captures filenames or image metadata.
- [ ] Confirm object URLs are revoked after removal/clear.
- [ ] Confirm no unexpected console errors.

## Build acceptance
- [x] CI typecheck passes.
- [x] CI production build passes.
- [x] Static export generated the home route in CI.
- [ ] Lighthouse report captured from the live Render preview.
- [ ] Keyboard and screen-reader QA.
- [x] Mobile Chromium viewport test has no horizontal overflow.
- [ ] Full responsive layout review at 320, 375, 768, 1024 and 1440 CSS px.

No item may be marked TESTED or VERIFIED until evidence is attached to the relevant PR or recorded here.


## Phase 2 remediation test update — 2026-12-23
- Preview URL cleanup implementation is committed; focused removal test added. CI run 51236011646 passed dependency audit, typecheck and production build. Browser tests are pending final rerun.
- JPEG background color selector and Worker wiring are committed. The first pixel-output test failed because the Playwright test changed a controlled color input without React's native value setter; this was a test-driver issue, not yet proof of a product defect. The test now uses the native setter and asserts the controlled value before processing. Rerun 51236186139 is queued.
- Do not mark either remediation VERIFIED until the corrected browser run passes and artifacts are inspected.


## Requirements validation update — 2026-12-24
- Implemented `app/components/requirements-check.tsx`, integrated into the workspace. Users can enter their own maximum size, minimum/maximum pixel dimensions and required format; each completed export is checked using actual output metadata.
- Added an E2E acceptance case for passing size/format and a dimension attention result.
- Added Firefox and WebKit Playwright projects plus an actual image-worker smoke test for both browsers. CI installs all three desktop engines. This is coverage being introduced, not yet a verified compatibility claim; inspect the resulting run before promoting status.


## Cross-browser CI result — 2026-12-24
- CI run `51656931941` passed end-to-end at commit `21b079b622bd6056ba2d9fc59ca422e0744df8b7`.
- The job successfully completed dependency audit, typecheck, production build, Playwright browser installation, E2E and evidence upload.
- Playwright projects include desktop Chromium, Pixel 7 Chromium emulation, Firefox and WebKit. This does not replace physical iOS/Android or real Safari device testing.
- Render preview is live at https://mizelo-preview.onrender.com; privacy/network inspection and Lighthouse remain outstanding.


## Read-only requirements checker test — 2026-12-24
- Added an E2E test for the source-linked `/requirements/` page and read-only original photo metadata inspection.
- Test uploads a generated PNG fixture to the checker and verifies pixel-dimension and unedited-original status rows appear.
- CI run 51663890844 has completed dependency audit, typecheck, production build and browser installation; browser E2E is running. Do not mark this new test verified until it finishes.
