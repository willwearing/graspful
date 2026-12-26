# Conversion: a build step on every docs page (exp-042)

Friday run for the week ending Dec 25, 2026 (ran Dec 26).

## Evidence (PostHog project 345138)

- The Dec 24 sign-up landed on /docs/concepts/knowledge-graph and read five other docs pages. None of the docs pages on that path had a tracked link to sign-up except /docs/how-it-works. The visitor went to the home page, then /pricing, and clicked "Create free account" there.
- The Dec 11 creator read /docs/course-creation-guide six times after signing up. Its "Next steps" had no quickstart link, which is the step a new creator needs next, and no sign-up link.
- 28 days before the change, on the 16 pages that change: 11 visitors, 32 pageviews, 0 CTA clickers.

## Change

`DocPage` closes with one shared block, "Build your own course": quickstart and "Create free account to import and publish". Clicks report as `landing_cta_clicked` with location `docs_next_step`. Four pages opt out because they already cover these steps: quickstart, how-it-works, course-schema, mcp.

## Measure

CTA clickers divided by visitors on the changed pages, 14 days before and after deploy. Expect low data (under 50 visitors). Keep, because the missing next step is a clear gap.
