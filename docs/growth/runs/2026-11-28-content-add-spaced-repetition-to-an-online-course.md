# Content brief: add spaced repetition to an online course (exp-016)

Date: 2026-11-28 (seo loop, Track 1, Saturday run)
Page: /blog/add-spaced-repetition-to-an-online-course
Content plan item: #3, "How do I make an AI-generated course people remember?"

## Target question and phrases

- Main: "how to add spaced repetition to an online course"
- Secondary: "spaced repetition for course creators", "mastery learning online course"

## Demand proof

- Serpstat (g_us, Nov 28): "spaced repetition" family: spacing effect 2400/mo, anki spaced repetition 1900, distributed practice 1600, spaced practice 880, spaced repetition program 880. "spaced repetition course" returned no data (long tail).
- SE Ranking was out of capacity on treg's key today (reset Nov 29 04:49 UTC).
- Google top 10 includes r/online_instructors "Course Platforms with Spaced Repetition Method?" and r/Anki "Getting online courses to the next level with spaced repetition": creators asking this directly.

## SERP (serper, 2026-11-28, US)

"how to add spaced repetition to an online course": BCU revision guide, r/Anki, Mitti list, Arizona Thrive, Articulate blog, Execute Program, TopClass LMS blog, YouTube, LinkedIn advice, eLearning Industry.
"spaced repetition in online courses for course creators": FLOWSPARKS, r/online_instructors, r/Anki, Quora, Zenfide, r/elearning, Facebook answers.
PAA: "How to incorporate spaced repetition?", "What is the best method of spaced repetition?", "Is spaced repetition AI?"

Gap: results are study tips for learners or generic "send reminders" advice for creators. None gives a real interval schedule with numbers, none explains what the creator has to author (concept size, prerequisites, encompassing edges, question banks), and none compares the three implementation options.

## What the page has that the top 10 don't

1. A decision table: fixed review schedule vs flashcards vs adaptive platform.
2. The real interval ladder and decay formula, with a computed due/urgent table.
3. Mastery rules (prerequisite gating, 2 correct in a row, back to weakest prerequisite after 2 fails).
4. A real encompassing-edges excerpt from content/courses/ab-nfpa-1001-firefighter-i.yaml.
5. A copyable agent prompt to add encompassing edges, plus a warning to check them.

## Claims verified against code

- Intervals [1, 3, 7, 14, 30, 60, 120, 240]: backend/src/spaced-repetition/types.ts INTERVAL_SCHEDULE.
- memory × 0.5^(days/interval): backend/src/spaced-repetition/fire-equations.ts decayMemory/calculateMemory.
- Early-review discount (credit × (1 − memory)) and failure penalty (−0.5 × (1 − memory), repNum scaled by decay = 1 − memory): fire-equations.ts calculateRawDelta, calculateDecay, updateRepNum. Note: docs page lists stepped tiers (0.25x/0.5x/1.0x) and a 0.6 needs_review threshold that the code doesn't use (logged as H67).
- Review due < 0.5, urgent < 0.3; urgent reviews before new lessons, standard reviews after: backend/src/learning-engine/types.ts and task-selector.ts (P2, P4, P5).
- Quiz at 150 XP since last quiz; failed quiz concepts marked needs_review: task-selector.ts P6, assessment/quiz.service.ts.
- Frontier = unmastered concepts with all prerequisites mastered: knowledge-graph/graph-query.service.ts knowledgeFrontier.
- 2 consecutive correct to pass a KP: assessment/kp-remediation-selector.ts CONSECUTIVE_CORRECT_TO_PASS.
- Remediation to weakest unmastered prerequisite after 2 fails: learning-engine/plateau-detector.ts, task-selector.ts P1.
- Implicit credit flows transitively only to concepts with speed >= 1.0: spaced-repetition/implicit-repetition.ts.
- Encompassing weight 0-1: packages/shared/src/schemas/course-yaml.schema.ts, graph-validation.service.ts.
- Review fails KPs with < 3 problems and concepts with 1 difficulty level: packages/shared/src/quality-gate.ts.
- Dropped: review compression (rankReviewsByCompression exists but no caller).

## Cost

Serpstat 10 rows + 1 miss ≈ $0.006, serper x2 = $0.002.
