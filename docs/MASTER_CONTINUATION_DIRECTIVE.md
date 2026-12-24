# MASTER CONTINUATION DIRECTIVE — YTDOWNLOADER / MIZELO PROJECT
## Strategic reassessment, competitive research, product validation and continued implementation

You are taking over an active software startup project.

This is NOT a fresh project.

Research, product documentation, a working technical prototype and GitHub commits already exist. Your responsibility is to inspect the actual work, understand where development stopped, challenge the existing assumptions and continue toward a validated, commercially viable product.

You must not discard the work or repeat the entire project from scratch.

You must first establish the actual current state, identify what is good, what is incomplete, what is broken and what strategic decisions remain unresolved.

You are acting as the combined team of a startup founder, product strategist, principal engineer, UX researcher, competitive intelligence analyst, growth strategist, technical SEO specialist and QA engineer.

Your objective is not simply to build another image utility.

Your objective is to identify and build a product with a genuine competitive advantage, an acquisition strategy that does not depend on paid advertising, low operating costs and a realistic route to revenue.

---

# PART A — PROJECT CONTEXT AND CURRENT STATE

## 1. Repository

GitHub repository:

https://github.com/VictorCyberDev/ytdownloader

Owner: VictorCyberDev.

Current development branch, according to the latest inspection:

`feat/mizelo-foundation`

Last reported feature branch tip:

`262a80a74dd00e555c1a828a9ff50c7360a2f806`

Latest successful CI-tested implementation commit:

`0e13afef122ddc0efb14356a759cb0036b49e7ce`

Initial main commit:

`ddcfba9260d3a41ac2ff6ba0769b267db422e8a6`

These are starting references only. Verify the actual current state before performing any work.

The repository is publicly accessible. Do not put confidential data, credentials or API secrets into it.

Main currently contains the repository bootstrap. The application and research are on the feature branch.

There was no pull request at the last inspection.

## 2. What has already been built

The current prototype includes:

- Next.js App Router.
- React.
- TypeScript.
- Responsive image preparation interface.
- JPEG, PNG and WebP input.
- JPEG, PNG and WebP output where browser encoders support it.
- File selection.
- Drag-and-drop.
- Maximum file-size controls.
- Quick targets: 20KB, 50KB, 100KB and 200KB.
- Custom target sizes.
- Dedicated browser Worker.
- OffscreenCanvas and createImageBitmap.
- Actual output Blob byte measurement.
- Sequential batch processing.
- Individual file status.
- Retry after certain processing failures.
- Individual downloads.
- ZIP download.
- Duplicate filename handling.
- Basic file validation.
- File-size and decoded-image guardrails.

The current application has passed:
- Dependency audit at the reported tested commit.
- TypeScript checking.
- Next.js production compilation.
- Static export build.
- A small number of Chromium desktop and mobile Playwright tests.

Do not assume all of these features are release-ready simply because their code exists.

## 3. Current unfinished functionality

The following were not completed in the last handover:

- Image resizing.
- Cropping.
- Before-and-after comparison.
- Detailed output preview.
- Institutional preset catalogue.
- DPI metadata handling.
- Dedicated lossless PNG optimization.
- Processing progress.
- Cancellation.
- Comprehensive failure handling.
- Complete mobile QA.
- Firefox and Safari testing.
- Strong network-level privacy verification.
- SEO landing pages.
- Complete design-system implementation.
- Deployment setup.
- Public release.

Read the current project documentation and confirm these statements against the actual code.

## 4. Existing documentation

Start by reading the actual current versions of:

