# Privacy and security

Status: intended architecture documented; verification pending.

## Data-minimization design
- No user account in MVP.
- No server-side image upload endpoint.
- No cloud image storage.
- No image-content analytics.
- No original filenames sent to analytics.
- No EXIF GPS collection.
- No image pixels or document contents collected.

## Current code-level safeguards
- Restrict accepted MIME types to JPEG, PNG and WebP.
- Check basic file signatures before processing.
- Apply a per-file byte ceiling and queue cap.
- Decode in a dedicated Worker.
- Generate downloads locally.
- Use object URLs for local previews.
- Avoid running uploaded content as executable code.

## Security and privacy tests required
1. Run production build in Chromium.
2. Intercept every outgoing request.
3. Inspect request bodies and headers during file selection, processing, preview, download and ZIP creation.
4. Confirm image bytes and EXIF do not leave the browser.
5. Inspect all third-party scripts and network calls.
6. Test malformed files, incorrect MIME and large dimensions.
7. Verify object URL cleanup and memory behavior.
8. Verify no filenames or file metadata enter analytics.
9. Publish a precise privacy notice based on observed behavior.

## Claim policy
Do not state "100% private" or "nothing leaves your device" until network-level tests pass on the deployed build and all third-party requests are documented. The application currently has no image-processing API, but this alone is not sufficient proof.
