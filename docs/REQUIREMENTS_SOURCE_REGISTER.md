# Official image-requirement source register

Last reviewed: 2026-12-24

This register records primary-source guidance reviewed for product safety. It is not a certification engine. A requirement is only eligible for automated validation when the source clearly states a machine-checkable property and does not prohibit the transformation MIZELO would perform.

## Reviewed primary sources

### United Kingdom — digital passport photo (online passport application)
- Authority: HM Passport Office / GOV.UK
- Source: https://www.gov.uk/photos-for-passports
- Digital technical rules stated on the official page: at least 600 px wide and 750 px high; 50 KB minimum and 10 MB maximum.
- Critical restriction: the photo must be unaltered by computer software. The page also says not to crop a photo taken on the applicant's own device because cropping is done in the application.
- Product consequence: MIZELO's re-encoding/compression/cropping workflow must not be marketed as preparing a UK passport photo for submission. A read-only inspection mode could compare original-file size and dimensions, but must not modify the file or imply acceptance.
- Last reviewed: 2026-12-24.

### United States — digital passport photo (online renewal only)
- Authority: U.S. Department of State
- Source: https://travel.state.gov/en/passports/renew-replace/online/upload-digital-photo.html
- Official file rules: JPG/JPEG, PNG, HEIC or HEIF; 54 KB to 10 MB. The official page requires the original unedited photo and says not to use filters or retouching tools.
- Critical limitation: MIZELO currently accepts JPEG, PNG and WebP only; it does not accept HEIC/HEIF. Its current transformation flow re-encodes the file, so it cannot be represented as a compliant preparation workflow for this use case.
- Product consequence: no automated preparation preset. A future read-only checker may inspect supported originals but must state unsupported input types and the unedited-photo requirement.
- Last reviewed: 2026-12-24. Official page last updated May 4, 2026.

### Canada — digital passport photo (online renewal only)
- Authority: Immigration, Refugees and Citizenship Canada
- Source: https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/photos.html
- Official digital technical rules: JPEG; portrait 3:2 aspect ratio; 1,200 × 1,800 px minimum and 3,000 × 4,500 px maximum (width × height); 200 KB to 5 MB; chin-to-crown measurement 45%–50% of image height.
- Critical restriction: the official page says the digital file must not be altered in any way, including editing, cropping, filters, or AI tools.
- Product consequence: do not run the current conversion/crop/compression workflow for this use case or label transformed output as compliant. A read-only checker could check format, dimensions, bytes and aspect ratio, but cannot validate head measurements or acceptance.
- Last reviewed: 2026-12-24.

## Rules for adding future presets
1. Use the exact primary government, institution or application-owner source, not third-party blogs or search snippets.
2. Record the exact application path and modality (online upload vs printed photo vs visa vs passport vs institution portal); do not conflate them.
3. Store source URL, authority, jurisdiction, source title, date checked, last-updated date when available, version/review date, allowed formats, byte limits, dimensions, aspect ratio and explicit prohibited transformations.
4. Distinguish hard requirements from guidance/recommendations.
5. Record requirements not machine-checkable (face size, expression, background, lighting, identity, image age) as NOT ASSESSED.
6. If the authority prohibits editing/re-encoding, do not offer a transformed-output workflow. Use read-only checks on the original file only, if implemented.
7. Never promise acceptance. A technical pass is not an approval or guarantee.
8. Revalidate source changes on a scheduled cadence and remove/deprecate stale presets visibly.

## Current implementation status
- MIZELO supports custom user-entered technical checks for byte size, pixel width/height and MIME format on prepared outputs.
- `/requirements/` includes a read-only original-file checker for the limited measurable properties stated by the three listed authorities. Unedited status and image-content rules remain not assessed.
- The source register is currently a small, manually reviewed set, not a scheduled or versioned rules database. Face/head measurement, background/lighting analysis and DPI/PPI inspection remain unimplemented.
- None of the three passport sources above is currently exposed as a product preset because the product cannot yet preserve and validate the original photo as required.
