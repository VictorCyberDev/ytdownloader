# Code Audit — MIZELO

Audit snapshot: 2026-12-23. Scope: repository metadata and primary source files inspected through GitHub. This is a static source review; no new local execution or device profiling was performed during this audit.

## Repository state
- Repository: https://github.com/VictorCyberDev/ytdownloader
- Feature branch: feat/mizelo-foundation
- Verified branch HEAD: 262a80a74dd00e555c1a828a9ff50c7360a2f806
- Main HEAD: ddcfba9260d3a41ac2ff6ba0769b267db422e8a6
- No pull requests returned by GitHub API.
- Latest successful CI run inspected: run 51233908333, testing code commit 0e13afef122ddc0efb14356a759cb0036b49e7ce. Later branch commits are documentation-only and are not covered by that CI run.
- Feature branch is not protected; no required status checks are configured.

## Confirmed code-level issues

### 1. Object URL cleanup captures stale state — CONFIRMED
app/page.tsx creates preview object URLs in addFiles, but the mount-only effect has an empty dependency array and its cleanup iterates over the initial jobs value. That initial array is empty. On unmount, preview URLs created later are therefore not revoked by this cleanup. The code also needs explicit revocation when individual jobs are removed or the queue is cleared. This is a resource-lifecycle defect.

### 2. JPEG transparency is silently flattened to white — CONFIRMED
workers/image.worker.ts paints a white background before drawing whenever output type is JPEG. There is no visible user-selected background choice in the inspected page state. Users can lose transparency without an explicit decision. Add a clear background selector and explain that JPEG does not support transparency, or require an explicit conversion choice.

### 3. Processing quality claim must remain bounded — CONFIRMED LIMITATION
The worker tests a finite descending quality sequence in 0.025 steps, stopping at the first output under the target ceiling. This finds the first passing tested candidate, not a global optimum. It also assumes a finite discrete search; the UI must not claim mathematically best possible quality.

### 4. Resource guardrails are incomplete — NEEDS TESTING
The UI limits compressed input bytes and the worker limits decoded pixel count and dimensions. The implementation does not establish safe peak memory on low-memory mobile devices. Decoded RGBA surfaces, intermediate canvas storage and encoder buffers can multiply memory use. The 100 MB ZIP cap is not proof that ZIP generation is safe for the device.

### 5. Privacy proof is incomplete — CONFIRMED DOCUMENTATION GAP
The existing E2E privacy assertion checks a limited set of request behavior and a filename marker. It does not establish the absence of image bytes in all request bodies, query parameters, beacon/fetch channels, third-party scripts or other communication. The current privacy document correctly says verification is pending. Do not advertise "100% private" or equivalent until a stronger test and deployed-build audit pass.

## Additional audit items requiring runtime tests
- PNG alpha behavior and explicit JPEG background choice.
- EXIF orientation and metadata stripping/preservation behavior.
- File signature mismatch and malformed image handling.
- Object URL revocation on remove, clear and unmount.
- Download URL lifecycle across browsers.
- Queue-cap edge cases and invalid files.
- Worker termination, retry and simultaneous event handling.
- ZIP memory peak, speed and mobile failure behavior.
- 30 MB input and 40 MP decode limits on realistic low-memory devices.
- Keyboard navigation, focus states and screen-reader announcements.
- Firefox, Safari, Android Chrome and iOS Safari.
- Exact byte count, output MIME and independent decode of every output.

## Remediation started after audit\n- Preview object URLs are now tracked in a ref and revoked on individual removal, queue clear and component unmount. Implementation commit: 2fa2867. Focused removal test added; CI pending.\n- JPEG transparency is now controlled by a visible color input, passed to the Worker as the selected flattening background. Implementation commits: a816090 and 3e3240b. A browser pixel-output test was added; CI pending.\n\n## Immediate code-audit priority
Fix the object URL lifecycle and make JPEG transparency handling explicit before any user pilot. Add focused tests for both. Do not broaden functionality until the strategic validation gates are passed.
