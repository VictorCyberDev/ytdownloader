# Product Hypothesis and Concierge Pilot — MIZELO

Status: PROPOSED FOR VALIDATION ONLY. This is not a final product specification or authorization to integrate with Providia.

## Product hypothesis

Help an applicant move from a specific opportunity to a complete, explainable, source-backed application plan. The product should not merely tell a user whether a file is small enough. It should connect each requirement to the opportunity and preserve context as the user prepares, submits and follows up.

## Candidate first vertical

Scholarships and funded education opportunities, because Providia already works in this category. This vertical is a hypothesis; interviews must establish whether its pain, repeat use and reachability justify the focus.

## Proposed user journey

1. Applicant opens an opportunity they are genuinely considering.
2. The opportunity page displays eligibility and required actions with clear source links and verification dates.
3. Applicant saves or starts an application workspace.
4. Workspace generates requirement slots only from explicit, sourced information. Unstated requirements remain unknown; examples are never presented as official rules.
5. Applicant marks non-file tasks (recommendation, essay, language test, references) and deadlines.
6. Applicant optionally selects a local file for technical inspection. The first pilot should avoid uploading sensitive files to a server.
7. The checker reports measurable properties and limitations. It does not authenticate credentials, determine merit, or guarantee portal acceptance.
8. Applicant sees outstanding tasks and can return to the opportunity's official application page.
9. Applicant records submission and later outcome if they choose.

## Pilot scope (concierge-first)

Use 1–3 real opportunities with permission to reference official instructions. Recruit 10–20 applicants through opt-in channels. The team manually verifies requirements and helps users create checklists. The existing local image engine can be used only for supported, permitted image operations.

Do not build automated crawling, AI rule extraction, a cloud document vault, provider dashboards, payments, browser extensions or broad integrations for this pilot.

## Required data model (conceptual)

- Opportunity: stable ID, title, provider, country/region, level, official URL, application URL, deadline and status.
- Requirement: opportunity ID, requirement type, exact instruction/evidence excerpt, source URL, country applicability, required/optional/unknown, technical constraints, verification date, reviewer and confidence.
- Application workspace: user ID, opportunity ID, status, start date, target deadline, last activity.
- Requirement task: workspace ID, requirement ID, status, due date, user notes.
- Document slot: requirement task ID, local-only or stored-file mode, file metadata limited to necessary fields, technical check results, user confirmation.
- Submission event: workspace ID, date, destination URL, user-confirmed status, optional reference number only if necessary.
- Change event: requirement ID, prior value, new value, source, detection date, reviewed status.

Sensitive file bytes should remain local in the pilot. Do not store document contents, ID numbers, passport data, grades, health details or recommendation letter contents. Any future cloud storage requires a separate privacy/security/legal design.

## Requirement evidence rules

Each machine-readable rule must identify:
- Exact source URL.
- Direct quoted or faithfully transcribed evidence.
- Date accessed and last verified.
- Country and applicant category.
- Whether the rule is explicit, inferred, user-entered or unknown.
- Whether it can be checked automatically.
- Whether alteration is permitted, prohibited or unknown.

A technical pass is not an eligibility pass or official acceptance. Ambiguous instructions must be marked for human review.

## Pilot outcome measures

Primary: percentage of pilot participants who complete a source-backed application checklist and submit or reach a clearly recorded next step.

Secondary:
- Missing requirements discovered before submission.
- Time from opportunity selection to checklist completion.
- Number of outdated or ambiguous instructions caught.
- Document technical failures caught before portal upload.
- User-reported confidence and support burden.
- Return visits and additional opportunity workspaces.
- Partner staff time saved, where measurable.

Baseline each measure before pilot. Do not claim rejection reduction without sufficient outcome data.

## Stop conditions

Stop or redesign if users primarily want a free one-off compressor, if requirements cannot be verified economically, if Providia cannot supply an active cohort, if competitor products already solve the target workflow well, or if users will not trust a third-party workflow with their application context.

## Integration boundary

No changes to Providia's codebase, database, auth, payments, URLs, SEO or production environment are authorized by this research. First validate the workflow with a clickable or concierge prototype and written data contract. Any later integration must be additive, regression-safe and separately approved.
