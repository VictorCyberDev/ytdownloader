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

This is an early implementation slice, not a release-ready product. Institution presets, full browser compatibility, privacy verification and SEO landing pages remain outstanding. Resizing, center-crop ratios and local before/after previews are implemented on the feature branch and require CI acceptance.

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

## Project documents
See `docs/` for product requirements, research, architecture, privacy, testing, SEO, growth and release status. Controlled tester instructions: `docs/TESTER_GUIDE.md`.

## Important limitation
Technical checks do not guarantee acceptance by a passport, visa, government or institutional portal. Some authorities prohibit editing or re-encoding photographs. MIZELO must not claim universal photo compliance.

## Status
Repository work is on `feat/mizelo-foundation`. Production deployment and DNS changes have not been authorized or performed.
