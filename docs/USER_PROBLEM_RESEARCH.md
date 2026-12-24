# User problem research

Research date: 2026-12-23. Evidence is qualitative and non-representative.

## Observed problem clusters

### 1. The file is only slightly over the portal's limit
Public discussions describe users repeatedly compressing and re-exporting because the destination rejects an image that exceeds a strict KB ceiling. This supports an exact maximum-size workflow and clear byte measurement.

Evidence:
- https://www.reddit.com/r/SideProject/comments/1rgya5v
- https://www.reddit.com/r/SideProject/comments/1tqxvmx

### 2. File-size limits can conflict with acceptable quality or resolution
A public passport-form discussion describes the difficulty of simultaneously meeting a very low file-size ceiling and maintaining minimum quality/resolution. This is an important product edge case: the app must explain infeasible constraints rather than claim success.

Evidence:
- https://www.reddit.com/r/chutyapa/comments/1ilf16y

### 3. Users worry about uploading personal images
A public builder discussion describes concern about sending identity-related photos to unknown servers and values browser-local processing. This is a trust signal, not a measured population-wide preference.

Evidence:
- https://www.reddit.com/r/WebApps/comments/1wi7msp

### 4. Users want simple, direct workflows
The current competitor landscape suggests that users are familiar with single-purpose tools. Avoid burying the upload control beneath long product explanations or requiring an account for one-off tasks.

## Jobs to be done
- "Help me get this file below the maximum size without repeated manual attempts."
- "Tell me whether the exported file really meets the byte and pixel limits."
- "Prepare several files consistently and download them together."
- "Do not make me upload sensitive images to a service unless it is necessary."
- "Tell me honestly when the requirement cannot be met."

## Product requirements derived from evidence
1. Target byte ceiling is a first-class input.
2. Show exact bytes, dimensions and format after processing.
3. Distinguish a maximum ceiling from an exact-size request.
4. Fail honestly when the size cannot be reached without prohibited dimension changes or unacceptable loss.
5. Support multi-file queue with per-file errors.
6. Explain local processing and prove it with network tests.
7. Keep the basic workflow account-free.

## Evidence gaps
- No statistically representative user survey.
- No structured sample of at least 100 public reviews.
- No interviews with students, applicants, agencies or e-commerce operators.
- No validated willingness-to-pay evidence.
- No conversion or retention data from a live product.
- No quantified complaint frequency by competitor.

Do not turn qualitative posts into fabricated percentages or market-wide claims.
