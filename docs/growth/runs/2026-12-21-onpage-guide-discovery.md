# exp-039: make every guide reachable from pages Google recrawls

Date: 2026-12-21. Track: on-page (internal links).

## Evidence

Search Console URL Inspection on all 45 sitemap URLs (Dec 21):

- 12 of 19 blog posts are indexed.
- 5 are "URL is unknown to Google": claude-code-course-generator (Dec 13), add-a-pre-assessment-to-an-online-course (Dec 15), design-a-mastery-learning-course (Dec 18), turn-youtube-videos-into-a-course (Dec 20), turn-a-powerpoint-into-an-online-course (Dec 21).
- 2 are "Discovered - currently not indexed": turn-sops-into-onboarding-training (Nov 29), free-training-platform-for-a-small-team (Dec 11).
- Google last crawled /blog on Nov 28. It crawled /docs on Dec 21. /docs linked to no post.
- Google last downloaded the sitemap on Dec 18. The older unknown posts were already in it, so the sitemap alone does not get a post crawled.

## Change

- /docs lists every guide from the posts registry, so a new post gets a link there on the day it ships.
- Every post ends with three curated related guides. A unit test fails if a post has no inbound related link.

## Hypothesis

Linking all posts from /docs and from related posts will raise indexed posts from 12 of 19 because the seven missing posts have one or two inbound links, mostly from pages Google has not recrawled since they were added.

## Measure

- Fixed on-page score (impressions + 20 x clicks) for the seven missing posts together. Baseline: 0 (Nov 30 to Dec 20).
- Second read: indexed posts of the original 19, by URL Inspection. Baseline: 12.
- Low-data baseline, so the decision rule is keep unless something breaks.
