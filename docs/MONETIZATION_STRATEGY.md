# Monetization strategy

Status: research hypothesis. No payment system should be built in MVP.

## Free core
- Single-image compression.
- Common size ceilings.
- Format conversion.
- Basic resizing when implemented.
- Small batch queue.
- No watermark.
- No forced account.

The free product is the acquisition engine. A user with one urgent file should be able to complete the job without payment.

## Potential future paid products
### Pro batch
Higher batch limits, reusable recipes, naming rules, folder workflows and faster queue management.

### Agency workspace
Client-specific recipes, team seats, repeatable output standards and export history (without retaining image contents by default).

### Developer API
Only if server-side processing is truly required by customers. It introduces cost, security and privacy obligations; do not build it speculatively.

### E-commerce workflow
Catalog image presets, bulk output variants, naming conventions and platform-specific image dimensions.

## Unit economics
Browser-side processing keeps image compute costs near zero, but hosting, bandwidth, support, analytics, payment fees and future developer/API infrastructure still need modeling.

Do not monetize through aggressive ads that damage task completion or trust.

## Validation before charging
- Demonstrate repeated professional usage.
- Interview users about current manual time and alternative spend.
- Test demand for batch/recipe features.
- Estimate support cost and infrastructure cost.
- Run pricing tests only with a real value proposition.

## Decision
No subscriptions, payment gateway, authentication or cloud storage in the first release.
