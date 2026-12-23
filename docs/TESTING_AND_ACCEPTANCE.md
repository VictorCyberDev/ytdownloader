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
- [ ] Firefox desktop.
- [ ] Safari desktop.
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
- [ ] Lighthouse report captured from a real deployment.
- [ ] Keyboard and screen-reader QA.
- [x] Mobile Chromium viewport test has no horizontal overflow.\n- [ ] Full responsive layout review at 320, 375, 768, 1024 and 1440 CSS px.

No item may be marked TESTED or VERIFIED until evidence is attached to the relevant PR or recorded here.
