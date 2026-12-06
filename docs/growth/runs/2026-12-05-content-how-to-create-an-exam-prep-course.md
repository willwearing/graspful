# Content brief: how to create an exam prep course (exp-023)

Date: 2026-12-05 (Saturday, Track 1). Content-plan #6 reworked: worked example on a different real course.

## Demand
- Serpstat (g_us, Dec 5), seed "exam prep course": learner head terms are large (sat exam prep course 27,100/mo; real estate exam prep course 8,100; cpa 8,100; pmp 8,100). These are buyers of prep courses, which shows the market creators build for.
- Creator phrasings ("create a test prep course", "how to create an exam prep course") return no Serpstat data (long tail).
- Google top 10 for "how to create an exam prep course" (serper, Dec 5): Cornell five-day study plan, r/studytips, two Quora asks, Udemy practice-test guide, Penn study strategy, subschool ACT prep guide, Hawkes blog, grahammann.net prep platforms, study.com. Mostly learner study advice. Only subschool and Udemy speak to creators, and neither shows a course file, a prerequisite map or exam rules.
- PAA: "How do I create my own course?", "Can ChatGPT create practice tests?"

## Gap we fill
A real course file built from a state syllabus (NY DOS 77-hour salesperson syllabus), its prerequisite chain across syllabus subjects, real `graspful describe` and `review` output (6/10 FAIL, 3 of 109 concepts authored), and section exam rules read from the backend.

## Claims checked against code
- Course file: content/courses/ny-real-estate-salesperson.yaml (109 concepts, 19 subject tags, 89 with prerequisites, 18 problems, no problem difficulty).
- CLI 0.3.0 describe/validate/review output run on Dec 5.
- Section exam: packages/shared/src/schemas/course-yaml.schema.ts (passingScore default 0.75, questionCount default 10, timeLimitMinutes, blueprint, purpose exam); validate error "needs at least two concepts" reproduced on the real file.
- backend/src/assessment/section-exam/question-selection.ts (dedicated exam pool, exposed questions ranked last), grading.ts (failed concepts under 50%), student-model/application/section-exam-state.ts (exam_ready when all mastered and none need review; pass certifies and opens next section; fail sets needs_review).
- problem-submission.service.ts, quiz.service.ts, review.service.ts exclude purpose exam.
- Problem types and difficulty ranges from the schema (concept 1-10, problem 1-5).

## Cost
Serpstat 4 seeds (2 rows-only misses) about $0.007, serper x1 $0.001.
