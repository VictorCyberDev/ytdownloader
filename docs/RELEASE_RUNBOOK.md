# Release runbook

Status: draft. No production deployment is configured or authorized.

## Hosting candidate
Cloudflare Pages static hosting is the leading low-cost candidate because the initial app has no server-side image processing or account requirements.

## Build
- Node.js 22.
- `npm install` (replace with `npm ci` after package-lock is committed).
- `npm run typecheck`.
- `npm run build`.
- Static output: `out/`.

## Candidate Cloudflare Pages configuration
- Framework preset: Next.js static export / None (static assets).
- Build command: `npm run build`.
- Build output directory: `out/`.
- Environment variables: none required for the current slice.
- Functions: none required.

Confirm Cloudflare's current deployment guidance and validate the exact build before production setup.

## Pre-release gates
- [ ] Latest CI passes, including dependency audit and Playwright.
- [ ] Browser image processing verified on Chromium, Firefox and Safari.
- [ ] Mobile tests on real iOS and Android devices.
- [ ] Network interception proves image contents and metadata are not transmitted.
- [ ] Resizing and format conversion meet acceptance tests.
- [ ] Batch ZIP contents verified, including duplicate filenames.
- [ ] WCAG 2.2 AA review.
- [ ] Performance and memory tests recorded.
- [ ] Privacy policy and terms reviewed.
- [ ] SEO pages, canonical host, sitemap and robots.txt configured.
- [ ] Brand and domain decision approved.
- [ ] Production domain and DNS explicitly authorized.

## Deployment procedure
1. Connect the repository to the chosen static host.
2. Deploy a preview environment only.
3. Test all workflows and inspect outgoing network requests.
4. Review preview logs and headers.
5. Obtain explicit owner authorization before production deployment or DNS changes.
6. Deploy production.
7. Verify canonical host, HTTPS, redirects, robots, sitemap, metadata, downloads and mobile UX.
8. Add Search Console after domain verification.

## Rollback
Use the hosting provider's previous-deployment rollback. Do not change DNS as the first response to an application regression.

## Owner actions
- Select and clear a final brand.
- Choose/authorize a domain.
- Authorize production hosting and DNS when acceptance gates pass.
