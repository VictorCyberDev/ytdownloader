# Technical Debt — MIZELO

Status: IN PROGRESS. Items below are based on static source review and current acceptance documentation.

| Priority | Item | Status | Risk / next action |
|---|---|---|---|
| P0 | Preview object URL lifecycle | IMPLEMENTED — TEST PENDING | Tracked URL ref; revoke on remove, clear and unmount. Added browser test for removal; CI pending |
| P0 | Explicit transparency-to-JPEG behavior | IMPLEMENTED — TEST PENDING | User-selectable color input passed to Worker; added pixel-level browser test; CI pending |
| P0 | Privacy verification | NOT VERIFIED | Inspect all outbound request channels and payloads in a production build; document third-party traffic |
| P1 | Large-image memory behavior | NOT TESTED | Measure realistic memory/time on low-memory mobile; validate compressed-size and decoded-pixel limits |
| P1 | ZIP peak memory | NOT TESTED | Measure archive generation with representative batches; cap based on device evidence |
| P1 | Browser compatibility | PARTIAL | Chromium desktop/mobile CI only; Firefox, Safari, Android and iOS remain unverified |
| P1 | Download object URL lifecycle | NOT VERIFIED | Test delayed revocation and actual download behavior in supported browsers |
| P1 | PNG/JPEG/WebP format matrix | PARTIAL | Add real fixtures, alpha cases, corrupt files and independent decode checks |
| P1 | Drag/drop and queue edge cases | NOT VERIFIED | Test queue limits, invalid files, duplicate names and file removal |
| P2 | Component architecture | NEEDS REVIEW | Page combines UI, state, file management and orchestration; modularize only when changes justify it |
| P2 | Compression algorithm | KNOWN LIMITATION | Finite quality sweep is not a global optimizer; document bounded search and infeasible target outcomes |
| P2 | Product requirements and presets | BLOCKED BY STRATEGY | Do not build generic institutional presets before source-backed use case is selected |
| P2 | Deployment and SEO | NOT STARTED | No launch or deployment before strategic and quality gates |
