# Conversion: say what Graspful costs on /pricing (exp-048)

Friday run for the week ending Jan 1, 2027.

## Evidence (PostHog project 345138, graspful.ai and www)

- Last 7 days: 10 visitors, 0 CTA clickers, 0 sign-ups.
- /pricing is the second most visited page: 11 visitors in 60 days, 6 in 28 days, 3 in 14 days. One person clicked a tracked CTA there (Dec 24, and that visitor signed up).
- The page said "Start with a free account" and "Paid subscriptions are not available yet". It never gave a price, and it did not say what publishing or learners cost.
- The quickstart and agents links at the bottom were not tracked, so a creator who took the no-account route did not show in the funnel.

## Change

- The intro on graspful.ai/pricing says "Graspful costs $0 today".
- A new block lists the cost of each step: draft, publish, learners, and the creator's own AI agent.
- A button, "Draft a course with no account", goes to the quickstart. It and the two bottom links report `landing_cta_clicked` with location `pricing_quickstart` or `pricing_agents`.
- Academy sites and the home page pricing block keep their copy.

## Claims checked in code

- No plan limits: `MinPlan` and `SubscriptionGuard` exist in `backend/src/billing`, but no controller uses them. An organization with no subscription resolves to the free plan.
- Learners pay nothing: `backend/src/student-model/enrollment.service.ts` has no price or payment step.
- No paid plans or payouts: `/docs/billing`.
- The creator supplies the agent: no package in the repo depends on a model provider's SDK.
- Draft, validate and review need no account; publish needs 10/10: root `CLAUDE.md` and `packages/shared/src/quality-gate.ts`.

When billing opens, update the `costs` list in `pricing-content.tsx`.

## Measure

CTA clickers divided by visitors on /pricing, 14 days before and after deploy. Baseline: 1 of 3. Two more links count as CTA clicks after this change, so compare `pricing_free` clicks separately. Expect low data (under 50 visitors). Keep, because a pricing page with no price is a clear gap.
