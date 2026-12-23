# Hands-on competitor audit — MIZELO

Date: 2026-12-23
Scope: Publicly rendered product pages and live interface structure, not authenticated account flows or full file-processing QA. No personal files were uploaded and no paid actions were taken.

## Summary
The generic image/file preparation wedge is not defensible on current evidence. Competitors already cover local processing, exact size/dimension/format rules, multi-file checks, checklists, official-source-linked presets and readiness reports. The strategic threat also includes broad applicant journey platforms.

## Product comparison

| Product | Live UI / workflow observed | Strengths | Visible gaps / constraints | MIZELO implication |
|---|---|---|---|---|
| Appliory | Scholarship checker: editable checklist → add documents → review → export; six starter items | Byte size, image dimensions, PDF pages, selectable text, binary signature, SHA-256 duplicates, missing items, report and ZIP; guest use | Templates explicitly not official; cannot authenticate documents, judge eligibility, proofread or guarantee acceptance; FAQ states 40 files, 25MB each, 200MB pack | Do not compete on generic pack checking, privacy, duplicate detection or report export |
| UploadFixer | File checker has requirement selectors; image fixer has local file processing | Official-source citations and verification dates; exact PASS/FAIL; auto-tuned JPEG quality; sRGB and EXIF/GPS removal; PDF flattening and target-size compression | Focuses on technical compliance, not opportunity-specific applicant workflows; small set of visible checker presets | Source-backed rules are baseline expectation, not a moat |
| OlivEZ | Single-image flow: choose image → enter limits (including paste text or screenshot) → crop/fit → review/download | Paste/screenshot requirements, file type/dimensions/max KB, crop vs fit, local processing | One image at a time on inspected page; user supplies limits; no multi-document application pack or status tracking | Screenshot/paste intake is useful UX but not a moat |
| Scholar2Go | Public platform preview and opportunity listings; profile/passport → matching → readiness → checklist/document vault/referee tracking → courses/templates → application tracking | End-to-end scholarship positioning, personalized matching, readiness, outcomes and provider CTA | Dashboard metrics are explicitly a sample preview, not verified usage; authenticated flow not tested | Broad scholarship readiness is already competitive; differentiation must be narrower and channel-backed |

## Feature coverage observed

| Capability | Appliory | UploadFixer | OlivEZ | Scholar2Go |
|---|---:|---:|---:|---:|
| Local/browser processing claim | Yes | Yes | Yes | Not central |
| Exact image KB/dimensions | Yes | Yes | Yes | Not evidenced |
| PDF checks / flattening | Checks pages/text | Flattening/target size | Not on inspected page | Vault, technical validation not evidenced |
| Multi-document checklist | Yes | Not on inspected page | Not on inspected page | Application checklist |
| Official-source traceability | User-editable refs; templates not official | Official citations + verified dates | User-supplied limits | Verified opportunity claim; source ledger not inspected |
| Eligibility / matching | No | No | No | Yes, claimed |
| Application tracker | No | No | No | Yes, claimed |
| Screenshot/paste requirement intake | Not evidenced | Not evidenced | Yes | Not evidenced |
| Export/report | Report + ZIP | PASS/FAIL | Processed image | Tracking/outcomes |

## Detailed findings

### Appliory
The live scholarship template exposes an editable six-item checklist and four-step workflow. It explicitly says starter templates are not official requirements and that authenticity, eligibility, text accuracy and institutional acceptance cannot be established. Its FAQ explains readiness states without an opaque percentage: missing required or failed required checks mean Not ready; warnings, unchecked rules and unmapped files mean Needs review.

Sources: https://www.appliory.tech/tool?template=scholarship ; https://www.appliory.tech/faq

### UploadFixer
The checker UI presents requirement selectors including US visa photo, USCIS online filing and Gmail attachment, and states the source and last verification date. The image fixer describes canvas processing, verified presets, auto-tuned JPEG quality, sRGB output and removal of camera EXIF/GPS metadata. The about page says presets cite official documentation and verification date.

Sources: https://www.uploadfixer.com/tools/file-checker ; https://www.uploadfixer.com/tools/image-fixer ; https://www.uploadfixer.com/about

### OlivEZ
The page exposes image input, type/dimension/maximum-size constraints, quick KB values, paste-text and screenshot affordances, crop/fit controls and final review/download. It explains that crop and fit have different consequences and that technical compliance does not imply portal acceptance.

Source: https://olivez.in/tool/image-resizer-for-online-forms

### Scholar2Go
The public site claims a unified scholarship journey: Scholar Passport, readiness score, verified matches, opportunity discovery, application checklist, document vault, referee tracking, essay versions, courses and outcome reporting. The dashboard preview is explicitly a sample preview and must not be counted as actual active usage or traction. A provider CTA suggests a potential two-sided distribution model.

Source: https://www.scholar2go.com/

## Limitations
- Public rendered product/interface inspections only. No competitor accounts, real file uploads, processing benchmarks, mobile tests, network inspection, or full checkout/payment flow.
- Public feature statements are not independently verified performance claims.
- Pricing and monetization comparison remains incomplete.
- Scholar2Go preview metrics are illustrative, not verified traction.

## Strategic conclusion
1. Generic image/file preparation: NO-GO as a standalone differentiated product on current evidence.
2. Generic application-readiness checker: NO-GO as a differentiated product; Appliory is a close substitute.
3. Broad scholarship journey: competitive; Scholar2Go already makes the integrated promise.
4. Opportunity-specific execution with auditable source provenance and distribution access remains a testable hypothesis, not a validated moat.
5. A pilot must test a repeated workflow incumbents do not adequately solve, using observed applicant behaviour and partner commitment.
