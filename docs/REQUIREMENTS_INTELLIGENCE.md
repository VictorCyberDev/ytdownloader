# Requirements intelligence

Status: research started; no institution presets are yet approved for publication.

## Critical product rule

Technical image properties and official photo acceptability are different things. A file can satisfy byte, format and pixel limits while violating the destination's rules about original capture, editing, cropping, filters, recency, background or subject positioning.

MIZELO must never label a photo "passport compliant" or "visa compliant" based only on technical checks.

## Verified official-source examples reviewed 2026-12-23

### United States — online passport renewal
Official source: https://travel.state.gov/en/passports/renew-replace/online/upload-digital-photo.html

The official page says the file may be JPG/JPEG/PNG/HEIC/HEIF and must be 54 KB–10 MB. It also states that the photo must be in color and taken within the last six months, and describes requirements for background, image quality and subject position. The application checks basic requirements, with a human employee reviewing after submission.

**Product implication:** A technical file-size or format check can be presented separately. Do not imply image editing creates an acceptable passport photograph. The authority's original-photo and appearance rules remain decisive.

### United Kingdom — digital passport photo
Official source: https://www.gov.uk/photos-for-passports

The page says digital photos must be unaltered by computer software, at least 600 pixels wide and 750 pixels tall, and between 50KB and 10MB. It also specifies background and subject requirements.

**Product implication:** A tool that re-encodes, compresses, crops or otherwise changes the image may conflict with the "unaltered" rule. Do not publish an automatic UK passport-photo preparation preset as if the tool's processing were officially allowed. A read-only checker or plain-language explainer may be safer.

### Canada — digital passport photo for online renewal
Official source: https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/photos.html

For online renewals, the official page specifies JPEG/JPG, portrait 3:2, 1,200 × 1,800 through 3,000 × 4,500 pixels, and 200 KB–5 MB. It also states that the photo must not be altered in any way, including technical corrections such as colour, brightness, contrast, sharpness, cropping, background changes or AI edits.

**Product implication:** Do not market compression or resizing as a way to make a Canada passport photo compliant. The authority's prohibition on alteration takes precedence.

## Preset schema required before publishing
Each future preset must store:
- Country and jurisdiction.
- Issuing institution.
- Exact application and workflow.
- Application cycle/version.
- Accepted file types.
- Minimum and maximum bytes, with explicit decimal/binary KB convention if source defines it.
- Width/height bounds and orientation.
- Aspect ratio.
- DPI/PPI only if explicitly required.
- Rules on editing, cropping, filters, metadata and original capture.
- Official source URL and exact quoted section/reference.
- Effective date, last verified date, revalidation date.
- Reviewer and review status.
- Product actions allowed: check-only, prepare allowed, or do-not-process.
- Explicit caveats and non-technical requirements not assessed.

## Publishing policy
- Official primary sources only for "verified" presets.
- No fabricated example institutions or requirements.
- Recheck on a schedule and whenever source changes.
- If editing is prohibited or unclear, default to check-only / do-not-process.
- Distinguish "technical requirements passed" from "institutional acceptance not assessed".
