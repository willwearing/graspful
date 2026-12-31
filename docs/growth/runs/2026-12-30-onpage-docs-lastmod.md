# exp-046: sitemap lastmod for docs pages

- Track: on-page (backlog H88)
- Change: the 19 `/docs/*` sitemap entries report `lastmod` from `apps/web/src/lib/seo/docs-updated.ts`. `/docs` and the other marketing pages still omit it.
- Hypothesis: Adding an accurate lastmod to the docs entries will raise the group score because Google has not recrawled 11 of them since August and can't see that they changed.

## Evidence (URL Inspection, Dec 30, 2026)

Nine pages are "Crawled - currently not indexed". Google last crawled them Aug 19 to 24, 2026: how-it-works, cli, brand-schema, design-guide, and the concept pages knowledge-graph, adaptive-diagnostics, spaced-repetition, task-selection and gamification. Glossary and mastery-learning are indexed, with last crawls on Aug 24 and Aug 26.

After posts got lastmod (exp-041, Dec 24) and more internal links (exp-039, Dec 22), indexed posts went from 12 of 19 to 21 of 21. That fits the hypothesis. It does not prove the cause.

## Dates

Google counts a change to main content, structured data or links as significant ([source](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)). Each date is the last such change in git. Fifteen pages got the "Build your own course" links on Dec 26 (exp-042). The other four have their own next steps and use their last content change.

## Measure

Group score for `/docs/*` over 21 days, plus indexed docs pages out of 19 (10 today).

Baseline, Dec 9 to 29: 63 (63 impressions, 0 clicks, position 18.6). The window ends Jan 22, 2027. Caveat: /docs/mcp and /docs/course-schema supply 49 of the 63 impressions.
