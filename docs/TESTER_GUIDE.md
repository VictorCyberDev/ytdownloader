# MIZELO tester guide — feature branch

This is a pre-release test build. It is suitable for controlled usability and functional testing after the current CI run passes. It is not a public production release and does not guarantee that an edited image will be accepted by an authority.

## What testers can evaluate

- Add JPEG, PNG and WebP images using the picker or drag-and-drop.
- Prepare a single image or a batch of up to 30 files.
- Set a maximum output size in KB (1 KB = 1,024 bytes), or leave it blank.
- Convert between JPEG, PNG and WebP where the browser supports the requested encoder.
- Choose the background used when transparent pixels are converted to JPEG.
- Set optional maximum width and height. The image scales down proportionally to fit both bounds and is never enlarged.
- Optionally center-crop to 1:1, 4:3, 3:2 or 16:9 before resizing.
- Inspect original and prepared thumbnails, actual output size and dimensions.
- Download an individual result or the completed batch as a ZIP.
- Retry a file that failed processing.

## Suggested test sequence

1. Prepare a small JPEG with no size target; confirm output and download.
2. Prepare a PNG to JPEG with a non-white background; inspect transparent areas.
3. Prepare a PNG to WebP and a WebP to JPEG; confirm actual output format.
4. Set a 20 KB limit for a photograph; confirm the app reports the measured bytes and does not claim success if the target is missed.
5. Set maximum dimensions to 600 × 600 for a portrait and landscape image; confirm neither exceeds either bound and the aspect ratio is preserved.
6. Add two files with the same filename; confirm downloaded filenames remain unique.
7. Add a corrupt or unsupported file alongside a valid file; confirm the valid file can still be processed.
8. Try drag-and-drop, keyboard navigation, queue removal, clear all, and ZIP download.
9. Repeat on a narrow mobile viewport and a second browser if available.
10. Report any incorrect output, misleading status, layout issue, crash, or confusing instruction with browser/device details.

## Do not use

- Sensitive identity documents, passport photos, visa photos, student records or any private personal image.
- Images whose destination rules prohibit editing or re-encoding.
- Production or high-stakes submissions.

Use synthetic or non-sensitive test images only. MIZELO's technical checks do not establish official acceptability. Some authorities prohibit editing, cropping or re-encoding.

## Feedback template

- Device and browser:
- Input format and dimensions:
- Task attempted:
- Expected result:
- Actual result:
- Screenshot or screen recording (avoid sensitive content):
- Severity: blocker / major / minor / suggestion

## Current limitations

- No draggable crop frame or custom crop positioning.
- No verified institution-specific preset library.
- No DPI/PPI metadata editing or verification.
- No account, saved workspace, cloud storage, or server-side processing.
- Firefox, Safari, iOS and Android browser acceptance still needs dedicated testing.
- Production privacy and accessibility audits remain outstanding.
- The working name MIZELO is provisional and not trademark-cleared.
