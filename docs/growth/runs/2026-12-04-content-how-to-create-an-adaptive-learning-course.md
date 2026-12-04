# Content brief: how to create an adaptive learning course (exp-021)

Date: 2026-12-04 (Thursday run, Track 1). Page: /blog/how-to-create-an-adaptive-learning-course

## Target question
How do I create an adaptive learning course? Phrases: "how to create an adaptive learning course", "adaptive learning course" (Serpstat 10/mo), "adaptive course" (10/mo).

## Why this topic
- Content-plan #10 (course completion rates) was checked first and deferred: Serpstat shows 20/mo per phrase, and the Google top 10 is platforms with their own data (Ruzuku cites 1.3 million enrollments, 360Learning cites its own average). Graspful has no completion data, so the answer would be weak.
- Google top 10 for "how to create an adaptive learning course" (serper, Dec 3): WCET principles post from 2018, two eLearning Industry explainers, Training Industry, a webinar, vendor service pages, a ResearchGate paper. None shows a course file, a prerequisite map or the rules a platform applies.
- It is Graspful's strongest answer: the diagnostic, frontier, mastery and review rules are in the code.

## What the page has that the top 10 don't
- A table of the five per-learner decisions, what the author writes for each, and the exact rule.
- A real course file excerpt (content/courses/javascript-fundamentals.yaml).
- Real `graspful describe` and `graspful review` output (@graspful/cli 0.3.0, run Dec 3): 8/10, failing difficulty_staircase and worked_example_coverage.
- The placement test rules and the task order.
- A limits section: lesson text is not rewritten per learner.

## Claims checked against code
- Diagnostic start 0.5, guess rates 0.2 (multiple choice) and 0.05 (fill blank), time discount over 2x of 10 s, classification 0.8 / 0.5 / 0.2: backend/src/diagnostic/bkt-engine.ts, application/diagnostic-session.workflow.ts ("I don't know" answer, problems come from the concept).
- Next question by expected information gain: diagnostic/mepe-selector.ts. Evidence spread to prerequisites and dependents: diagnostic/evidence-propagation.ts.
- Stop rules (none uncertain; 20 questions and fewer than 5 uncertain; cap 60): diagnostic/stopping-criteria.ts.
- Diagnostic state to mastery state: student-model/student-state.service.ts (diagnosticToMasteryState).
- Frontier (all prerequisites mastered): knowledge-graph/graph-query.service.ts knowledgeFrontier.
- Task order, thresholds 0.3 and 0.5, two fails: learning-engine/task-selector.ts, types.ts, plateau-detector.ts. Frontier scoring uses 10 - difficulty.
- Two correct in a row: student-state.service.ts (newConsecutive >= 2).
- Review thresholds (3+ problems per knowledge point, 2+ difficulty levels, 50% worked examples): packages/shared/src/quality-gate.ts.
- Concept difficulty 1 to 10: packages/shared/src/schemas/course-yaml.schema.ts. Graph depth: packages/shared/src/describe.ts.
- Import flags --org and --publish: packages/cli/src/commands/import.ts.

## Found while checking (backlog)
- /docs/concepts/adaptive-diagnostics shows a diagnostic config block (minQuestions, maxQuestions, convergenceThreshold, skipForBeginners). No such fields exist in packages/shared or backend. Fix the page (H69).
- The spaced repetition post says a quiz comes up at 150 XP. In task-selector.ts the quiz is the last priority, so it only comes up when nothing else is due (H70).

## Links
Internal: /docs/concepts/knowledge-graph, /docs/review-gate, /docs/concepts/adaptive-diagnostics, /blog/add-spaced-repetition-to-an-online-course, /blog/turn-docs-into-a-course-with-claude-code, /docs/mcp, /docs/quickstart. Back-link: /docs/concepts/adaptive-diagnostics Next steps.

## Measurement
Content metric. Score 2026-12-27 (deploy + 23 days) and 2027-02-02 (deploy + 60 days).
