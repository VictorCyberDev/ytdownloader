# Providia active opportunity funnel and distribution audit

Date of database snapshot: 2026-12-23
Source: Connected Providia Supabase production project, read-only SQL queries. No writes were made.

## Executive finding
Providia has a registered base and measurable web traffic, but the product event model does not yet support a reliable active opportunity-to-application funnel. Traffic is present; repeated high-intent applicant behaviour is thin in captured events. Distribution potential is plausible but not proven at scale.

## Verified database facts

### Registered base and catalogue

| Metric | Value |
|---|---:|
| Auth users / profiles | 299 |
| Profiles created in last 30 days | 38 |
| Opportunity cycles | 528 |
| Cycles marked live | 257 |
| Cycles marked expired | 187 |
| Cycles marked closed | 62 |
| Cycles marked archived | 20 |
| Cycles marked rejected | 2 |
| Live cycles verified and unchanged | 177 |
| Live cycles source-confirmed but change state unknown | 80 |
| Opportunity source records | 516 |
| Sources marked official | 516 |
| Sources marked active | 510 |
| Sources checked in last 30 days | 258 |
| Applications table rows | 0 |

Counts are database state, not proof every cycle is open or suitable for every applicant. The 80 source-confirmed cycles with unknown change state must not be presented as equally verified as the 177 verified/unchanged cycles.

### Web analytics, last 30 days

| Event kind | Events | Unique visitor IDs | Sessions |
|---|---:|---:|---:|
| view | 2,484 | 1,495 | 1,598 |
| time | 1,693 | 569 | 599 |
| event | 238 | 51 | 52 |

These are analytics identifiers and sessions, not necessarily deduplicated humans or MAU.

Top page visitor IDs in the last 30 days: /login 463; /signup 151; / 95; /tools/scholarship-recommendation-letter 67; /app 51; /onboarding 45; /app/explore 34; /app/me 29; /app/career 17; /app/learn 17; /scholarships 14; /app/applications 9. This shows login/signup exposure but not completed registration or retained use.

### Product journey events, last 30 days

| Action | Events | Anonymous visitor IDs |
|---|---:|---:|
| view | 1,062 | 835 |
| time | 724 | 330 |
| onboarding_done | 106 | 29 |
| onboarding_intent | 34 | 34 |
| signup_google | 27 | 27 |
| signup_email | 10 | 10 |
| start_application | 13 | 10 |
| vault_add | 15 | 4 |
| scholarship_official_click | 6 | 5 |
| scholarship_signup_intent | 6 | 6 |
| scholarship_workspace_intent | 6 | 1 |
| save_scholarship | 2 | 1 |
| goal_added | 5 | 1 |
| search | 1 | 1 |
| scam_check | 1 | 1 |

Caveat: product_journey_events had zero non-null user_id values in the sample; events are anonymous_id-based. Counts are not guaranteed to represent distinct registered people, and event names may be incomplete.

### Acquisition sources, last 90 days

Grouped by utm_source, else referrer, else direct_or_unknown:
- direct_or_unknown: 3,009 sessions / 3,061 visitor IDs
- google.com: 289 sessions / 300 visitor IDs
- chatgpt.com: 110 sessions / 102 visitor IDs
- aocr.org: 31 sessions / 31 visitor IDs
- com.google.android.gm: 22 sessions / 20 visitor IDs
- bing.com: 20 sessions / 19 visitor IDs
- lifecycle: 17 sessions / 17 visitor IDs
- perplexity: 7 sessions / 5 visitor IDs

This mixes referrer hosts and campaign labels, not a clean channel taxonomy. Direct/unknown dominates and is not proof of brand demand.

### SEO acquisition funnel aggregate

The seo_acquisition_funnel table spans 2026-10-12 through 2026-12-20:
- 3,230 landing sessions
- 344 organic landing sessions
- 328 opportunity-view sessions
- 6 save-intent sessions
- 0 eligibility-intent sessions
- 0 eligibility-check sessions
- 17 attributed signups
- 0 attributed users with save action
- 0 attributed users with eligibility check
- 0 attributed paid users

Last 90 days by source:
- organic_search: 344 sessions, 136 opportunity-view sessions, 8 signups
- chatgpt.com: 109 sessions, 22 opportunity-view sessions, 1 save-intent session, 7 signups
- referral: 54 sessions, 3 opportunity-view sessions, 1 signup
- unknown: 2,699 sessions, 163 opportunity-view sessions, 5 save-intent sessions, 0 attributed signups

Do not derive a single conversion rate without validating deduplication and attribution logic. SEO and ChatGPT referrals are promising small sources, not yet scaled channels. The aggregate records zero eligibility checks and paid conversions.

### Growth instrumentation
The dedicated growth_events table contained one event in the last 90 days and zero user-linked growth events. It is not a functioning behavioural funnel source for this period.

## Distribution interpretation

### Supported
- 299 registered accounts and 38 new profiles in the last 30 days.
- 1,495 unique visitor IDs and 1,598 sessions in last-30-day first-party analytics.
- Organic search: 344 sessions and 8 attributed signups in the 90-day SEO aggregate.
- ChatGPT referrals: 109 sessions and 7 attributed signups in the same aggregate.
- Some visitors start applications and add vault documents, but measured event volume is low.

### Not supported
- 299 registered accounts does not mean 299 active applicants.
- Analytics visitors are not verified unique humans or MAU.
- Current data does not establish how many applicants viewed, saved, checked eligibility, prepared documents, submitted or received a decision.
- The queried referral funnel has zero rows in the last 90 days; partner distribution is not demonstrated.
- GSC Wizard returned subscription_required; no Search Console clicks/impressions are claimed here.
- No evidence supports a reliable paid conversion or willingness-to-pay estimate.

## Measurement repairs required before pilot
1. Reconcile anonymous_id to authenticated user_id after signup without exposing PII in analytics.
2. Define canonical events: opportunity_list_view, opportunity_detail_view, eligibility_check_started/completed, save_opportunity, application_started, document_added, readiness_check_completed, official_apply_click, application_submitted, outcome_recorded, referral_share and partner_referral.
3. Capture opportunity_id, session_id, source/medium/campaign, landing_path, coarse country, product surface and occurred_at consistently.
4. Deduplicate retries and repeated page views; define user- and session-level funnel windows.
5. Make events consent-aware; exclude document contents, identity data, credentials and sensitive application information.
6. Build weekly cohorts: signup → profile complete → opportunity view → save → eligibility check → application start → official apply click → return in 7/30 days.
7. Add channel-level cohort reporting and partner link attribution.
8. Do not change production schema or instrumentation as part of this audit; prepare a reviewed implementation plan first.

## Pilot implications
A concierge pilot can run without waiting for a full new product, but must manually log each stage and obtain participant consent. Recruit via opt-in audience and/or partner introductions. Do not infer success from page views or survey enthusiasm.

Suggested first pilot outcome: 10 recruited applicants, each bringing one real opportunity they intend to apply for. Measure source verification, requirements understood, missing-item identification, time to prepare, completed official apply click and 7-day follow-through. Do not collect passwords, identity documents or full application files. Success requires real next-step completion and at least one channel/partner committing to repeat distribution.
