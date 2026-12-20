# Content brief: turn YouTube videos into a course (exp-037)

Date: 2026-12-19. Track: content. Content plan #23.

## Question
How do I turn YouTube videos or a lecture transcript into a course?

## Demand
- r/Btechtards and r/learningfrench builder posts (Dec 2026) turn YouTube videos into courses.
- Serpstat: "how to create a course on youtube" 10/mo (thin). The SERP itself shows demand: at least seven tools sell this exact job.

## Google top 10 (Serper, US, Dec 19)
- "turn youtube videos into a course": syncstudy.in, morso.app, notelifyapp.com, minilessonsacademy.com, lymonah.com, learnerslens.ai, lesso.app, canva.com AI course creator, thetawave.ai. All tool pages or tool blogs.
- "turn a lecture transcript into a course": arusto.ai, then study-notes tools (smartsummarize, gamma, thetawave, ticnote, solvely, audionotes) and an r/education thread asking for practical workflows.
- "how to create a course from youtube videos": YouTube Studio course help, lesso.app, EducUp and Mini Course Generator help pages, YouTube tutorials, an HN post, learningstudioai.
- PAA: "How do I turn a YouTube video into a lesson?", "Can ChatGPT create a course?" (we have that post).

## Gap
No result shows why spoken order is not teaching order, how to keep timestamps as source references, or real check output on a transcript-built course. That is the page's unique part: a draft in spoken order (real review 6/10) and the fixed file (real review 10/10).

## Claims checked against code
- Video content block fields url, title, caption: packages/shared/src/schemas/course-yaml.schema.ts.
- Video block renders as a link card that opens in a new tab (no embed): apps/web/src/components/app/lesson-rich-content.tsx.
- sourceRef on concepts, sourceDocument on course: course-yaml.schema.ts.
- Review thresholds (2+ difficulty levels, 3+ practice problems, 50% worked examples, teaching alignment uses words over 4 letters): packages/shared/src/quality-gate.ts.
- import --org --publish: packages/cli/src/commands/import.ts.
- Graspful does not fetch transcripts or host video (no such command or endpoint).
- Dropped: "plain instruction text powers audio" (no audio feature found in apps/web).
- Real output from published @graspful/cli 0.3.0 on scratch files draft.yaml and course.yaml.