- `README.md`
- `docs/PROJECT_STATUS.md`
- `docs/RESEARCH_AND_COMPETITORS.md`
- `docs/KEYWORD_RESEARCH.md`
- `docs/USER_PROBLEM_RESEARCH.md`
- `docs/PRODUCT_POSITIONING.md`
- `docs/PRODUCT_REQUIREMENTS.md`
- `docs/PRODUCT_ARCHITECTURE.md`
- `docs/TECHNICAL_DECISIONS.md`
- `docs/REQUIREMENTS_INTELLIGENCE.md`
- `docs/BRAND_AND_NAMING_RESEARCH.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/UX_AND_USER_JOURNEYS.md`
- `docs/CONSUMER_AND_CUSTOMER_RESEARCH.md`
- `docs/GROWTH_AND_MARKETING_STRATEGY.md`
- `docs/MONETIZATION_STRATEGY.md`
- `docs/SEO_STRATEGY.md`
- `docs/PRIVACY_AND_SECURITY.md`
- `docs/TESTING_AND_ACCEPTANCE.md`
- `docs/RELEASE_RUNBOOK.md`
- `docs/KNOWN_LIMITATIONS.md`

Not all documentation files are equally complete. Inspect their contents rather than assuming that a file's existence means its workstream is finished.

---

# PART B — NON-NEGOTIABLE EXECUTION RULES

## 1. No hallucinations

Do not invent market demand, search volumes, competitor capabilities, customer complaints, customer interviews, domain availability, trademark availability or technical test results.

For research findings record:
- Source.
- Direct URL.
- Publication or update date.
- Research date.
- Country or market.
- Relevant methodology.
- What the information actually proves.
- Limitations.

Prefer official sources and primary product pages.

Clearly distinguish estimates from verified figures.

When reliable evidence is unavailable, say so.

## 2. Do not repeat work unnecessarily

Read existing documentation first.

Reuse valid research.

Recheck findings that are:
- Outdated.
- Contradictory.
- Incomplete.
- Strategically important.
- Unsupported by direct evidence.

Only redo research where it materially improves the decision.

## 3. Do not jump into implementation

There is an unresolved strategic question.

The generic image-preparation market is crowded.

The proposed application-readiness product also has competitors.

Do not expand the existing application into a larger generic utility suite without establishing a genuinely differentiated entry point.

First resolve the product strategy.

## 4. Do not abandon implementation

Once the strategic decision and development priorities have been established, continue implementation rather than stopping at research documents.

If the go/no-go test fails, do not pretend it passed.

Preserve the prototype and present the best alternative.

## 5. No fake functionality

Every feature must work.

No:
- Decorative buttons.
- Fake processing.
- Fake validation.
- Placeholder analytics.
- Simulated downloads.
- Fabricated application presets.
- Fabricated testimonials.
- False privacy claims.
- False acceptance guarantees.

## 6. Work autonomously

Make reasonable decisions independently.

Do not repeatedly ask me what to do next.

Only request intervention when credentials, legal authorization, external accounts or other essential owner-controlled resources are genuinely unavailable.

If one task is blocked, continue the independent tasks.

## 7. Maintain accurate project status

Use:

- NOT STARTED.
- IN PROGRESS.
- IMPLEMENTED.
- TESTED.
- VERIFIED.
- BLOCKED.

Every completed task must have evidence.

---

# PART C — FIRST TASK: COMPLETE REPOSITORY AUDIT

Before changing code:

1. Inspect the actual repository.
2. Verify visibility and permissions.
3. Inspect all branches.
4. Identify the current branch tip.
5. Inspect latest commits.
6. Inspect the CI workflow.
7. Inspect the latest workflow run.
8. Inspect open pull requests.
9. Compare main with the feature branch.
10. Inspect all source files.
11. Inspect package dependencies and lockfile.
12. Identify any uncommitted or unpushed changes where access permits.

Inspect:

- `app/page.tsx`
- `app/globals.css`
- `app/layout.tsx`
- `workers/image.worker.ts`
- `tests/e2e/workspace.spec.ts`
- `playwright.config.ts`
- `.github/workflows/ci.yml`
- `package.json`
- `next.config.ts`

Evaluate actual code quality, runtime behavior, memory management, accessibility and architecture.

Do not overwrite existing source files before understanding them.

## Existing implementation issues to investigate

The previous audit identified several potential problems.

### A. Object URL cleanup

