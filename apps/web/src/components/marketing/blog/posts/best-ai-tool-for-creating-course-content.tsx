import { A, Code, H2, P } from "../prose";

const tools: string[][] = [
  [
    "Coursebox",
    "A prompt, or a PDF, Word or PowerPoint file",
    "Lessons, quizzes, videos, branching scenarios and images",
    "SCORM or LTI export, or its own white-label LMS",
    "Courses start in draft mode so your team can review them",
  ],
  [
    "LearningStudioAI",
    "A topic, or a PDF, Word, PowerPoint or text file",
    "Lessons, quizzes (multiple choice, fill in the blank, matching, ordering), images and narration",
    "SCORM 1.2 or 2004, PDF, or a share link",
    "You review the outline before it generates, then edit blocks",
  ],
  [
    "Synthesia",
    "A prompt, documents or a website link",
    "Video lessons with AI avatars and voiceover, an outline and quizzes",
    "SCORM download, share link or embed",
    "You edit the script and the video updates",
  ],
  [
    "ChatGPT or Claude in a chat",
    "Anything you paste",
    "Text: an outline, lessons and quiz questions",
    "None. You copy the text somewhere else",
    "None built in",
  ],
  [
    "Graspful",
    "Your source files, read by your own AI agent (Claude Code, Cursor, Codex)",
    "A course file: concepts, prerequisites, lessons, worked examples and questions",
    "Hosted adaptive course on Graspful. No SCORM export",
    "10 automated checks. A course must score 10/10 to publish",
  ],
];

const tests: string[][] = [
  [
    "1. Does it know what comes first?",
    "Ask for a course where lesson 3 depends on lesson 1. Check if the tool stores that link or only a list of lessons.",
    "Every concept lists its prerequisites. A cycle or a missing prerequisite fails validate.",
  ],
  [
    "2. How much practice per idea?",
    "Count the questions per lesson and their levels. One easy question per lesson is the usual draft.",
    "The review fails a knowledge point with fewer than 3 questions, or a concept with questions at one difficulty.",
  ],
  [
    "3. Do the questions test the lesson?",
    "Pick five questions and find the sentence in the lesson that teaches each answer.",
    "A vocabulary check flags questions that share no words with their lesson, worked example or prerequisites.",
  ],
  [
    "4. Does it check its own work?",
    "Look for a step that rejects a weak draft. Draft mode and an editor are useful, but a person still has to find the gaps.",
    "The server runs the same review on publish. A course that fails stays a draft.",
  ],
  [
    "5. What happens after the lesson?",
    "Ask what a learner sees next week. A quiz score at the end is not a plan for remembering.",
    "Mastery is tracked per concept, and spaced reviews bring each concept back as memory fades.",
  ],
];

