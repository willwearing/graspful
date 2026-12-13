import { A, Code, H2, P } from "../prose";

const SKILLS_DOCS = "https://code.claude.com/docs/en/skills";

const approaches: string[][] = [
  [
    "Prompt only",
    "Whatever you ask for: Markdown, HTML, slides",
    "None. You read every file yourself.",
    "You host it. No learner records.",
  ],
  [
    "A skill",
    "The same files, in the same shape every time",
    "Only what the instructions tell Claude to look at",
    "You host it. No learner records.",
  ],
  [
    "A skill plus an MCP server",
    "A course file the server can check and import",
    "Tools that return pass or fail, which Claude must fix before it goes on",
    "Hosted, with per-learner mastery, placement and spaced reviews",
  ],
];

const toolOrder: string[][] = [
  ["1", "graspful_create_academy", "Plans the academy: what learners can do at the end, and the parts"],
  ["2", "graspful_scaffold_course", "Writes the concept graph: sections, concepts, prerequisites"],
  ["3", "graspful_fill_concept", "Adds lesson and problem stubs to one concept at a time"],
  ["4", "graspful_validate", "Checks the schema, every prerequisite ID and that the graph has no cycles"],
  ["5", "graspful_review_course", "Runs the 10 quality checks and returns a score out of 10"],
  ["6", "graspful_import_course", "Imports the course (needs an account); publish runs the review again on the server"],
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

export function ClaudeCodeCourseGenerator() {
  return (
    <>
      <P>
        You can turn Claude Code into a course generator in two ways. A skill
        tells Claude how to write a course, and an MCP server gives it tools
        that check the course and run it for learners. Use both: the skill
        sets the steps, and the tools stop Claude when the course is wrong.
        Graspful is an adaptive learning platform where AI agents build
        courses through a CLI and an MCP server, and it runs those courses for
        each learner.
      </P>
      <P>
        This post compares the options, gives you a skill file you can copy,
        and shows the real errors our tools return when a generated course has
        a gap.
      </P>

      <H2 id="skill-or-mcp">A skill or an MCP server?</H2>
      <P>
        A skill is a folder with a <code>SKILL.md</code> file of instructions.
        The <A href={SKILLS_DOCS}>Claude Code skills docs</A> put project
        skills in <code>.claude/skills/&lt;name&gt;/SKILL.md</code> and
        personal skills in <code>~/.claude/skills/&lt;name&gt;/SKILL.md</code>.
        Claude uses a skill when your request matches its description, or you
        type <code>/name</code>.
      </P>
      <P>
        A skill on its own can only have Claude write files: Markdown
        lessons, an HTML page, a quiz at the end. That is a good start. The
        problem is that a skill is text. It can ask Claude to write three
        practice questions per lesson, but nothing fails when Claude writes
        one.
      </P>
      <P>
        An MCP server adds tools that run code. A validate tool either passes
        or returns an error, and Claude has to fix the error before it goes
        on. That feedback is what a long, multi-lesson job needs.
      </P>
      <Table
        head={["Approach", "What you get", "What checks it", "Where learners take it"]}
        rows={approaches}
      />

      <H2 id="setup">Set up the Graspful MCP server in Claude Code</H2>
      <P>
        The quickest way is <code>init</code>. If you aren&apos;t signed in,
        it opens browser sign-up. When it finds Claude Code on your machine,
        it adds a <code>graspful</code> entry to <code>~/.claude.json</code>:
      </P>
      <Code>{`bunx @graspful/cli init`}</Code>
      <P>
        Or add the server yourself. You don&apos;t need an account to plan,
        write, validate and review. You need one only to import and publish.
        The <A href="/docs/mcp">MCP docs</A> show the setup for Cursor, Codex
        and VS Code too.
      </P>
      <Code>{`claude mcp add --scope user graspful --env GRASPFUL_API_KEY=gsk_your_key_here -- bunx @graspful/mcp`}</Code>

      <H2 id="skill-file">A course generator skill that uses the tools</H2>
      <P>
        Save this as <code>.claude/skills/build-course/SKILL.md</code> in the
        folder that holds your source material. It doesn&apos;t replace the
        MCP server. It tells Claude which tool to call at each step and what
        counts as done.
      </P>
      <Code>{`---
name: build-course
description: Build an adaptive Graspful course from the source files in this folder. Use when asked to make a course, training or lessons from docs.
---

Build the course with the Graspful MCP tools, in this order.

1. Read the source files. Write down who the learner is and what
   they can do at the end. Use only facts from the sources.
2. Call graspful_create_academy, then graspful_scaffold_course.
   One concept is one idea a learner can learn in 5 to 15 minutes.
   List each concept's prerequisites.
3. For each concept, call graspful_fill_concept, then replace every
   TODO with a lesson, a worked example and at least 3 problems at
   2 or more difficulty levels.
4. Call graspful_validate. Fix every error. Repeat until it passes.
5. Call graspful_review_course. Fix every failure. Repeat until the
   score is 10/10.
6. Check each answer key against the sources and list anything you
   could not confirm. Do not import until I say so.`}</Code>
      <P>
        Step 6 matters. The tools check structure. They can&apos;t tell you if
        an answer key is wrong. Our{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          AI-generated course quality checklist
        </A>{" "}
        covers the human checks.
      </P>
      <P>The tools Claude calls, in order:</P>
      <Table head={["Step", "Tool", "What it does"]} rows={toolOrder} />

      <H2 id="what-the-tools-catch">What the tools catch</H2>
      <P>
        We started from our 4-concept SQL example course, which passes review:
      </P>
      <Code>{`$ graspful review sql-fundamentals.yaml
PASS
Score: 10/10
Stats: 4 concepts (4 authored, 0 stubs), 5 KPs, 15 problems`}</Code>
      <P>
        Then we made three copies, each with an error a one-shot generator
        makes. These are real outputs from the Graspful CLI 0.3.0, the same
        checks the MCP tools run.
      </P>
      <P>
        <strong>A prerequisite that was never written.</strong> The lesson on
        filtering now depends on a &quot;table design&quot; lesson that
        doesn&apos;t exist:
      </P>
      <Code>{`$ graspful validate sql-missing.yaml
FAIL  course validation (1 error):
  - Concept "filtering-and-sorting" has unknown prerequisite "table-design"`}</Code>
      <P>
        <strong>A loop.</strong> The first lesson now depends on the last
        one, so no learner could ever start:
      </P>
      <Code>{`$ graspful validate sql-cycle.yaml
FAIL  course validation (1 error):
  - Cycle: select-queries -> aggregations -> filtering-and-sorting -> select-queries`}</Code>
      <P>
        <strong>Too little practice.</strong> The first lesson keeps only one
        question. The file is valid, so validate passes. Review does not:
      </P>
      <Code>{`$ graspful review sql-thin.yaml
FAIL
Score: 8/10
Stats: 4 concepts (4 authored, 0 stubs), 5 KPs, 13 problems

Failures:
  [FAIL] difficulty_staircase: "select-queries" has problems at only 1 difficulty level(s) - need 2+
  [FAIL] problem_variant_depth: "select-queries/basic-select" has 1 practice problem(s) - need 3+`}</Code>
      <P>
        Both commands exit with code 1 on a failure, so the same checks work
        in CI. A course that fails review can be imported as a draft, but it
        can&apos;t be published: the server runs the review again. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list all 10 checks.
      </P>

      <H2 id="why-the-graph">Why the course is a graph, not a list of files</H2>
      <P>
        A folder of lessons has one order for everyone. Graspful reads the
        prerequisites in the course file and uses them for each learner: a
        placement test skips what someone already knows, a lesson opens only
        when its prerequisites are mastered, and spaced reviews bring each
        concept back before it fades. The{" "}
        <A href="/docs/how-it-works">how it works</A> page explains each step.
      </P>
      <P>
        That is also why the prerequisite errors above matter. In a folder of
        Markdown, a missing lesson is a broken link. In an adaptive course, it
        is a lesson no learner can reach.
      </P>

      <H2 id="next">Start</H2>
      <P>
        For a full walkthrough from a folder of docs to a published course,
        read{" "}
        <A href="/blog/turn-docs-into-a-course-with-claude-code">
          how to turn your docs into a course with Claude Code
        </A>
        . To compare other MCP servers for course work, see{" "}
        <A href="/blog/mcp-servers-for-course-creation">
          MCP servers for course creation
        </A>
        .
      </P>
      <P>
        Ready to build? <A href="/sign-up">Create a free account</A> to import
        and publish, or start with the{" "}
        <A href="/docs/quickstart">quickstart</A>.
      </P>
    </>
  );
}
