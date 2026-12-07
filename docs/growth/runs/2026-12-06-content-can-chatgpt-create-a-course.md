# Content brief: can ChatGPT create a course? (exp-024)

Date: 2026-12-06 (Sunday, Track 1; merged Dec 7 UTC). Content-plan #15 folded into a stronger question found during its SERP check.

## Demand
- Content-plan #15 ("turn what I know into a simple course"): Serpstat (g_us) has no data for "turn your knowledge into a course" or "turn expertise into online course". Google top 10 is generic how-to-create-a-course guides. Its People Also Ask includes "Can ChatGPT create a course?".
- "can chatgpt create a course" Google top 10 (serper, Dec 6): two Reddit prompt-chain posts, a Quora ask, Mitti, VU Amsterdam, LifterLMS podcast, Coassemble, learn.chatgpt.com. No result checks a ChatGPT draft against quality rules or shows what is missing. PAA: "What is the best AI tool for creating course content?".
- Serpstat has no volume rows for "create a course with chatgpt" or "ai create a course" (long tail). /ai-course-builder already carries an FAQ for this question.

## Gap we fill
A real course file in the shape of a chat draft (flat, one question per lesson, no worked examples), real `graspful describe` and `review` output (6/10, four failures), the fixed file at 10/10, and a workflow that drafts in ChatGPT and finishes in an agent with the MCP server.

## Claims checked against code
- Review output: @graspful/cli 0.3.0 run Dec 6 on both files (6/10 then 10/10; describe graph depth 1 then 3).
- MCP server is stdio only (packages/mcp/src/index.ts StdioServerTransport), so the post says to connect it to a local agent. Codex command from /docs/mcp.
- Server publishes only when review passes (backend/src/knowledge-graph/application/course-management.service.ts isPublished: review.passed).
- `graspful import --publish` (packages/cli/src/commands/import.ts).
- Check thresholds (3+ problems per KP, 2+ difficulty levels, 50%+ worked examples, vocabulary alignment) from the real review output.
- No claims about ChatGPT features beyond "it returns text in a chat".

## Cost
Serpstat 4 seeds (all misses, ~$0.002), serper x2 $0.002.
