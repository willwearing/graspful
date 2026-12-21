# Content brief: turn a PowerPoint into an online course (exp-038)

Date: 2026-12-20. Track: content. New queue item (Dec 19 refill idea: slide deck to course).

## Question
How do I turn a PowerPoint deck into an online course?

## Demand
- Serpstat (US, Dec 20): "powerpoint for elearning" 20/mo, "elearning powerpoint" 20/mo, "convert powerpoint to elearning" 10/mo, "convert powerpoint into elearning" 10/mo. "convert powerpoint to online course" and "turn slides into a course" returned no data.
- Google pos 2 for "convert powerpoint to elearning course" is an r/Training thread asking for the fastest way to turn a PowerPoint into eLearning.

## Google top 10 (Serper, US, Dec 20)
- "convert powerpoint to elearning course": EdApp, r/Training thread, Adobe Captivate, mobilearn.io, thetrainingassociates.com, absorbai.com (SCORM), edzlms.com, elearn2grow.com, upskillable.ai.
- "turn powerpoint into online course with ai": learningstudioai.com, mobilearn.io, slidespeak.co, complementlearning.ai, konstantly.com, coursebox.ai, instancy.com, genially.com.
- PAA: "Is there a way to turn a PowerPoint into a study guide?", "Can ChatGPT create a course?" (we have that post).

## Gap
No result shows how to get the speaker notes out, what a slide-for-slide conversion misses, or real check output. Unique parts: a no-install Python script that reads slide text and notes in presentation order (tested on two real decks), and a phishing deck converted slide by slide (real review 7/10 with a kp_atomicity warning on a 7-bullet slide) vs as a course (10/10).

## Claims checked against code
- kp_atomicity warns at 6+ list items (KP_ATOMICITY_BULLET_THRESHOLD = 6), problem_teaching_alignment skips KPs with fewer than 8 stems (MIN_TEACHING_STEMS_FOR_ALIGNMENT): packages/shared/src/quality-gate.ts.
- Image block fields url, alt (required), caption, width: packages/shared/src/schemas/course-yaml.schema.ts.
- No SCORM export and no image upload endpoint in apps, backend or packages.
- import --org --publish: packages/cli/src/commands/import.ts.
- Real output from published @graspful/cli 0.3.0 on scratch files draft.yaml and course.yaml.
- Dropped: unsourced "9 in 10 attacks start with email" stat (the post uses it as the example of a number to cut).
