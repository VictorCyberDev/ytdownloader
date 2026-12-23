# Testing and acceptance

Status: IN PROGRESS. Playwright E2E suite is running against the production static export. The first browser run exposed an invalid 1×1 PNG fixture (Chromium could not decode it); the fixture has been replaced with a generated CRC-checked 2×2 RGBA PNG. Rerun pending.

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
- [ ] Add files via picker.
- [ ] Add files via drag and drop.
- [ ] Enforce queue limit without leaking object URLs.
- [ ] Enforce per-file byte limit.
- [ ] Reject mismatched file signatures.
- [ ] Process a generated valid PNG fixture to a real JPEG output.\n- [ ] Process a single JPEG to a real output.
- [ ] Process PNG and WebP to supported output formats.
- [ ] Measure exact output bytes.
- [ ] Never label an over-limit file as passed.
- [ ] Handle impossible PNG size targets honestly.
- [ ] Handle unsupported browser encoders.
- [ ] Batch processing continues after an individual failure.
- [ ] Remove file and clear queue.
- [ ] Download individual output.
- [ ] ZIP contains every completed output and no failed inputs.
- [ ] Duplicate input names create unique ZIP entry names.
- [ ] ZIP size guard prevents unsafe in-browser memory use.
- [ ] Worker crash is surfaced and file can be retried.
- [ ] Test filenames with Unicode, spaces and duplicate base names.
- [ ] Verify alpha-to-JPEG background behavior.
- [ ] Verify output can be decoded by independent tools.

## Browser and privacy acceptance
- [ ] Chromium desktop.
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
- [ ] CI typecheck passes.
- [ ] CI production build passes.
- [ ] Static export contains expected route HTML.
- [ ] Lighthouse report captured from a real deployment.
- [ ] Keyboard and screen-reader QA.
- [ ] No broken mobile layout at 320, 375, 768, 1024 and 1440 CSS px.

No item may be marked TESTED or VERIFIED until evidence is attached to the relevant PR or recorded here.
