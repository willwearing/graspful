# Content brief: update a course without losing learner progress (exp-026)

Date: 2026-12-08 (Tuesday, Track 1). Content plan #20.

## Target question
How do I update a course after launch, when learners are partway through, without losing their progress?

Phrases: "update online course content without losing learner progress", "how to update an elearning course after launch", "update course content learners already enrolled". Serpstat had no rows for this family in earlier runs; demand proof is the SERP itself (forum threads asking the same thing) and two signals: the Claro founder post on r/instructionaldesign (Dec 2026) and the dist-007 Git authoring thread.

## Google top 10 (serper, Dec 8, US)
- Articulate E-Learning Heroes thread: saving learner progress when republishing (SCORM resume data breaks).
- Elucidat help: retaining learner progress after re-releasing a course.
- Moodle forum: replacing SCORM packages without losing progress.
- Schoox help: course progress when a lecture is added or updated.
- r/onlinecourses: how do courses handle content updates.
- Evolve community: notify learners of new content in a completed course.
- Generic refresh guides (Babb Education, LMSable, eLearning Industry, Learnerbubble).

Gap: every answer is tool-specific (SCORM resume data, LMS settings) or generic advice ("plan a review cycle"). None gives a rule for which edits are safe, a way to catch an unsafe edit before it ships, or what happens to each kind of edit.

## What our page adds
- Edit-by-edit table: what each change does to learner progress, verified in backend/src/knowledge-graph/course-importer.service.ts and course-content-sync.ts.
- Real demo on content/courses/javascript-fundamentals.yaml: reworded instruction plus a renamed problem ID. `graspful validate` (CLI 0.3.0) passes; the server blocks the import. Error text built from assertNoDestructiveRemovals with the real key.
- A one-line git diff check for removed IDs, run on that real diff.
- Real `graspful review` output: the same file scores 8/10, so a replace import on a published copy would be rejected ("This course is published. Fix the review failures before replacing its live content.").

## Verified facts (code)
- Existing course + no --replace: import fails ("already exists ... Re-run with replace mode").
- --replace matches sections, concepts, KPs by slug and problems by authored ID; updates in place (same DB row).
- Any section, concept, KP or problem missing from the file blocks the import unless archiveMissing is set (BadRequest, before content changes).
- archiveMissing sets isArchived; learner state is not deleted; active queries filter archived rows.
- Re-adding an archived ID un-archives the same row (sync sets isArchived false; existing lookup includes archived rows).
- New concepts and sections get learner state rows for every enrolled learner (sections start locked).
- Prerequisite and encompassing edges are rebuilt from the file on every import.
- Published course: replace import runs the review gate first and rejects on failure.
- Changing course.id creates a new course (lookup is by org + course slug).
- MCP import tools take replace and archiveMissing.

## Page
/blog/update-a-course-without-losing-learner-progress. Back-link from /blog/git-based-course-authoring (learner-progress section).
