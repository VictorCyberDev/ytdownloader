# Product positioning

Status: working hypothesis, to be validated.

## Recommended positioning

**MIZELO helps people prepare images to measurable file requirements without trial-and-error.**

Primary promise: **Get every image ready for its requirements.**

Supporting flow: **Prepare. Check. Export.**

## Primary user and job

A person has an image and a destination with technical constraints. They need to produce a file that satisfies measurable constraints (for example, no larger than 100KB, 800 × 800 pixels, or JPEG) without repeatedly exporting and checking it manually.

Primary segments:
- Students and applicants submitting files to forms or portals.
- Job seekers and candidates.
- People preparing ordinary uploads with strict file-size/dimension limits.
- Small teams and operators processing recurring image batches.

Do not imply that every passport, visa, identity or government photo can safely be edited. Many authorities require original, unaltered photographs.

## MVP promise boundaries

MIZELO can measure and report:
- Actual file byte count.
- Pixel width and height.
- Detected output format/MIME type.
- Aspect ratio.
- Whether explicit technical limits pass.

MIZELO cannot claim without separately validated functionality:
- Official acceptance by an institution.
- Photo age, identity, facial geometry, expression or background compliance.
- That edited images are allowed by the destination.
- DPI/PPI compliance when metadata is not explicitly written and read back.

## Differentiation

1. Requirements before controls: start with "What does the destination require?"
2. Real output measurement and explicit pass/attention/not-assessed results.
3. Quality-aware compression with no silent dimension changes.
4. Batch workflow with per-file errors and retry.
5. Local-first processing and verifiable no-upload behavior.
6. Clear explanations for impossible or conflicting requirements.

## Homepage message direction

Headline: **Make your image fit the requirement.**

Subhead: Set a file-size limit, dimensions or format. Prepare your image, inspect the actual result and download it—without guessing.

Primary CTA: Prepare an image.

Privacy statement may say "Your images are processed on this device" only after network tests confirm that image contents never leave the browser. Until then, describe this as the intended architecture, not a verified claim.

## Explicit exclusions for MVP
- AI face editing or background removal.
- Guaranteed passport/visa photo compliance.
- HEIC/HEIF, AVIF, GIF, TIFF and RAW unless a robust tested codec path is selected.
- Accounts, cloud storage, subscriptions, payments and server-side image processing.
- Institutional preset catalogue without primary-source evidence and review metadata.

## Product success metric
Successfully prepared files downloaded per week.

Supporting metrics: processing success rate, target-ceiling pass rate, batch completion rate, repeat sessions, time-to-first-download, and privacy-test pass rate. Collect no image content, pixels, EXIF GPS, or original filenames.


---

## Strategic reassessment — 2026-12-23

The original "requirements-first + local processing + exact byte measurement + batch" positioning is not defensible on its own. ImgSmaller, PixChop, FormMate, Palz Tools, FormPhotoFit, PhotoKB, Appliory, UploadFixer and others already offer substantial overlap. Browser extensions also detect live upload requirements and fix files locally.

### Decision
Do not position this as another generic image compressor or application file checker. Do not launch or mass-produce SEO pages on the strength of the current differentiation hypothesis.

### Next hypothesis to validate
A context-aware application-readiness layer embedded in a platform that already knows the user's application/opportunity:
- The opportunity or application record supplies the required documents and deadline.
- Each document slot has explicit, source-backed technical constraints.
- The user adds the full submission pack once.
- The product checks completeness, actual format/signature, file size, dimensions, PDF pages and duplicates.
- Where permitted, it prepares a copy and verifies the output; where alteration is prohibited, it offers check-only and explains why.
- It tracks readiness and missing items against the specific opportunity rather than offering a generic compressor.

This could gain distribution and context through an existing opportunity/application product. It is not yet proven to be unique: Appliory and other application checkers already cover several of these functions.

### Go/no-go evidence required
- 10 applicant interviews and 5 institution/organization interviews.
- At least one distribution partner or owned audience with measurable intent.
- A pilot workflow with actual portal requirements.
- Demonstrated completion lift or reduced rejected submissions.
- Clear willingness-to-pay or partner-funded economics.
- A competitive audit showing the chosen workflow is materially underserved.

Until those tests pass, keep the existing app as a technical prototype and do not spend on domain, paid hosting, ads, public launch or broad SEO.


### Owned-distribution hypothesis

The strongest next test is not a new generic consumer brand. Consider whether a document-readiness module could be embedded in an existing scholarship/opportunity platform such as Providia, where the user already has a specific opportunity, application deadline and document checklist. The module would prepare/check the documents required for that exact opportunity and return a readiness state to the application workflow. This would test whether contextual distribution and opportunity-specific requirements create a meaningful advantage over standalone utilities. This is a hypothesis to validate, not an approved integration plan.