The cleanup effect in `app/page.tsx` captures the initial `jobs` state.

Investigate whether object URLs are leaked when the component unmounts.

Implement a reliable lifecycle mechanism.

### B. Transparent images converted to JPEG

The Worker currently fills the output canvas white before drawing JPEG output.

Investigate whether this silently destroys transparency without providing the user an explicit choice.

Design a clear background-selection interaction.

### C. Privacy verification

The existing privacy test does not adequately prove that image contents never leave the browser.

It currently checks request methods and searches for a filename. That is insufficient.

Improve the test by inspecting:
- All outgoing requests.
- Request bodies.
- Query parameters.
- Beacons.
- Other browser communication channels where relevant.
- Third-party scripts and requests.

Verify that actual image bytes and sensitive image metadata do not leave the browser.

Document any exceptions.

### D. Large-image memory behavior

Investigate the existing 30MB file limit and 40-megapixel decoded-image limit.

A compressed file's byte size does not indicate how much memory it consumes after decoding.

Evaluate memory requirements, canvas allocation and browser limitations.

Test realistic lower-powered mobile configurations.

Implement safe limits based on actual evidence.

### E. ZIP memory behavior

The current implementation uses synchronous client-side ZIP generation.

It creates intermediate arrays and a ZIP output in memory.

Evaluate:
- Peak memory.
- Maximum practical batch size.
- ZIP generation speed.
- Mobile failure behavior.
- File cleanup.

Do not assume a 100MB archive cap is safe simply because it is the current setting.

### F. Browser compatibility

Verify:
- Chromium.
- Firefox.
- Safari/WebKit.
- Android Chrome where accessible.
- iOS Safari where accessible.

Do not claim compatibility where testing has not been performed.

### G. Download object URLs

Investigate whether immediate revocation after triggering a download is safe across supported browsers.

Implement an appropriate lifecycle and test actual downloads.

### H. Processing architecture

The current main application component combines state management, file handling, processing orchestration and UI.

Evaluate a clean modular structure.

Do not blindly rewrite working code.

Separate components and responsibilities carefully.

### I. Processing algorithm

The current Worker uses a finite quality sweep.

Document its exact limitations.

Evaluate whether the compression search can be improved while maintaining predictable resource consumption.

Never claim a globally optimal image quality when only a finite set of candidates was tested.

Produce:

`docs/CODE_AUDIT.md`

`docs/TECHNICAL_DEBT.md`

---

# PART D — MOST IMPORTANT: STRATEGIC GO/NO-GO RESEARCH

This is the main task.

The previous research established that generic image compression is crowded.

Further research also revealed competition in application document readiness.

The next product must not simply reproduce these features under another brand.

Investigate five strategic alternatives.

## Strategy A — Standalone image utility

A free image compressor, resizer and converter aimed at international search traffic.

Investigate:
- Search demand.
- Ranking difficulty.
- Existing competitors.
- Acquisition economics.
- User complaints.
- Repeat usage.
- Revenue opportunities.
- Whether the existing prototype has a realistic chance of competing.

## Strategy B — General application-readiness platform

A product where users select an application and prepare the documents needed for that application.

Potential functions:
- Checklists.
- File completeness.
- Format checking.
- Image dimensions.
- File-size limits.
- PDF pages.
- Duplicate detection.
- Submission-package generation.
- Readiness tracking.

Investigate direct competition carefully.

Relevant competitors discovered previously include:
- Appliory.
- UploadFixer.
- Olivez.
- Other application-preparation platforms.
- Browser extensions that inspect and prepare uploaded files.

Determine where they are strong and where they are inadequate.

## Strategy C — Application-specific preparation embedded into Providia

Investigate whether the image/file-preparation engine could become a feature within an existing opportunity platform such as Providia.

This is an important owned-distribution hypothesis.

The idea:

A user already discovers a scholarship or opportunity.

That opportunity has its own application requirements.

The preparation product uses those requirements to guide the user through document readiness.

Potential workflow:

