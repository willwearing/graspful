# Content brief: how to add a pre-assessment to an online course (exp-032)

- Target question: how do I add a pre-assessment to an online course so learners skip what they know?
- Demand: Serpstat (Dec 15) "pre assessment" 2,400/mo, "pre-assess" 2,400/mo (broad, mostly K-12 and course design).
- Google top 10 (serper, Dec 15) for "how to add a pre-assessment to an online course": Articulate community thread ("pre assessments to decide what a learner needs to cover"), eLearning Industry 3-step post, Tufts teaching page, a Facebook group, uCertify manual, Quora, YouTube, a teacher blog, an r/instructionaldesign thread, a Tribal Habits help page. PAA: examples of pre-assessments, how to create an online assessment, are pre-course assessments graded.
- Gap: no result shows skip rules with numbers. None compares fixed, per-module and adaptive pre-tests.
- Our extra: three-approach table, real BKT update table from bkt-engine.ts (82%, 95%, 69%, 11%, 9% from 50%), stop rules from stopping-criteria.ts, result states from classifyDiagnosticState and diagnosticToMasteryState, validate and review commands.
- Code checks: backend/src/diagnostic/bkt-engine.ts, stopping-criteria.ts, application/diagnostic-session.workflow.ts (I don't know x0.8, time ratio = ms/10000), queries/diagnostic-session.queries.ts (practice problems only, published courses only), student-model/student-state.service.ts, apps/web/src/components/app/diagnostic-flow.tsx ("I don't know this yet"), learn academy page ("Take Diagnostic" button). Diagnostic module does not import gamification, so no XP.
