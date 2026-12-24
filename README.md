# MIZELO (working name)

A browser-first image preparation platform focused on measurable file requirements.

**Working promise:** Make your image fit the requirement.

**Brand status:** MIZELO is provisional. Public-web screening found similar existing brands (Mzelo and Mozello). Do not treat the name as cleared or publish it as final until trademark and domain checks are completed.

## Current product slice
- JPEG, PNG and WebP input.
- File picker and drag-and-drop.
- Maximum file-size targeting in KB (1 KB = 1024 bytes).
- JPEG, PNG and WebP output where browser encoders support it.
- Browser Worker image processing.
- Actual output byte measurement.
- Optional maximum width/height resizing with aspect-ratio preservation and no upscaling.
- Original/prepared thumbnail comparison in the queue.
- Batch queue with per-file status and retry after processing errors.
- Individual downloads and ZIP export.
- 30-file queue, 30 MB per-input cap, 40 MP/12,000 px decoded image guard, 100 MB ZIP cap.

This is an early public preview, not a production release. The latest feature branch has passed automated CI across Chromium desktop, Pixel 7 emulation, Firefox and WebKit. Eight search-intent landing pages are implemented. Source-verified institutional rules, read-only original-file checking, DPI/PPI metadata, freehand crop, physical-device QA, privacy verification, accessibility and performance audits remain outstanding.

## Development

Requirements: Node.js 22 and npm.

```bash
npm install
npm run dev
```

Typecheck and build:

```bash
npm run typecheck
npm run build
```

The Next.js static export is written to `out/`. Preview it with a static file server; `next start` is not used for static export.

Browser tests:

```bash
npx playwright install chromium
npm run test:e2e
```

## Architecture
- Next.js App Router with static export.
- React + TypeScript.
- Browser Worker, `createImageBitmap`, `OffscreenCanvas`.
- `fflate` for client-side ZIP creation.
- No account, database, image storage or processing API in MVP.

## Search and requirements pages
- `/image-compressor/`, `/compress-image-to-20kb/`, `/compress-image-to-50kb/`, `/compress-image-to-100kb/`, `/compress-image-to-200kb/`
- `/resize-image/`, `/image-format-converter/`, `/batch-image-compressor/`
- `/requirements/` — source-linked UK, US and Canada digital passport-photo reference plus read-only technical metadata checks. It does not certify unedited status or acceptance.

## Project documents
See `docs/` for product requirements, research, architecture, privacy, testing, SEO, growth and release status. Controlled tester instructions: `docs/TESTER_GUIDE.md`.

## Important limitation
Technical checks do not guarantee acceptance by a passport, visa, government or institutional portal. Some authorities prohibit editing or re-encoding photographs. MIZELO must not claim universal photo compliance.

## Preview
Public controlled preview: https://mizelo-preview.onrender.com

Preview is deployed from `feat/mizelo-foundation`; its robots policy disallows indexing until `NEXT_PUBLIC_SITE_URL` is configured for the production domain. Do not use sensitive images or submit outputs to high-stakes portals.

## Status
Repository work is on `feat/mizelo-foundation`. PR #1 remains open and unmerged. No production deployment or DNS changes have been performed.
