# Product architecture

Status: proposed and partially scaffolded; runtime verification pending.

## Architecture decision

Use Next.js App Router with static export for pre-rendered SEO pages, React client components for interactive tools, TypeScript, and browser-native image APIs. Host the exported static assets on Cloudflare Pages as the initial candidate.

Why:
- The initial product does not require accounts, databases, server-side processing or a media API.
- Next.js static export emits HTML per route, useful for crawlable tool and educational pages.
- Cloudflare Pages documents free, unlimited static-asset requests.
- Processing can occur in a dedicated browser Worker and return Blob outputs locally.

References:
- Next.js static exports: https://nextjs.org/docs/app/guides/static-exports
- Cloudflare Pages pricing: https://developers.cloudflare.com/pages/functions/pricing/
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/

## Current implementation scaffold
- Next.js App Router.
- Static export enabled with `output: "export"`.
- React client-side preparation workspace.
- Dedicated TypeScript Worker for decoding and encoding.
- Browser `OffscreenCanvas` and `createImageBitmap`.
- `fflate` for client-side ZIP generation.
- No API routes, upload endpoints, authentication, database or image storage.

## Image-processing flow
1. User selects files.
2. UI checks declared MIME, size ceiling and basic file signature.
3. Worker decodes using `createImageBitmap`.
4. Worker draws into `OffscreenCanvas`.
5. Worker encodes to selected JPEG, PNG or WebP format.
6. For JPEG/WebP target limits, worker sweeps a fixed quality candidate list and selects the highest tested quality whose actual output is under the byte ceiling.
7. Main thread measures Blob.size and reports actual bytes.
8. User downloads an individual file or a ZIP assembled in the browser.

## Known architectural limitations in current slice
- No resize/crop tool yet.
- PNG is re-encoded using browser canvas; there is no dedicated lossless optimizer yet.
- Target-size search is a finite candidate sweep, not a mathematically exhaustive optimum.
- No progress reporting or cancellation inside the worker.
- No before/after image comparison yet.
- Worker error-event recovery now restarts the Worker and marks the failed job retryable.
- Browser encoder support varies; unsupported encodings must fail honestly.
- Canvas re-encoding may remove metadata and normalizes resolution metadata; no DPI/PPI compliance is supported.
- Maximum 30 files and 30 MB per input are product guardrails, not tested device-safe limits.
- The worker currently processes files sequentially.

## Privacy boundary
There is no application upload endpoint in the scaffold. This is not yet a verified privacy claim: inspect outgoing network traffic in a real browser build, identify all third-party requests, and prove no image bytes or image metadata leave the device.

## Hosting
Cloudflare Pages is the first hosting candidate. The current Next static export should be built to `out/`. Verify the deployment adapter/build command and static route behavior before connecting a production domain. Do not configure DNS or deploy production without authorization.
