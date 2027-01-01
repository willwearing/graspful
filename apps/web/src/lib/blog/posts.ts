/**
 * Blog posts on graspful.ai. Each post's body lives in
 * src/components/marketing/blog/posts and is keyed by slug.
 *
 * Dates are ISO dates (YYYY-MM-DD). Change `updatedAt` only when the content
 * changes in a way a reader would notice.
 */
export interface BlogPost {
  slug: string;
  /** Page <title>, under 60 characters, with the main search phrase. */
  title: string;
  /** Visible H1. */
  heading: string;
  /** Meta description. Answers the question in one or two sentences. */
  description: string;
  /** One-line summary for the blog index card. */
  summary: string;
  publishedAt: string;
  updatedAt: string;
  keywords: string[];
  /**
   * Slugs of three posts to read next, shown at the end of the post. Google
   * finds new posts through these links, so add each new post to at least one
   * older post's list.
   */
  related: readonly string[];
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "turn-docs-into-a-course-with-claude-code",
    title: "How to Turn Your Docs Into a Course With Claude Code",
    heading: "How to turn your docs into a course with Claude Code",
    description:
      "Have Claude Code map your docs into a prerequisite graph, write lessons and practice questions in course YAML, then pass 10 automated checks before you publish an adaptive course.",
    summary:
      "A step-by-step walkthrough with real commands and output: from a folder of docs to a reviewed, adaptive course.",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-24",
    keywords: [
      "turn documentation into a course",
      "claude code course",
      "create a course with claude code",
      "docs to course",
      "onboarding docs to training course",
    ],
    related: [
      "claude-code-course-generator",
      "turn-a-textbook-into-a-course-with-claude",
      "turn-a-powerpoint-into-an-online-course",
    ],
  },
  {
    slug: "ai-generated-course-quality-checklist",
    title: "AI-Generated Course Quality Checklist: 15 Checks",
    heading: "AI-generated course quality checklist: what to check before you publish",
    description:
      "Check an AI-generated course in two passes: 10 automated checks for structure, duplicates, practice depth and prerequisites, then 5 human checks of facts and answer keys against your source.",
    summary:
      "A 15-point checklist with real review output, and the one error a 10/10 automated score can't catch.",
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    keywords: [
      "ai generated course quality checklist",
      "check ai generated course",
      "review ai generated course before publishing",
      "ai course quality",
      "ai generated training content review",
    ],
    related: [
      "check-ai-generated-quiz-questions",
      "best-ai-tool-for-creating-course-content",
      "claude-code-course-generator",
    ],
  },
  {
    slug: "add-spaced-repetition-to-an-online-course",
    title: "How to Add Spaced Repetition to an Online Course",
    heading: "How to add spaced repetition to an online course",
    description:
      "Give each learner a short review of a topic just before they forget it, with gaps that grow from 1 to 3, 7 and 14 days. Here are three ways to do it and the real schedule Graspful uses.",
    summary:
      "Three ways to add spaced repetition, the real review schedule, the mastery rules that go with it, and what you write in the course so it works.",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    keywords: [
      "spaced repetition online course",
      "add spaced repetition to a course",
      "spaced repetition for course creators",
      "mastery learning online course",
      "how to make an online course people remember",
    ],
    related: [
      "design-a-mastery-learning-course",
      "add-a-pre-assessment-to-an-online-course",
      "turn-sops-into-onboarding-training",
    ],
  },
  {
    slug: "turn-sops-into-onboarding-training",
    title: "How to Turn SOPs Into Onboarding Training That Sticks",
    heading: "How to turn SOPs into onboarding training new hires remember",
    description:
      "Split each SOP into the decisions a new hire makes, write a scenario question for each, skip what each hire already knows, and bring hard steps back over weeks. Commands and a real example inside.",
    summary:
      "From a folder of SOPs to a reviewed onboarding course, with real commands, real review output and the rules new hires study under.",
    publishedAt: "2026-11-29",
    updatedAt: "2026-11-29",
    keywords: [
      "turn sops into training",
      "sop training for new hires",
      "onboarding training from sops",
      "sop for training",
      "employee onboarding training with ai",
    ],
    related: [
      "free-training-platform-for-a-small-team",
      "why-employees-forget-training",
      "how-to-create-role-based-training",
    ],
  },
  {
    slug: "git-based-course-authoring",
    title: "Git-Based Course Authoring: Version Control for Courses",
    heading: "Git-based course authoring: how to keep a course in version control",
    description:
      "Keep the course as a text file in Git, review each change as a diff, run validate and review in CI, and publish on merge. Real commands, real output and a workflow you can copy.",
    summary:
      "Three ways to author a course in Git, a CI workflow you can copy, and what happens to learner progress when you push an update.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    keywords: [
      "git-based course authoring",
      "version control for elearning",
      "course as code",
      "elearning version control",
      "course authoring ci cd",
    ],
    related: [
      "claude-code-course-generator",
      "mcp-servers-for-course-creation",
      "update-a-course-without-losing-learner-progress",
    ],
  },
  {
    slug: "mcp-servers-for-course-creation",
    title: "MCP Servers for Course Creation: 6 Compared",
    heading: "MCP servers for course creation: six tools compared",
    description:
      "Six MCP servers build courses from Claude Code, Cursor or ChatGPT: Graspful, CourseCode, Mini Course Generator, Claro, Docsie and Tutor-MCP. Compare output, SCORM export and hosting.",
    summary:
      "Six course-building MCP servers compared from their own pages, which one fits which job, and what LMS MCP servers do.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-28",
    keywords: [
      "course creation mcp server",
      "mcp server for building courses",
      "claude code course mcp",
      "ai agent course builder",
      "scorm mcp server",
      "lms mcp server",
    ],
    related: [
      "claude-code-course-generator",
      "git-based-course-authoring",
      "best-ai-tool-for-creating-course-content",
    ],
  },
  {
    slug: "how-to-create-an-adaptive-learning-course",
    title: "How to Create an Adaptive Learning Course: Worked Example",
    heading: "How to create an adaptive learning course",
    description:
      "Split the subject into small concepts, map which concept needs which, and write 3 or more questions per step at two difficulty levels. A platform then picks each learner's start, order and reviews.",
    summary:
      "What the author writes and what the platform decides, with a real 15-concept course file, the placement test rules and real review output.",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    keywords: [
      "how to create an adaptive learning course",
      "adaptive learning course",
      "adaptive course design",
      "build an adaptive course",
      "adaptive learning path",
    ],
    related: [
      "add-a-pre-assessment-to-an-online-course",
      "design-a-mastery-learning-course",
      "how-to-create-an-exam-prep-course",
    ],
  },
  {
    slug: "how-to-create-an-exam-prep-course",
    title: "How to Create an Exam Prep Course: A Worked Example",
    heading: "How to create an exam prep course",
    description:
      "Start from the official syllabus, split each subject into small concepts, map which needs which, and write exam-style questions at two or more difficulties. Then add practice exams per section.",
    summary:
      "A real licensing exam prep course file: 109 concepts from a state syllabus, the prerequisite map, real review output and section exam rules.",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    keywords: [
      "how to create an exam prep course",
      "exam prep course",
      "create a test prep course",
      "licensing exam prep course",
      "certification exam prep course",
    ],
    related: [
      "add-a-pre-assessment-to-an-online-course",
      "design-a-mastery-learning-course",
      "add-spaced-repetition-to-an-online-course",
    ],
  },
  {
    slug: "can-chatgpt-create-a-course",
    title: "Can ChatGPT Create a Course? What It Does and Misses",
    heading: "Can ChatGPT create a course?",
    description:
      "Yes, ChatGPT can draft an outline, lessons and quiz questions. It doesn't check order, practice depth or question alignment, or run the course. Here is a real chat-style draft scored 6/10, and the fix to 10/10.",
    summary:
      "A chat-style course draft run through 10 quality checks: what failed, how we fixed it, and a workflow that uses ChatGPT for the first draft.",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    keywords: [
      "can chatgpt create a course",
      "create a course with chatgpt",
      "chatgpt course creation",
      "ai course creator chatgpt",
      "use chatgpt to make an online course",
    ],
    related: [
      "turn-youtube-videos-into-a-course",
      "turn-a-powerpoint-into-an-online-course",
      "claude-code-course-generator",
    ],
  },
  {
    slug: "can-notebooklm-create-a-course",
    title: "Can NotebookLM Create a Course? What It Does and Misses",
    heading: "Can NotebookLM create a course?",
    description:
      "Not on its own. NotebookLM makes flashcards, quizzes and study guides from your sources, but it doesn't order lessons, track each learner's mastery or schedule reviews. Here is a flashcard set scored 7/10 as a course, and the fix to 10/10.",
    summary:
      "What NotebookLM makes, what a course needs on top, and a real flashcard set turned into a course that passes 10 checks.",
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-08",
    keywords: [
      "can notebooklm create a course",
      "notebooklm course creation",
      "notebooklm create a course",
      "turn notebooklm into a course",
      "notebooklm flashcards to course",
    ],
    related: [
      "turn-youtube-videos-into-a-course",
      "turn-a-powerpoint-into-an-online-course",
      "can-chatgpt-create-a-course",
    ],
  },
  {
    slug: "update-a-course-without-losing-learner-progress",
    title: "How to Update a Course Without Losing Learner Progress",
    heading: "How to update a course without losing learner progress",
    description:
      "Keep every lesson and question ID stable and edit the content behind it in place. Renamed or deleted IDs are what lose progress. Here is what each edit does, a real rename that passes validation, and a one-line check.",
    summary:
      "What each kind of course edit does to learner progress, a real rename the import blocks, and a git check for removed IDs.",
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    keywords: [
      "update course without losing learner progress",
      "update online course content",
      "update elearning course after launch",
      "course versioning learner progress",
      "republish course keep progress",
    ],
    related: [
      "git-based-course-authoring",
      "turn-sops-into-onboarding-training",
      "ai-generated-course-quality-checklist",
    ],
  },
  {
    slug: "free-training-platform-for-a-small-team",
    title: "Free Training Platform for a Small Team, Built With AI",
    heading: "How to build a free training platform for a small team or contractors",
    description:
      "Use a free platform where an AI agent writes the course from your own docs, then give each person a login, quizzes, progress and spaced reviews. Here is what Graspful does today, what it doesn't, and the exact commands.",
    summary:
      "What a small team needs from a training platform, an honest fit table, and a three-day plan from docs to a live academy.",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    keywords: [
      "free training platform for small business",
      "training platform for small team",
      "contractor training platform",
      "free employee training software",
      "build a training academy with ai",
    ],
    related: [
      "turn-sops-into-onboarding-training",
      "best-ai-tool-for-creating-course-content",
      "how-to-create-a-microlearning-course",
    ],
  },
  {
    slug: "claude-code-course-generator",
    title: "Claude Code Course Generator: Skill or MCP Server?",
    heading: "Claude Code course generator: a skill, an MCP server, or both",
    description:
      "A Claude Code skill tells Claude how to write a course. An MCP server gives it tools that check the course and run it for learners. Here is a skill file you can copy and the real errors the tools catch.",
    summary:
      "Skill vs MCP server for building courses in Claude Code, a copyable SKILL.md, and real validate and review output.",
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    keywords: [
      "claude code course generator",
      "claude code skill to create a course",
      "claude code course builder",
      "claude skill course creation",
      "mcp server course generator",
    ],
    related: [
      "mcp-servers-for-course-creation",
      "turn-docs-into-a-course-with-claude-code",
      "git-based-course-authoring",
    ],
  },
  {
    slug: "best-ai-tool-for-creating-course-content",
    title: "Best AI Tool for Creating Course Content: 5 Tests",
    heading: "The best AI tool for creating course content: five tests to run first",
    description:
      "The best AI course tool depends on where the course runs and what learners must keep. Five tests to run on any tool, what Coursebox, LearningStudioAI and Synthesia say they do, and where Graspful fits.",
    summary:
      "Five tests for any AI course creator, a side-by-side from vendor pages, and which tool fits which job.",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    keywords: [
      "best ai tool for creating course content",
      "best ai course creator",
      "ai course creator comparison",
      "which ai tool is best for course creation",
      "ai tools for training content creation",
    ],
    related: [
      "can-chatgpt-create-a-course",
      "free-training-platform-for-a-small-team",
      "claude-code-course-generator",
    ],
  },
  {
    slug: "add-a-pre-assessment-to-an-online-course",
    title: "How to Add a Pre-Assessment to an Online Course",
    heading: "How to add a pre-assessment to an online course",
    description:
      "Ask a few questions per topic before learners start, then skip what they already know. Three ways to build a pre-assessment, and the real placement rules Graspful uses.",
    summary:
      "Three ways to build a pre-assessment, what to write so it works, and the exact scoring and stop rules of an adaptive placement test.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    keywords: [
      "pre-assessment online course",
      "how to add a pre-assessment",
      "pre-assessment in elearning",
      "placement test for online course",
      "let learners skip what they know",
    ],
    related: [
      "how-to-create-an-adaptive-learning-course",
      "design-a-mastery-learning-course",
      "how-to-create-an-exam-prep-course",
    ],
  },
  {
    slug: "how-to-create-a-microlearning-course",
    title: "How to Create a Microlearning Course (With a Real Example)",
    heading: "How to create a microlearning course",
    description:
      "Split the subject into units of one idea, keep each to about 15 minutes, put questions in every unit and schedule reviews. Six steps, five size rules and a real 37-lesson course file.",
    summary:
      "Six steps, five size rules you can check with a command, and the real numbers from a 37-concept course file.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    keywords: [
      "how to create a microlearning course",
      "microlearning course",
      "microlearning course example",
      "microlearning lesson length",
      "microlearning with AI",
    ],
    related: [
      "design-a-mastery-learning-course",
      "add-a-pre-assessment-to-an-online-course",
      "turn-sops-into-onboarding-training",
    ],
  },
  {
    slug: "design-a-mastery-learning-course",
    title: "Mastery Learning: How to Design an Online Course for It",
    heading: "Mastery learning: how to design an online course for it",
    description:
      "Mastery learning moves a learner on only after they pass a check on the current unit. Design for it with small units in prerequisite order, questions with explanations, a pass rule and a plan for stuck learners.",
    summary:
      "Bloom's teach, check, correct, re-check loop mapped to a real course file, with the pass rules and the stuck-learner rules a runtime needs.",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    keywords: [
      "mastery learning",
      "mastery learning online course",
      "how to design a mastery learning course",
      "mastery based learning course design",
      "mastery learning model",
    ],
    related: [
      "how-to-create-an-adaptive-learning-course",
      "add-spaced-repetition-to-an-online-course",
      "add-a-pre-assessment-to-an-online-course",
    ],
  },
  {
    slug: "turn-youtube-videos-into-a-course",
    title: "How to Turn YouTube Videos Into an Online Course",
    heading: "How to turn YouTube videos or a lecture into a course",
    description:
      "Get the transcript with timestamps, then have an AI agent put the ideas in prerequisite order, add a worked example and 3+ questions per lesson, and link each lesson to its minute of the video.",
    summary:
      "Transcript to course in five steps, with the two mistakes spoken order causes and real review output before and after.",
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-19",
    keywords: [
      "turn youtube videos into a course",
      "youtube to course",
      "turn a lecture transcript into a course",
      "create a course from youtube videos",
      "video transcript to course",
    ],
    related: [
      "turn-a-powerpoint-into-an-online-course",
      "can-notebooklm-create-a-course",
      "turn-docs-into-a-course-with-claude-code",
    ],
  },
  {
    slug: "turn-a-powerpoint-into-an-online-course",
    title: "How to Turn a PowerPoint Into an Online Course",
    heading: "How to turn a PowerPoint deck into an online course",
    description:
      "Pull out the slide text and speaker notes, then have an AI agent rewrite them as lessons in prerequisite order, each with a worked example and 3+ questions.",
    summary:
      "Why a deck is not a course yet, a no-install script that pulls slides and speaker notes out of a .pptx, and real review output before and after.",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-20",
    keywords: [
      "convert powerpoint to online course",
      "powerpoint to elearning",
      "turn a powerpoint into a course",
      "convert ppt to elearning",
      "slide deck to course",
    ],
    related: [
      "turn-youtube-videos-into-a-course",
      "turn-a-textbook-into-a-course-with-claude",
      "turn-docs-into-a-course-with-claude-code",
    ],
  },
  {
    slug: "turn-a-textbook-into-a-course-with-claude",
    title: "How to Turn a Textbook Into a Course With Claude",
    heading: "How to turn a textbook into a course with Claude",
    description:
      "Give Claude one chapter at a time. List the ideas and the terms it never explains, put them in prerequisite order, then write a lesson, an example and 3+ questions for each.",
    summary:
      "One real chapter from a public domain textbook, the prerequisite cycles its cross-references cause, and the reworked course at 10/10.",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    keywords: [
      "turn a textbook into a course",
      "turn a book into an online course",
      "textbook to course with claude",
      "can you upload a textbook to claude",
      "pdf textbook to course",
    ],
    related: [
      "turn-docs-into-a-course-with-claude-code",
      "how-to-create-an-exam-prep-course",
      "turn-a-powerpoint-into-an-online-course",
    ],
  },
  {
    slug: "why-employees-forget-training",
    title: "Why Employees Forget Training, and How to Fix It",
    heading: "Why employees forget training, and how to fix it",
    description:
      "They hear it once and never have to recall it. Ask questions on the day, then again after 2, 7 and 30 days. We also looked for the study behind the 70% figure.",
    summary:
      "Where the 70% figure comes from, four reasons people forget, and a 30-day plan to measure and fix it.",
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    keywords: [
      "why do employees forget training",
      "employees forget 70% of training",
      "forgetting curve training",
      "training retention",
      "how to get employees to remember training",
    ],
    related: [
      "add-spaced-repetition-to-an-online-course",
      "turn-sops-into-onboarding-training",
      "how-to-create-a-microlearning-course",
    ],
  },
  {
    slug: "check-ai-generated-quiz-questions",
    title: "How to Check AI-Generated Quiz Questions (With a Script)",
    heading: "How to check AI-generated quiz questions",
    description:
      "See if you can pass by always picking the longest option or the same letter. Then check for one right answer and a source line. Includes a short script and our own results.",
    summary:
      "Picking the longest option scored 92% on one of our own courses. The script that found it, and how to fix the questions.",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    keywords: [
      "check ai generated quiz questions",
      "ai generated quiz questions",
      "how to make multiple choice questions",
      "multiple choice question longest answer",
      "ai quiz question quality",
    ],
    related: [
      "ai-generated-course-quality-checklist",
      "design-a-mastery-learning-course",
      "how-to-create-an-exam-prep-course",
    ],
  },
  {
    slug: "how-to-create-role-based-training",
    title: "How to Create Role-Based Training From One Course",
    heading: "How to create role-based training from one course",
    description:
      "Write down what each role must be able to do, then work backwards through what those goals depend on. Includes a short script and a real 9.5-hour course cut to 2.3 to 4.6 hours per role.",
    summary:
      "A 37-topic onboarding course, three sample roles, and a script that finds the part each one needs.",
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    keywords: [
      "role based training",
      "how to create role based training",
      "role based training plan",
      "role based onboarding",
      "personalized employee training",
    ],
    related: [
      "add-a-pre-assessment-to-an-online-course",
      "turn-sops-into-onboarding-training",
      "free-training-platform-for-a-small-team",
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPost): BlogPost[] {
  return post.related.flatMap((slug) => getBlogPost(slug) ?? []);
}

/** Newest first. */
export function listBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function formatBlogDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
