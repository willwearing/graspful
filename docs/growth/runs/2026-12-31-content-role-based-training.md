# Content brief: role-based training from one course (exp-047)

Date: 2026-12-31. Track: content. Queue item #33, reframed.

## Question
How do I create training that fits each role, and each person's starting point?

## Demand
- r/Training ask, Dec 28, 2026: L&D at a large company wants training matched to what each employee already knows.
- People Also Ask (Serper, US, Dec 31): "What does role-based training mean?"
- No search volume found for the exact phrase. Not checked further, to save credit.

## Google results (Serper, US, Dec 31), "role based training one onboarding for all roles employees different experience levels"
SHRM, Whatfix, Edurigo, 360Learning, Designing Digitally, Pedowitz Group and recruiters. We read the headings of Whatfix, SHRM and Designing Digitally: definitions, benefits and general steps (identify roles, set objectives, personalize paths).

## Overlap
/blog/add-a-pre-assessment-to-an-online-course covers the placement test. This post covers what a role needs, and links there for what a person already knows.

## Gap
A method that computes each role's path from topic dependencies, with a script and real output.

## Data
content/courses/posthog-tam-onboarding.yaml with three sample roles chosen for the post (the post says so).
- Whole course: 37 concepts, 9.5 h. Support 15 (3.9 h), Data analyst 18 (4.6 h), Integrations 9 (2.3 h). Shared by all: 2. In no path: 9 (2.3 h).
- Split files, published @graspful/cli 0.3.0: all three pass validate and score 10/10. Support: 15 concepts, 35 KPs, 106 problems. Section exams dropped: 1, 2, 2.
- Support file without entities, attributes, keys-and-identity and relationships (54 minutes): validate fails with the 3 errors shown.

## Claims checked
- A course imported alone creates its own academy: course-importer.service.ts (academy upsert by course id).
- Learners get tasks from every course in an academy: learning-engine.service.ts buildContext, enrollment.service.ts ensureAcademyEnrollment.
- Progress is per concept row, and concepts belong to one course: schema.prisma.
- Mastered at 80%: bkt-engine.ts.
- No invites, per-person report or certificates: same gaps stated in /blog/free-training-platform-for-a-small-team.
