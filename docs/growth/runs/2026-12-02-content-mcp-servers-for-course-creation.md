# Content brief: MCP servers for course creation (exp-019)

Date: 2026-12-01 (scheduled run, Tuesday; deploy 2026-12-02 UTC)
Track: content. Content plan item #14 (moved ahead of #6, see below).

## Target question
What MCP servers exist for building courses, and which one fits my job?

## Demand proof
- Frozen AI prompt "MCP server that lets Claude Code build and publish a course" (implementation stage). Dec 1 AI visibility: Google AI Mode cites coursecodeframework.com, github.com, docs.teachable.com; ChatGPT cites minicoursegenerator.com, coursecodeframework.com. Neither cites graspful.ai.
- Google top 10 for "course creation MCP server" (serper, Dec 1): minicoursegenerator.com/mcp, mcpservers.org listing, mcpmarket course-creator skill, Microsoft Learn MCP, tutor-mcp.dev, an HN post. No comparison page. "MCP server for building courses" returns courses about MCP (wrong intent), so the page targets "course creation MCP server".
- No search volume pulled (long tail; SE Ranking has returned none for these before).

## Gap
No top-10 page compares the options. Each vendor page describes only itself. This page adds: a 5-way table built from each vendor's own page, a "which fits your job" table (SCORM vs hosted vs self-hosted tutor vs adaptive), and the Graspful tool sequence with real review output.

## Sources (competitor claims only from these, read Dec 1, 2026)
- https://coursecodeframework.com/ and /docs/user-guide/ (16 MCP tools, SCORM 1.2/2004, cmi5, LTI 1.3, open source, optional paid cloud)
- https://minicoursegenerator.com/mcp/ (remote MCP for Claude, ChatGPT, Manus, Cursor; quizzes, adaptive quizzes)
- https://tutor-mcp.dev/ (open source MIT, self-hosted, spaced repetition, alpha)
- https://mcpmarket.com/tools/skills/course-creator (Claude Code skill, platform-agnostic)
- docs.teachable.com shows no MCP server, so Teachable is left out.

## Graspful claims verified in code
- 12 MCP tools: packages/mcp/src/index.ts, tool-schemas.ts
- import draft by default, publish runs the 10-check review gate: graspful_import_course / graspful_publish_course descriptions; packages/shared/src/quality-gate.ts QUALITY_CHECK_METADATA (10)
- init writes config for Claude Code, Cursor, VS Code, Windsurf: packages/cli/src/commands/init.ts (no Codex; Codex via `codex mcp add`, per /docs/mcp)
- Registry name io.github.willwearing/graspful: packages/mcp/package.json mcpName
- Real review output: `bunx @graspful/cli@0.3.0 review content/courses/javascript-fundamentals.yaml` (8/10, Dec 1)
- No SCORM export, free accounts (pricing page: paid subscriptions not available yet)

## Note for backlog
git-based-course-authoring and turn-sops posts say `init` sets up Codex; init.ts has no Codex branch. Fix the wording in a later run (H68).