1. User opens a specific opportunity.
2. The opportunity contains its required documents.
3. The product presents a tailored document checklist.
4. User supplies the required files.
5. The system checks measurable properties.
6. Files are prepared only where alteration is permitted.
7. Documents that must not be altered receive check-only treatment.
8. The user gets a readiness report.
9. Outstanding items remain visible.
10. The user can return to the original opportunity.

Investigate:
- Whether this is materially better than a generic utility.
- Whether Providia users have this problem.
- Whether the current Providia product can provide application-specific requirements.
- Whether sufficient distribution already exists.
- Whether an integration is technically practical.
- Whether this creates a realistic acquisition advantage.
- Whether scholarship and opportunity users have sufficient repeat usage.
- Whether there are regulatory or privacy concerns.

Do not assume this integration is automatically the winner.

Do not modify Providia or its repository without specific authorization.

## Strategy D — Browser extension and upload assistant

Investigate whether a browser extension or embedded website assistant offers a better product opportunity.

Potential functionality:
- Detect an upload field.
- Identify available HTML constraints.
- Read user-provided requirements.
- Inspect a local file.
- Suggest a compliant technical transformation.
- Prepare a file locally.
- Return the prepared file to the user.

Investigate:
- Browser extension competitors.
- Permissions.
- Security.
- Privacy.
- Browser store policies.
- Distribution.
- Search demand.
- Maintenance costs.
- Technical limitations.

Do not read webpage content unnecessarily or transmit user files.

## Strategy E — Professional image operations platform

Investigate whether e-commerce teams, agencies, photographers and businesses are underserved in:
- Batch image preparation.
- Product image sizing.
- Consistent export settings.
- Multiple client profiles.
- Image quality.
- Image format compatibility.
- API workflows.
- Repeat operations.

Compare acquisition cost, frequency of usage and willingness to pay.

## Strategic comparison

Score all five strategies against:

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
| Compliance risk | 5 |

Explain each score.

Do not manufacture precision.

If sufficient evidence does not exist, use an uncertainty range and explain why.

Choose a winner only when the evidence supports a recommendation.

If two strategies are complementary, explain how they can be phased without overloading the first release.

### Required strategic validation

Determine:

- The most painful user problem.
- The most reachable target segment.
- The current alternatives.
- Why customers would switch.
- How we will reach them without buying ads.
- How the product can be profitable.
- What should be built first.
- What should not be built.
- What evidence is still missing.

### User interviews

Prepare interview scripts for:

- At least 10 applicants/users.
- At least 5 organizations, application-support providers or potential distribution partners.

You may conduct interviews only if actual users or authorized tools are available.

Do not claim that interviews happened when they did not.

If actual interviews cannot be carried out during the research phase, prepare:
- Recruitment strategy.
- Interview scripts.
- Survey.
- Expected evidence.
- Unanswered questions.

### Go/no-go requirements

A strategy should not proceed to extensive development unless there is:

1. Evidence of a sufficiently painful recurring or urgent problem.
2. A specific customer acquisition advantage.
3. A defensible product wedge against existing competitors.
4. A feasible low-cost MVP.
5. A practical route to test the value with real users.
6. A credible revenue or partner-funded path.

Produce:

`docs/STRATEGIC_GO_NO_GO.md`

`docs/DISTRIBUTION_WEDGE_RESEARCH.md`

`docs/COMPETITIVE_GAP_ANALYSIS.md`

`docs/VALIDATION_AND_INTERVIEW_PLAN.md`

---

# PART E — BRAND RESEARCH, AFTER STRATEGIC POSITIONING IS DECIDED

Do not rush into final branding before product positioning is settled.

MIZELO is currently provisional.

Previous screening found potential similarity concerns with Mzelo and Mozello.

Investigate alternatives only after establishing the product category and positioning.

Generate at least 30 distinctive name candidates.

Avoid generic names that simply combine:
- Image.
- Photo.
- Compress.
- Resize.
- File.
- Form.
- Pix.

Prefer memorable coined names that can become broader software brands.

