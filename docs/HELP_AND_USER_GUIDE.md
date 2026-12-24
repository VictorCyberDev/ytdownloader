# Help and user guide

Draft for the current preparation workspace.

## Prepare an image
1. Open the workspace.
2. Select an image or drag it into the upload area.
3. Choose a maximum file size or leave the field blank to use the quality preference.
4. Optionally set maximum width and height in pixels. The image keeps its aspect ratio and is never enlarged.
5. Optionally choose a center-crop ratio (1:1, 4:3, 3:2 or 16:9). Cropping removes edges; inspect the prepared preview carefully.
6. Choose JPEG, PNG or WebP output.
7. Select Prepare images.
8. Compare the original and prepared thumbnails and review the actual output size and dimensions.
9. Download the result or download the completed batch as a ZIP.

## File size
- KB uses 1,024 bytes in the current application.
- A maximum size is a ceiling, not a request to produce an exact number of bytes.
- The tool cannot promise that every image can fit under every limit without changing dimensions or quality.
- If dimensions are set, the image is scaled down proportionally to fit within both bounds; blank dimensions retain the original size.
- If a target cannot be reached, the app must explain the limitation rather than claim success.

## Output formats
- JPEG: appropriate for many photographs, but does not preserve transparency. Transparent pixels are rendered against white.
- PNG: preserves transparency but uses lossless canvas encoding; very small targets may be impossible.
- WebP: modern web format; support depends on browser encoding capability.

## Batch
The current UI accepts up to 30 files. Individual failures do not prevent other files from processing. ZIP export is limited to 100 MB combined output in this release.

## Privacy
Image processing is designed to occur in the browser. Do not make a final privacy promise until the deployed app has passed network-level verification.

## Important official-photo warning
A file meeting technical size, format or pixel limits is not necessarily an acceptable passport, visa, identity or application photograph. Some authorities prohibit editing, cropping, re-encoding or other changes. Check the destination's current official instructions before using an edited file.
