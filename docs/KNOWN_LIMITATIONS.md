# Known limitations

Last updated: 2026-12-24

## Current code slice
- Latest feature-branch CI run 51656931941 passed dependency audit, TypeScript, production build, browser installation, E2E and evidence upload.
- A public Render preview is live at https://mizelo-preview.onrender.com; no custom domain or production deployment is configured.
- The working brand name MIZELO is not trademark-cleared.
- Compression, conversion, bounded resizing, center-crop presets, before/after previews and custom requirements checks are implemented and covered by the current CI run.
- Crop positioning is center-only; freehand/draggable crop is not implemented.
- No dedicated lossless PNG optimization.
- No full verified institution rules database or automatic update/revalidation pipeline.
- No DPI/PPI metadata writing or verification.
- Queue-level stop/cancellation of the current image is not implemented; no detailed per-file progress percentage.
- No image-size/quality guarantee for every input; impossible targets must fail.
- Playwright E2E passed in Chromium desktop, Pixel 7 Chromium emulation, Firefox and WebKit on CI.
- Live-preview network/privacy review has not yet been completed.
- No analytics, account system, payments or cloud storage.

## Compliance warning
Technical file validation does not establish official photo acceptability. Some authorities explicitly prohibit editing or re-encoding photographs. MIZELO must not advertise universal passport or visa compliance.


## Additional remaining work
- Source-verified institutional requirements catalogue with citations, versioning and revalidation dates.
- DPI/PPI metadata editing and verification.
- Dedicated lossless PNG optimization.
- Physical iOS/Android testing, low-memory testing, accessibility audit and Lighthouse/Core Web Vitals report.
- Full SEO page implementation and search-intent validation.
- Real user interviews and product-market evidence.


## Read-only checker limitations
- Only file size, MIME type, decoded pixel dimensions and (for Canada) aspect ratio are machine-checked.
- The checker cannot prove the file is unedited, inspect face/head dimensions, assess background, pose, lighting, photo age or guarantee acceptance.
- HEIC/HEIF dimension decoding depends on browser support. The US checker may mark dimensions not assessed.
