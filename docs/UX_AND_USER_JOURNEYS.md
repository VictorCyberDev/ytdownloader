# UX and user journeys

Status: first workspace UI scaffolded; usability validation pending.

## Journey A — One image, strict size limit
1. User lands on homepage.
2. Primary CTA scrolls to workspace.
3. User drops or selects an image.
4. User chooses a size ceiling or custom KB value.
5. User selects output format.
6. User starts preparation.
7. UI shows per-file processing result and actual output bytes.
8. User downloads the prepared file.

Success: one real file downloaded under the requested byte ceiling, or a clear explanation that the target was not achievable.

## Journey B — Multiple files
1. User selects several files.
2. Workspace lists each file separately.
3. User sets shared output options.
4. Files process sequentially.
5. Successful and failed files remain distinguishable.
6. User downloads successful files individually or as a ZIP.

Success: one bad file does not block the rest of the queue.

## Journey C — Unsupported or invalid file
1. User selects unsupported type, malformed data or a file above the byte ceiling.
2. UI identifies the affected file and reason.
3. Invalid files are not sent to the processing worker.
4. Other valid files remain usable.

Success: no silent failure and no misleading "prepared" state.

## Current interaction design
- Header navigation.
- Hero CTA.
- Drag-and-drop zone and file picker.
- File queue with status.
- Target size quick controls.
- Output format selector.
- Quality slider.
- Process action.
- Individual download.
- ZIP export.
- Mobile single-column layout.

## Usability validation still required
- First-time task completion without help.
- Time from landing to first file selection.
- Understanding of KB ceiling vs exact size.
- Understanding that PNG compression is lossless and may not meet low ceilings.
- Understanding of JPEG transparency behavior.
- Recovery from unsupported files and impossible targets.
- Keyboard and screen-reader flow.
- 320px–desktop responsive behavior.
