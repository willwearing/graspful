# Content brief: Git-based course authoring (exp-018)

Date: 2026-12-01 (seo loop, Monday research run that started Nov 30 local time)
Page: /blog/git-based-course-authoring
Content plan item: new, from this week's signal

## Target question and phrases

- Main: "git-based course authoring"
- Secondary: "version control for elearning", "course as code", "elearning version control"

## Demand proof

- Signal: r/instructionaldesign, Nov 25, 2026, "Has anyone tried Git-based course authoring?" (an instructional designer running MDX plus a React player, asking who else does this).
- Google top 10 for "git-based course authoring" (serper, US, Nov 30): that Reddit thread is position 1. The rest are Git training courses (boot.dev, Microsoft Learn, ONLC) and one authoring tool repo. No page answers the question.
- Google top 10 for "course as code yaml version control e-learning authoring": eLearning Industry and Articulate community posts on file naming and backups, a 2022 Reddit thread, tool roundups (360Learning, D2L).
- No keyword volume pulled (long tail; SE Ranking returned none for similar phrases in November).

## Gap

No result shows a working pipeline. None covers what happens to learner progress when a new version ships.

## What the page has that the top 10 don't

1. Decision table: authoring tool file vs MDX and own player vs course YAML with a hosted runtime.
2. Real output from `validate`, `describe`, `review` and a real validation failure (@graspful/cli 0.3.0, content/courses/examples/sql-fundamentals.yaml, run Nov 30).
3. Two example GitHub Actions workflows (pull request checks, publish on merge). Marked as examples; not run in CI here.
4. Learner progress rules on update (`--replace`, `--archive-missing`).
5. A plain limits section (no SCORM or xAPI export).

## Claims verified against code

- validate exits 1 on errors, review exits 1 unless passed: packages/cli/src/commands/validate.ts, review.ts.
- `--format json` global option: packages/cli/src/index.ts. Output shape from a live run.
- GRASPFUL_API_KEY read before saved credentials: packages/client/src/credentials.ts resolveCredentials.
- import flags --org, --publish, --replace, --archive-missing: packages/cli/src/commands/import.ts.
- New course is a draft by default; --publish runs the server review; failed publish returns nonzero: /docs/cli import section and import.ts.
- Replace import blocks removals without archiveMissing ("can wipe learner progress"); archiveMissing retires content and keeps learner state: backend/src/knowledge-graph/course-importer.service.ts.
- 28 commits to content/courses/posthog-use-case-selling.yaml since 2026-04-08: git log. Repo is public (gh repo view).
- No SCORM or xAPI export: no match in apps, packages or backend/src.
- The answer-key diff is an illustration built from the example file, not a real commit.
- Not claimed: time savings, team sizes, LMS integrations.

## Cost

serper x2 $0.002.
