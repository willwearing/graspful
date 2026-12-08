# Content brief: Can NotebookLM create a course? (exp-025)

Date: 2026-12-07 (Monday run, shipped Dec 8)
Track: content
Target question: Can NotebookLM create a course?

## Demand
- Signal: r/notebooklm "Feature request: Why not add a 'Generate Course' feature to Google Notebook?" (week of Dec 1). The poster built a Gemini plus NotebookLM workaround to make sequential, coherent courses.
- Google top 10 (serper, Dec 7): notebook.google/students, an r/Professors thread, a Facebook group post, Google's student-features blog post, an r/notebooklm study thread, a Medium curriculum post, Ruzuku (student study tool), XDA (YouTube playlists into courses). PAA: "Is NotebookLM actually good for learning?", "Can ChatGPT create a course?" (our exp-024 post), "Can NotebookLM create a study guide?".
- Serpstat (g_us) has no rows for the long-tail seeds (notebooklm course, ai tool for creating course content, create training course with ai).

## Facts about NotebookLM (Google's own pages, read Dec 8, 2026)
- https://support.google.com/notebooklm/answer/16206563 : Studio outputs (notes, Audio and Video Overviews, mind maps, reports incl. study guide and briefing doc, data tables, flashcards or quizzes, slide decks, infographics); sharing as Viewer or Editor, up to 50 users on personal accounts; chat-only link; owner analytics are users and queries per day.
- https://support.google.com/gemininotebook/answer/16958963 : "Got it!" / "Missed it!" on flashcards; flashcard progress kept between visits; results at the end with review or retake; practice same, all, or only missed cards.
- https://support.google.com/gemininotebook/answer/16215270 : up to 50 sources for free users.
- Not described on the pages read: prerequisite ordering, per-learner mastery, review scheduling. The post says "the help pages we read don't describe" these, and gives the check date.

## Gap we fill
No top-10 result checks NotebookLM output against what a course needs. The post has a decision table (when NotebookLM is enough vs when you need a course), a real flashcard-shaped course file run through `@graspful/cli` 0.3.0 (7/10, three failures, graph depth 1), the fixed file at 10/10 (9 problems, graph depth 3), and a NotebookLM-to-agent workflow with the MCP command from /docs/mcp.

## Product claims checked
- `graspful describe`, `review`, `import --publish`: packages/cli/src/commands (import.ts `--publish` runs the review gate).
- MCP command: apps/web/src/app/(marketing)/docs/mcp/page.tsx.
- Placement test, per-concept mastery, spaced reviews, 10/10 publish gate: same claims as exp-024, checked then.

Cost: serper x2 $0.002, Serpstat 4 calls ~$0.002.