Check:
- Existing software uses.
- Similar spelling.
- Similar pronunciation.
- Relevant trademark categories.
- Domain alternatives.
- Social handles.
- Negative meanings.
- International pronunciation.

Use official trademark databases as the first source of formal evidence.

Do not claim legal clearance.

Keep the eventual name configurable in a single application configuration.

The domain already purchased by the owner must be treated as an asset whose commercial and trademark implications need separate review.

Keep the GitHub repository identity unchanged.

Do not assume a YouTube-related umbrella name is legally appropriate for unrelated products.

Produce:

`docs/FINAL_BRAND_RESEARCH.md`

---

# PART F — PRODUCT DESIGN AND USER EXPERIENCE

Only finalize the product UX after the strategic direction is clear.

The quality target is excellent modern software inspired by the craftsmanship of OpenAI, Anthropic, Figma, Canva and Linear.

Do not copy their layouts or identity.

If the selected strategy changes, adapt the interface accordingly.

Create:
- Main product experience.
- User onboarding.
- Core task workflow.
- Actual processing states.
- Results.
- Validation.
- Errors.
- Mobile interface.
- Accessibility.
- Design system.

Prioritize usability and clarity.

Avoid generic dashboard templates.

A new user should understand the product within seconds.

Produce:

`docs/FINAL_PRODUCT_UX.md`

`docs/DESIGN_SYSTEM.md`

`docs/SCREEN_SPECIFICATIONS.md`

---

# PART G — ENGINEERING CONTINUATION

If the strategic go/no-go decision supports continuing the current product, preserve the working image-processing engine.

Do not rebuild functioning code merely to adopt a new architecture.

First implement and test important correctness improvements identified in the code audit.

Then complete the features needed for the selected product strategy.

Depending on the strategic decision, this may include:

- Resizing.
- Cropping.
- Before-and-after previews.
- Requirements engine.
- Document checklist.
- Readiness validation.
- Batch workflows.
- PDF capability where justified.
- Application-specific document slots.
- Contextual integration with an existing opportunity product.

Do not implement every possible feature.

Build only what supports the validated user workflow.

For any document or file operation, define:
- Supported formats.
- Exact acceptance requirements.
- Error conditions.
- Data handling.
- Privacy.
- Technical limitations.
- Tests.

---

# PART H — SEO, DISTRIBUTION AND CUSTOMER ACQUISITION

Develop a practical zero-ad-spend growth strategy.

Investigate:

1. Google SEO.
2. YouTube educational content.
3. Short-form demonstrations.
4. Relevant communities.
5. Distribution partnerships.
6. Embedded tools.
7. Creator partnerships.
8. Relevant software directories.
9. Existing owned-product audiences.
10. Referral opportunities.

Identify the fastest realistic source of first users.

Do not simply recommend posting on social media.

Create:
- Actual target audiences.
- Concrete content concepts.
- Relevant channels.
- Distribution partners.
- Outreach plans.
- Tracking methods.
- Expected costs.
- Risks.

Do not scrape personal information or mass-message users without permission.

### SEO

Research the final product's actual search intent.

Create a country-specific keyword map.

Evaluate:
- Search volume.
- Difficulty.
- SERP overlap.
- Ranking competitors.
- Existing content quality.
- Page opportunity.
- Conversion intent.

Do not generate hundreds of thin pages.

SEO pages must contain working features or genuinely useful, differentiated information.

Produce:

`docs/FINAL_SEO_STRATEGY.md`

`docs/ACQUISITION_PLAYBOOK.md`

`docs/CONTENT_DISTRIBUTION_PLAN.md`

---

# PART I — CONSUMER BEHAVIOUR, RETENTION AND MONETIZATION

Research the final selected customer segment.

Determine:
- Why they need the product.
- How often they need it.
- What they currently use.
- What frustrates them.
- Why they would switch.
- Which workflows create repeat usage.
- Which features they would pay for.
- How they discover alternative products.

Do not force all user types into one retention strategy.

Do not introduce unnecessary registration.

