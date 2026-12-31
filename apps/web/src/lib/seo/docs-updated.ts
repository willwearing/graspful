/**
 * Date of the last significant change to each docs page: main text, structured
 * data, or links in the page body. Update the date in the same PR as the change.
 * Don't bump it for styling or refactors. Google ignores lastmod values that
 * don't match the page:
 * https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
 */
export const DOCS_UPDATED: Readonly<Record<string, string>> = {
  "/docs/quickstart": "2026-12-11",
  "/docs/how-it-works": "2026-12-11",
  "/docs/mcp": "2026-12-11",
  "/docs/course-schema": "2026-12-04",
  // The shared "Build your own course" links were added to these on Dec 26.
  "/docs/course-creation-guide": "2026-12-26",
  "/docs/cli": "2026-12-26",
  "/docs/api": "2026-12-26",
  "/docs/brand-schema": "2026-12-26",
  "/docs/billing": "2026-12-26",
  "/docs/review-gate": "2026-12-26",
  "/docs/design-guide": "2026-12-26",
  "/docs/glossary": "2026-12-26",
  "/docs/concepts/knowledge-graph": "2026-12-26",
  "/docs/concepts/mastery-learning": "2026-12-26",
  "/docs/concepts/adaptive-diagnostics": "2026-12-26",
  "/docs/concepts/spaced-repetition": "2026-12-26",
  "/docs/concepts/task-selection": "2026-12-26",
  "/docs/concepts/gamification": "2026-12-26",
  "/docs/concepts/learning-staircase": "2026-12-26",
};
