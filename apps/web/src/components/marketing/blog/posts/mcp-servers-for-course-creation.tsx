import type { ReactNode } from "react";
import { A, Code, H2, P } from "../prose";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      rel="noopener noreferrer"
      className="font-medium text-primary underline underline-offset-4"
    >
      {children}
    </a>
  );
}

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

/**
 * Competitor facts come only from each product's own public page, read on
 * 2026-12-28. Sources are linked in the "Sources" section of the post.
 */
const options: string[][] = [
  [
    "Graspful",
    "Adaptive course as one YAML file, hosted on an academy site",
    "12 tools: scaffold, fill, validate, review, import, publish and more",
    "Diagnostic, mastery gating, spaced review",
    "Hosted by Graspful. No SCORM export.",
  ],
  [
    "CourseCode Framework",
    "Slide-based LMS course in a local project",
    "16 tools to preview, screenshot, lint, test and build",
    "Graded assessments and learning objectives",
    "Exports SCORM 1.2, SCORM 2004, cmi5 or LTI 1.3. Paid cloud hosting is optional.",
  ],
  [
    "Mini Course Generator",
    "Mini courses with lessons, quizzes and interactive blocks",
    "Remote server: create courses, manage learners, deliver and report",
    "A quiz after each lesson; adaptive quizzes",
    "Its own course platform. SCORM export is available.",
  ],
  [
    "Claro",
    "Narrated, interactive slide courses from your documents",
    "Remote server: draft an outline for approval, build, edit slides, add quizzes, undo, share",
    "Quizzes",
    "Your Claro account or a share link. Exports SCORM or xAPI.",
  ],
  [
    "Docsie",
    "Lessons and a quiz from one video, PDF or Word file",
    "Remote server that runs its Video to Course and PDF to Course apps",
    "A quiz",
    "Docsie Learn (needs the Hobby plan or higher). SCORM export needs an extra permission.",
  ],
  [
    "Tutor-MCP",
    "A tutor that builds and runs a course inside your AI chat",
    "Tutoring engine as an MCP server",
    "Diagnosis, mastery estimate, spaced repetition",
    "Self-hosted. No cloud. Open source (MIT).",
  ],
];

/** LMS servers: they manage a platform you already use. Same sourcing rule. */
const lmsRows: string[][] = [
  [
    "LearnDash",
    "The vendor",
    "Create courses from files, enroll users, change settings on your WordPress site",
  ],
  [
    "Docebo",
    "The vendor",
    "Find training, track progress, manage enrollments and read analytics; the admin picks which tools are on",
  ],
  [
    "Thrive",
    "The vendor",
    "Search, create and publish learning, and run bulk admin with each user's own permissions",
  ],
  [
    "EducateMe",
    "The vendor",
    "Build courses and quizzes as drafts, enroll learners, read scores",
  ],
  [
    "LearnWorlds",
    "An independent developer",
    "Read and manage users, courses, enrollments and reports",
  ],
  [
    "Canvas",
    "An independent open-source project",
    "Tools for students and teachers. Live setup is paused, see below.",
  ],
];

const fitRows: string[][] = [
  [
    "Your LMS needs a SCORM or cmi5 package, and you want the source files in your own project",
    "CourseCode Framework",
  ],
  [
    "You want narrated slides from a document, with SCORM export and no local files",
    "Claro",
  ],
  [
    "Your source is a screen recording or a training video",
    "Docsie",
  ],
  [
    "Your courses already live in an LMS and you want to manage them from chat",
    "That LMS's own MCP server (see the next table)",
  ],
  [
    "You want short courses with interactive blocks and a chat-first setup",
    "Mini Course Generator",
  ],
  [
    "You want a personal AI tutor and will host it yourself",
    "Tutor-MCP",
  ],
  [
    "You only need a course outline and copy to paste somewhere else",
    "A course-writing skill or a plain prompt",
  ],
  [
    "You want the agent to write the course, a gate to check it, and learners to study it with mastery tracking and spaced reviews",
    "Graspful",
  ],
];