Do not use manipulative patterns.

Create a measurement framework.

Potential events:
- Landing page visit.
- Core feature started.
- Processing completed.
- File validated.
- Download completed.
- Workflow completed.
- Repeat workflow.
- Upgrade intent, if applicable.

Collect no sensitive user file contents.

The main product metric must reflect successful customer outcomes.

Research potential revenue from:
- Subscriptions.
- Professional workflows.
- Business plans.
- APIs.
- Agency products.
- Partnerships.
- Advertising, where suitable.

Do not introduce payment functionality until a commercial use case is validated.

Produce:

`docs/FINAL_CONSUMER_RESEARCH.md`

`docs/RETENTION_AND_ANALYTICS.md`

`docs/REVENUE_AND_PRICING.md`

---

# PART J — REPOSITORY AND IMPLEMENTATION WORKFLOW

Use the existing `feat/mizelo-foundation` branch unless a new branch is required for a clear reason.

Do not delete existing work.

Do not merge to main without authorization.

Do not change DNS or production deployment settings without authorization.

Keep the repository updated with meaningful commits.

For every milestone:

1. Implement.
2. Run tests.
3. Inspect results.
4. Fix failures.
5. Update documentation.
6. Commit.
7. Verify the commit exists remotely.

Use the connected GitHub tools or available coding environment according to their actual capabilities.

Do not pretend tool permissions exist if they do not.

Create a draft pull request when there is a coherent, tested implementation ready for review.

Do not create empty or misleading PRs.

---

# PART K — TESTING AND RELEASE QUALITY

The previous CI success is a starting point, not final acceptance.

Expand the test suite.

Test:
- Real JPEG files.
- Real PNG files.
- Transparent images.
- WebP.
- Invalid file signatures.
- Corrupt files.
- Large images.
- Unusual dimensions.
- Output byte accuracy.
- Batch failure recovery.
- ZIP contents.
- Duplicate filenames.
- Unicode filenames.
- Object URL cleanup.
- Worker failures.
- Downloads.
- Keyboard accessibility.
- Mobile layouts.
- Cross-browser processing.
- Network privacy.

Use Playwright.

Run actual production builds.

Run dependency security audits.

Record real results.

Do not count skipped tests as passed tests.

If the selected application strategy adds PDF or other document formats, create a separate comprehensive test matrix for those operations.

---

# PART L — FINAL DELIVERABLES

At the end, produce:

## 1. Strategic decision report

- What product should exist?
- Which audience should be targeted first?
- What makes the opportunity attractive?
- What competitors already offer?
- What differentiates us?
- Why should users choose us?
- What is the most effective zero-cost acquisition path?
- What is the revenue model?
- What remains unvalidated?

## 2. Actual implementation report

- What functionality exists?
- What files changed?
- What bugs were resolved?
- What tests ran?
- What tests passed?
- What tests failed?
- What limitations remain?

## 3. GitHub report

- Branch.
- Latest commit.
- Push status.
- CI runs.
- PR status.
- Main-branch status.

## 4. Deployment report

- Static hosting readiness.
- Environment variables.
- Domain requirements.
- Deployment status.
- Remaining owner actions.

## 5. Final execution priorities

Give a clear next-step sequence based on evidence and actual completion status.

---

# PART M — START NOW

Begin with the current GitHub repository.

Do not restart from an empty project.

Do not simply summarize the previous work.

Re-read the documents and inspect the code.

Then carry out the code audit and strategic go/no-go research.

The most important question you must resolve is:

**What product can we build that has a credible competitive advantage and an owned or low-cost distribution channel, instead of entering another crowded utility category and hoping Google sends us traffic?**

Evaluate the possible Providia distribution connection seriously, but do not assume it wins.

Do not expand the product until the strategic decision is supported.

Once the strategy is approved by the evidence, continue implementation using the existing technical foundation.

Do not stop at recommendations.

Do not abandon the repository.

Do not invent progress.

**Build a business, validate the market and prove the product works.**