const picks: string[][] = [
  [
    "The course must run in your company LMS (Workday, Cornerstone, Docebo)",
    "A tool with SCORM export. Coursebox, LearningStudioAI and Synthesia all say they export SCORM.",
  ],
  [
    "You need video with a presenter",
    "Synthesia. Its page is built around avatar video.",
  ],
  [
    "You want a first outline from your notes, free, in ten minutes",
    "A chat assistant. Then check the draft before anyone takes it.",
  ],
  [
    "You already use an AI coding agent and want learners to remember the course",
    "Graspful. Your agent writes the course, the CLI checks it, and the hosted course adapts to each learner.",
  ],
];

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-border/60">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/50">
          <tr>
            {head.map((cell) => (
              <th key={cell} className="px-4 py-3 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td
                  key={index}
                  className={index === 0 ? "px-4 py-3 font-medium" : "px-4 py-3 text-muted-foreground"}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BestAiToolForCreatingCourseContent() {
  return (
    <>
      <P>
        The best AI tool for creating course content depends on where the
        course has to run and what you need learners to keep. If it must play
        inside a company LMS, pick a tool that exports SCORM. If you need
        learners to remember it, pick one that checks the practice and brings
        topics back over time. Graspful is an adaptive learning platform where
        AI agents build courses through a CLI and an MCP server, and it runs
        those courses for each learner.
      </P>
      <P>
        Most lists of AI course creators compare features and prices. This
        post gives you five tests to run on any tool before you choose, what
        three popular tools say about themselves, and where Graspful fits and
        where it doesn&apos;t.
      </P>

      <H2 id="what-the-tools-say">What the popular tools say they do</H2>
      <P>
        These rows come from each vendor&apos;s own product page, read on
        December 13, 2026. We did not test their output. Check the page before
        you buy, because these products change fast.
      </P>
      <Table
        head={["Tool", "Input", "Output", "Where it runs", "Quality step"]}
        rows={tools}
      />
      <P>
        None of the three vendor pages mentions spaced repetition, mastery
        rules or prerequisites between lessons. That doesn&apos;t prove the
        products lack them. It means you should ask. Sources:{" "}
        <A href="https://www.coursebox.ai/">coursebox.ai</A>,{" "}
        <A href="https://learningstudioai.com/">learningstudioai.com</A>,{" "}
        <A href="https://www.synthesia.io/tools/ai-training-course-generator">
          synthesia.io
        </A>
        . LearningStudioAI says AI generation needs a paid plan from $39 a
        month. Coursebox says it has a free plan.
      </P>

      <H2 id="five-tests">Five tests to run on any AI course tool</H2>
      <P>
        Give each tool the same source: a short document you know well. Then
        run these tests on what comes back. They find the gaps that make
        learners finish a course and forget it.
      </P>
      <Table
        head={["Test", "How to run it", "How Graspful handles it"]}
        rows={tests}
      />
      <P>
        Tests 2 and 3 are where most AI drafts fail. In our{" "}
        <A href="/blog/can-chatgpt-create-a-course">ChatGPT course test</A>, a
        chat-style draft with one question per lesson scored 6/10 on the
        Graspful review. It passed only after we added two more questions per
        idea, a worked example per concept and links between lessons.
      </P>

      <H2 id="run-the-checks">Run the checks yourself, free</H2>
      <P>
        You don&apos;t need an account to check a course. If you have a draft
        from any tool, ask your agent to turn it into a Graspful course file,
        then run:
      </P>
      <Code>{`bunx @graspful/cli validate course.yaml
bunx @graspful/cli review course.yaml`}</Code>
      <P>
        <code>validate</code> checks the structure: unique IDs, prerequisites
        that exist, no cycles. <code>review</code> runs the 10 quality checks
        and prints each failure with the concept it found it in. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list every check, and
        the <A href="/blog/ai-generated-course-quality-checklist">
          quality checklist
        </A>{" "}
        covers what only a person can check, such as whether the facts are
        right. A 10/10 score means the course is complete and well formed. It
        does not prove the facts.
      </P>

      <H2 id="which-to-pick">Which one to pick</H2>
      <Table head={["If this is true", "Start here"]} rows={picks} />
      <P>
        Graspful is the wrong pick if you need SCORM, AI video or
        certificates. It does not export SCORM and does not generate video or
        images. A lesson can link to a video or image you host, through content
        blocks. Paid plans are not available yet, so a free account is the
        only plan today.
      </P>
      <P>
        It is the right pick if the course is the product: you want an agent
        to build it from your docs, you want a gate that stops a thin course,
        and you want each learner to get a placement test, lessons that open
        only after the ones they depend on, and{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          spaced reviews
        </A>
        . The <A href="/docs/how-it-works">how it works page</A> explains the
        learner side, and the{" "}
        <A href="/blog/mcp-servers-for-course-creation">
          MCP servers for course creation
        </A>{" "}
        post compares the agent-based options.
      </P>

      <H2 id="start">Try it on one document</H2>
      <P>
        Pick one document your team already uses, such as an onboarding guide
        or a product FAQ. Follow the <A href="/docs/quickstart">quickstart</A>{" "}
        to connect the CLI or the <A href="/docs/mcp">MCP server</A> to your
        agent, and ask it to build a short course from that document. Run the
        review until it passes. When you want learners to take it,{" "}
        <A href="/sign-up">create a free account</A> to import and publish.
      </P>
    </>
  );
}