export function McpServersForCourseCreation() {
  return (
    <>
      <P>
        Six MCP servers can build a course from Claude Code, Cursor or ChatGPT
        today: Graspful, CourseCode Framework, Mini Course Generator, Claro,
        Docsie and Tutor-MCP. Pick by what you need at the end: a SCORM package
        (CourseCode or Claro), a hosted mini course (Mini Course Generator), a
        course from a video (Docsie), a self-hosted tutor (Tutor-MCP), or an
        adaptive course that tracks mastery (Graspful).
      </P>
      <P>
        Graspful is an adaptive learning platform where an AI agent writes the
        course as one YAML file, the CLI checks it, and Graspful hosts it with
        mastery tracking and spaced review.
      </P>
      <P>
        We build Graspful, so read this with that in mind. Every fact about the
        other products below comes from their own public pages, linked at the
        end. We read the pages. We didn&apos;t run the other products.
      </P>

      <H2 id="what-it-does">What an MCP server adds to course building</H2>
      <P>
        You can ask any chat model to &quot;write a course on SQL&quot;. You get
        a long document. The agent can&apos;t check that every question has a
        lesson behind it, that prerequisites come in the right order, or that
        the course loads in the place learners will use it.
      </P>
      <P>
        An MCP server closes that gap. It gives the agent typed tools with a
        fixed output format, so the agent can create a file, run a check, read
        the errors and fix them in a loop. The useful questions about any
        course MCP server are:
      </P>
      <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-foreground/85">
        <li>What does it produce, and where do learners take the course?</li>
        <li>Can the agent check its own work before a learner sees it?</li>
        <li>
          Does the course do anything after the first pass, like adapt to what
          a learner knows or bring topics back for review?
        </li>
        <li>Which AI clients does it work with?</li>
      </ul>

      <H2 id="compared">Course creation MCP servers compared</H2>
      <Table
        head={["Tool", "What it builds", "Agent tools", "Practice and memory", "Where learners take it"]}
        rows={options}
      />
      <P>
        CourseCode and Graspful both run locally from npm, so the agent works on
        files you can keep in Git. Mini Course Generator, Claro and Docsie are
        remote servers: you paste one URL into your AI client and sign in.
        Tutor-MCP runs on your own computer or server.
      </P>

      <H2 id="which-one">Which one fits your job</H2>
      <Table head={["If this is your situation", "Start with"]} rows={fitRows} />
      <P>
        The biggest split is SCORM. If the course has to run inside another LMS,
        you need a tool that exports a package. Graspful doesn&apos;t, so it is
        the wrong choice for that job. If you only need an outline and copy to
        paste somewhere else, a skill may be enough:{" "}
        <A href="/blog/claude-code-course-generator">
          Claude Code skill or MCP server
        </A>{" "}
        compares the two.
      </P>

      <H2 id="lms-mcp-servers">LMS MCP servers: manage the platform you have</H2>
      <P>
        An LMS MCP server connects an AI assistant to a learning platform you
        already use. Most of its tools handle enrollments, reports and course
        settings, and some also create course content. If you searched for an
        &quot;LMS MCP server&quot;, start here:
      </P>
      <Table head={["LMS", "Who makes the server", "What the agent can do"]} rows={lmsRows} />
      <P>
        Check permission before you connect one. Instructure&apos;s{" "}
        <Ext href="https://www.instructure.com/policies/canvas-api-policy">
          Canvas API policy
        </Ext>{" "}
        prohibits access through MCP servers it hasn&apos;t approved, and the
        open-source Canvas project has paused its live setup instructions
        and points readers to that policy. Ask your Canvas admin first. For any LMS, use an account
        with only the permissions the agent needs, and back up before you let it
        edit live courses.
      </P>

      <H2 id="graspful-tools">The Graspful MCP tools, in order</H2>
      <P>
        Graspful&apos;s server is <code>@graspful/mcp</code> on npm, listed in
        the official MCP Registry as <code>io.github.willwearing/graspful</code>.
        It has 12 tools. An agent building one course uses them in this order:
      </P>
      <Code>{`graspful_scaffold_course   # sections, concepts and prerequisite edges, with TODOs
graspful_fill_concept      # knowledge points and problem stubs for one concept
graspful_describe_course   # what is still a stub, KPs without problems
graspful_validate          # schema, unknown prerequisites, cycles
graspful_review_course     # the 10 quality checks
graspful_import_course     # draft by default; publish=true runs the review gate
graspful_publish_course    # publish a draft that passes the gate`}</Code>
      <P>
        The other five tools handle academies (several connected courses),
        white-label brands and listing your courses. The{" "}
        <A href="/docs/mcp">MCP setup guide</A> has every tool and its
        parameters.
      </P>
      <P>
        The review step is the part that matters most for AI-written courses.
        Here is real output from <code>graspful review</code> (CLI 0.3.0) on
        the JavaScript Fundamentals sample course in our public repo:
      </P>
      <Code>{`FAIL
Score: 8/10
Stats: 15 concepts (15 authored, 0 stubs), 15 KPs, 45 problems

Failures:
  [FAIL] difficulty_staircase: "variables-and-declarations" has problems at only 1 difficulty level(s) - need 2+; ...
  [FAIL] worked_example_coverage: 1/15 authored concepts have worked examples (7%) - need 50%+`}</Code>
      <P>
        An agent reads that, adds harder problems and worked examples, and runs
        the review again. The server runs the same 10 checks when you publish,
        so a course that fails can only go in as a draft. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list each check, and
        the{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          AI course quality checklist
        </A>{" "}
        covers what a person still has to check by hand.
      </P>

      <H2 id="setup">Set it up in two minutes</H2>
      <P>
        <code>graspful init</code> finds Claude Code, Cursor, VS Code and
        Windsurf on your machine and writes the MCP config for each one it
        finds:
      </P>
      <Code>{`bunx @graspful/cli init`}</Code>
      <P>
        For Claude Code by hand, or for Codex, add the server with your API
        key:
      </P>
      <Code>{`claude mcp add --scope user graspful --env GRASPFUL_API_KEY=gsk_your_key_here -- bunx @graspful/mcp

codex mcp add graspful --env GRASPFUL_API_KEY=gsk_your_key_here -- bunx @graspful/mcp`}</Code>
      <P>
        Scaffold, fill, validate and review work without an account. Import and
        publish need one, and accounts are free. Then ask the agent for a
        course. The{" "}
        <A href="/blog/turn-docs-into-a-course-with-claude-code">
          docs-to-course walkthrough
        </A>{" "}
        shows a full session from a folder of docs to a published course.
      </P>

      <H2 id="after-publish">What learners get after you publish</H2>
      <P>
        This is where the options in the table differ the most. A Graspful
        course starts with a short diagnostic, so a learner skips what they
        already know. A concept unlocks only after its prerequisites are
        mastered. Each concept then comes back for review on a schedule that
        spaces out as the learner gets it right.{" "}
        <A href="/docs/how-it-works">How Graspful works</A> explains each part,
        and the{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          spaced repetition guide
        </A>{" "}
        shows the real review schedule.
      </P>
      <P>
        The trade-off is control over where the course runs. Learners study on
        a Graspful academy site, which you can put on your own domain with a
        brand file. You can&apos;t download the course as a package and upload
        it to another LMS.
      </P>

      <H2 id="sources">Sources</H2>
      <P>Product facts in this post come from these pages, read on December 28, 2026:</P>
      <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-foreground/85">
        <li>
          <Ext href="https://coursecodeframework.com/">CourseCode Framework home page</Ext>{" "}
          and{" "}
          <Ext href="https://coursecodeframework.com/docs/user-guide/">user guide</Ext>
        </li>
        <li>
          <Ext href="https://minicoursegenerator.com/mcp/">Mini Course Generator MCP page</Ext>
        </li>
        <li>
          <Ext href="https://tutor-mcp.dev/">Tutor-MCP home page</Ext>
        </li>
        <li>
          <Ext href="https://www.tryclaro.ai/mcp">Claro MCP page</Ext>
        </li>
        <li>
          <Ext href="https://www.docsie.io/mcp/courses/">Docsie course creation MCP page</Ext>
        </li>
        <li>
          <Ext href="https://learndash.com/support/kb/non-knowledgebase/getting-started-with-learndash-mcp-server/mcp-setup/">LearnDash MCP setup guide</Ext>
        </li>
        <li>
          <Ext href="https://www.docebo.com/products/mcp/">Docebo MCP Server page</Ext>
        </li>
        <li>
          <Ext href="https://www.thrivelearning.com/lms/features/mcp">Thrive LMS MCP server page</Ext>
        </li>
        <li>
          <Ext href="https://www.educate-me.co/lms-mcp-server">EducateMe LMS MCP server page</Ext>
        </li>
        <li>
          <Ext href="https://glama.ai/mcp/servers/ohneben/Learnworlds-MCP">LearnWorlds MCP listing on Glama</Ext>
        </li>
        <li>
          <Ext href="https://github.com/vishalsachdev/canvas-mcp">Canvas MCP project README</Ext>
        </li>
        <li>
          <Ext href="https://github.com/willwearing/graspful">Graspful source code</Ext>{" "}
          for the Graspful tool list and review output
        </li>
      </ul>
    </>
  );
}
