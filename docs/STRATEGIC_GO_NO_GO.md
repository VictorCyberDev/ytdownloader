# Strategic Go/No-Go — MIZELO

Research snapshot: 2026-12-23. Decision status: CONDITIONAL / VALIDATION REQUIRED. This is a research decision, not authorization to deploy or modify Providia.

## Executive decision

Do not expand or launch a generic image utility (A), a generic application file checker (B), or a browser extension (D) on current evidence. Keep the current image engine as a reusable technical asset.

The strongest hypothesis to validate is C: an opportunity-contextual preparation workflow embedded into or tightly integrated with an existing opportunity platform. Providia is the first distribution hypothesis because it already operates in opportunity discovery and preparation. This is not yet a proven moat: Appliory and Scholar2Go already advertise overlapping applicant-side capabilities, while established scholarship-management vendors serve institutional workflows.

Strategy E (professional image operations) is a credible alternative only if interviews uncover a specific underserved vertical/workflow; current leading providers are sophisticated and well-funded.

No extensive product build, public launch, domain spend, paid infrastructure, or Providia code change is approved by this research snapshot.

## Five-strategy comparison

Scoring: 1 = weak, 5 = strong. Weighted score = sum(score × criterion weight) / 5, expressed out of 100. Scores are directional hypotheses, not market measurements. Ranges represent uncertainty in the least evidenced dimensions.

| Criterion | Weight |
|---|---:|
| Real user pain | 15 |
| Demonstrated demand | 15 |
| Competitive gap | 15 |
| Owned distribution advantage | 15 |
| Acquisition cost | 10 |
| Repeat usage | 10 |
| Revenue potential | 10 |
| Technical feasibility | 5 |
| Compliance risk (higher = lower risk) | 5 |

| Strategy | Pain | Demand | Gap | Distribution | CAC | Repeat | Revenue | Feasibility | Compliance | Indicative score |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A. Standalone image utility | 4 | 4 | 1 | 1 | 2 | 2 | 2 | 5 | 4 | 51/100 |
| B. General application readiness | 4 | 4 | 2 | 2 | 2 | 2 | 3 | 4 | 3 | 57/100 |
| C. Providia-contextual preparation | 4 | 4 | 3 | 4* | 4* | 3 | 3 | 3 | 3 | 71/100* |
| D. Browser extension/upload assistant | 3 | 3 | 1 | 1 | 2 | 3 | 2 | 2 | 1 | 41/100 |
| E. Professional image operations | 4 | 4 | 2 | 1 | 2 | 4 | 4 | 3 | 4 | 60/100 |

*Strategy C's distribution and CAC scores assume Providia can expose a meaningful, active audience and relevant opportunity records. These assumptions are unverified. If the owned audience is too small, inactive, or not aligned with the use case, C's score falls materially. Reasonable uncertainty: C approximately 58–71; E approximately 52–62; B approximately 48–59. Do not treat point estimates as objective rankings.

## Evidence behind the decision

### A — Standalone image utility
Demand exists for image compression and exact upload limits, but exact-KB, batch, local processing and presets are already offered by numerous products. Organic acquisition would require competing against established pages and tools. Low marginal processing cost is not a moat. Reject as a standalone startup thesis for now.

### B — General application readiness
Appliory already advertises editable scholarship/university/job checklists, local file validation, missing-item checks, format signatures, dimensions, PDF page counts, duplicate detection and readiness exports. UploadFixer and OlivEZ cover adjacent requirements extraction and file repair. A generic checker is not a sufficient wedge.

### C — Opportunity-contextual preparation
The plausible advantage is not the validator. It is the context and distribution: the product knows which opportunity the applicant selected, its current requirements, eligibility conditions, deadline, and outstanding tasks. The workflow can persist from discovery through preparation and submission follow-up. Providia's Search → Match → Explain → Prepare → Act direction makes this a coherent hypothesis. However, competitor Scholar2Go already markets a global scholarship journey with matching, readiness, checklists, a document vault, courses and application tracking. The gap must therefore be narrower and proven through user outcomes and distribution.

### D — Browser extension
The extension category already contains upload-detection and local-fix products. Browser permissions, site compatibility, page changes, store review, privacy expectations and cross-browser support add maintenance and security burdens. Do not pursue without a clear workflow gap that a site-embedded product cannot solve.

### E — Professional image operations
Cloudinary, ImageKit, Photoroom and Claid already provide transformations, asset management, automation, APIs and catalog-scale processing. There may be a narrow underserved segment (for example, a particular seller workflow, local marketplace feed, or repeatable agency export requirement), but the current prototype is not competitive with these platforms as a broad professional suite.

## Provisional product thesis to test

A source-backed, opportunity-specific application workspace that turns each opportunity's actual instructions into a personalized action plan, checks documents against measurable technical rules, highlights non-technical requirements for human confirmation, tracks deadlines and missing items, and records submission progress. File processing is one capability inside this workflow, not the product's entire value proposition.

## Go/no-go gates

Do not authorize a full build until all gates pass:

1. Pain: at least 7 of 10 qualified applicants describe a recent, consequential failure or meaningful time loss in the target workflow without being led to the answer.
2. Frequency / urgency: evidence shows the workflow recurs across multiple applications or has high enough stakes to justify a dedicated tool.
3. Differentiation: a hands-on comparison demonstrates a workflow outcome materially better than Appliory, Scholar2Go and relevant alternatives—not merely a larger feature checklist.
4. Distribution: Providia's reachable active audience, opportunity engagement and partner access are measured; at least one realistic channel can deliver a pilot cohort without paid ads.
5. Data quality: at least one real opportunity can be represented with source-backed requirements, verification dates, uncertainty and change history.
6. Pilot outcome: a small pilot improves a measurable outcome such as completed checklists, reduced missing-document errors, or time-to-submission. No acceptance guarantee.
7. Economics: a credible partner-funded or user-paid path is tested before payment code is built.
8. Safety/privacy: file handling, data minimization, retention, consent, and alteration restrictions are specified and independently tested.

If any critical gate fails, preserve the image prototype and reconsider E or stopping the project. Do not force a winner.

## What not to build now

- Another generic compressor/resizer landing-page network.
- A generic document checker with editable checklists as the only differentiator.
- An AI eligibility decision-maker that presents uncertain interpretation as fact.
- Automatic document alteration where official rules prohibit edits.
- A browser extension that reads every page or requests broad permissions without demonstrated need.
- A payment system, account system, cloud document vault, or large admin dashboard before validation.

## Research limitations

Public product pages establish advertised capabilities, not actual quality, usage, retention, market share or customer satisfaction. No applicant or institutional interviews have been conducted in this phase. Providia's current active audience, conversion, opportunity-to-application events, and integration readiness have not been verified in this repository audit. Search volume and traffic estimates require a separate, reproducible keyword/SERP study.
