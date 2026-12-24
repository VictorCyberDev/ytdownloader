# Product requirements — MVP

Status: initial scope defined; acceptance not yet verified.

## Primary workflow
1. Choose task.
2. Select one or more supported images.
3. Set a maximum output byte size and output format.
4. Process locally.
5. Inspect actual output metadata and status.
6. Download one or all successful outputs.

## MVP functional scope
### Compression
- Maximum target in KB, with 1 KB = 1024 bytes.
- Quick limits: 20, 50, 100 and 200 KB.
- Custom maximum limit.
- Quality preference.
- Optional maximum width and height with aspect-ratio preservation; no upscaling.
- Optional center crop to 1:1, 4:3, 3:2 and 16:9 ratios.
- Original and prepared preview thumbnails.
- Actual output byte measurement.
- Explicit failure when a target is not achieved.

### Conversion
- JPEG, PNG and WebP input/output where browser encoding is supported.
- Confirm actual output MIME type.
- Explain that JPEG cannot preserve transparency.
- Defer HEIC/HEIF, AVIF, GIF, TIFF, RAW and SVG.

### Batch
- Up to 30 files in initial UI.
- Per-file validation and status.
- Sequential processing in one Worker.
- Individual download.
- ZIP export.
- Individual failure does not stop later files.

### Privacy
- No account.
- No server-side image upload.
- No analytics until consent and event policy exist.
- Network interception is required before privacy verification.

## Current slice implemented
- JPEG/PNG/WebP file selection and drag/drop.
- Basic MIME, file-size and signature checks.
- Target size input and quick buttons.
- JPEG/PNG/WebP output selection.
- Worker-based image decode/encode.
- Actual Blob byte measurement.
- Sequential batch processing.
- Individual and ZIP download.

## Requirements validation (implemented; CI pending)
- Custom user-entered technical rules for maximum bytes, minimum/maximum width and height, and required output format.
- Per-file Passed / Needs attention / Not assessed outcomes based on actual exported Blob bytes, MIME type and output dimensions.
- Explicit disclaimer: DPI, image content, identity, photo background suitability and portal acceptance are not assessed.
- No unverified institutional presets are shown as official.

## Not yet implemented
- Interactive crop positioning and a draggable crop frame.
- Verified institutional presets.
- DPI metadata.
- Dedicated lossless PNG optimization.
- Progress and cancellation.
- Retry control.
- Full error/empty states and mobile QA.
- Search landing page library.

## Non-goals
- Guarantee acceptance by any institution.
- AI photo retouching or background replacement.
- Cloud storage or account features.
- Payment system or paid plans.
