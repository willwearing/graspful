# Content brief: turn SOPs into onboarding training (exp-017)

Date: 2026-11-29 (seo loop, Track 1, Sunday run)
Page: /blog/turn-sops-into-onboarding-training
Content plan item: #4, "Can I build onboarding or sales enablement training with an MCP server?" (reframed to the searcher's words)

## Target question and phrases

- Main: "turn SOPs into onboarding training"
- Secondary: "sop for training" (260/mo), "sop training for new hires", "onboarding training from sops"

## Demand proof

- Serpstat (g_us, Nov 29), seed "sop training": sop for training 260/mo, sop on training 260/mo, making sops 1000/mo.
- Signal: r/AIToolForWork (Nov 2026, 17 comments): wants SOP training new hires still use after week one.
- Google top 10 is all vendor pages: ATD blog, leadde.ai, lorea.app, workprocedures, lassolearn, taskade, sopx, synthesia guide, x-pilot.

## SERP (serper, 2026-11-29, US)

"turn SOPs into employee onboarding training" and "how to create onboarding training from SOPs with AI". Most results turn SOPs into videos or generate SOPs. PAA: "How can AI be used for onboarding?", "How to use AI for SOPs?".

Gap: none covers retention after week one, none gives commands, none shows a real course, none compares formats on what breaks.

## What the page has that the top 10 don't

1. Format table: SOP doc vs video vs end quiz vs adaptive course, with where each breaks.
2. Copyable agent prompt for SOP-to-course, with scenario-over-recall rule.
3. Real `graspful review` output (run Nov 29 with @graspful/cli 0.3.0) and a real scenario problem from content/courses/posthog-tam-onboarding.yaml.
4. Runtime rules table with real values.
5. Update flow when SOPs change (--replace, --archive-missing).

## Claims verified against code

- init, create academy --topic, create course --topic --hours --source, import --org --course-dir --publish --replace --archive-missing: packages/cli/src/commands/*.ts.
- graspful_import_academy MCP tool: packages/mcp/src.
- Course stats 10 sections, 37 concepts, 79 KPs, 240 problems, 12 estimated hours, 10/10: course YAML + live review run.
- Diagnostic stopping (no uncertain, 20+ questions with < 5 uncertain, hard cap 60): backend/src/diagnostic/stopping-criteria.ts.
- Mastered at pL >= 0.8: backend/src/diagnostic/bkt-engine.ts classifyDiagnosticState.
- Correct answers propagate to prerequisites: backend/src/diagnostic/evidence-propagation.ts propagateCorrectUpward.
- 2 consecutive correct: assessment/kp-remediation-selector.ts. Intervals: spaced-repetition/types.ts.
- Section exam questionCount, passingScore, timeLimitMinutes: course YAML schema + student-model/application/section-exam-state.ts.
- Not claimed: manager dashboards, private academies, team progress reports (not verified).

## Cost

Serpstat 10 rows $0.005, serper x2 $0.002.
