import { A, Code, H2, P } from "../prose";

type ApproachRow = { approach: string; good: string; limit: string };

const approaches: ApproachRow[] = [
  {
    approach: "Authoring tool project file",
    good: "Visual editor. No code. Exports to your LMS.",
    limit:
      "The file is binary or lives in the vendor's cloud, so Git can store it but can't show what changed between two versions.",
  },
  {
    approach: "Markdown or MDX with your own player",
    good: "Full control. Clean diffs. Any interaction you can code.",
    limit:
      "You build and maintain the player, the tracking and the tests. Checking question quality is on you.",
  },
  {
    approach: "Course YAML with a hosted runtime",
    good: "Clean diffs, a validator and a review command you can run in CI, and the adaptive player is already built.",
    limit:
      "You work inside a schema. No custom interaction types, and no SCORM export.",
  },
];

type GateRow = { command: string; checks: string; exit: string };

const gates: GateRow[] = [
  {
    command: "graspful validate course.yaml",
    checks: "Schema, unknown prerequisites, prerequisite cycles",
    exit: "1 on any error",
  },
  {
    command: "graspful review course.yaml",
    checks: "10 quality checks: practice depth, duplicates, lessons that match their questions and more",
    exit: "1 unless the course passes",
  },
  {
    command: "graspful import course.yaml --org <org> --replace",
    checks: "Server-side validation, and a block on changes that would remove content learners have progress on",
    exit: "Nonzero on failure",
  },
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

export function GitBasedCourseAuthoring() {
  return (
    <>
      <P>
        Git-based course authoring means the course is a text file in a Git
        repository. You edit it in a branch, review the change in a pull
        request, run automated checks on it, and publish when the branch
        merges. Graspful is an adaptive learning platform where a course is one
        YAML file that you or an AI agent like Claude Code write, check with a
        CLI and publish with one command, so it fits this workflow without a
        custom player.
      </P>
      <P>
        This guide covers what has to be true for a course to work in Git, the
        three ways teams do it, and a full setup with real command output and a
        CI workflow you can copy.
      </P>

      <H2 id="why-git">Why put a course in Git</H2>
      <P>
        Course teams have the problems software teams had before version
        control. Two people edit the same module and one overwrites the other.
        A fact changes and nobody knows which lessons mention it. A reviewer
        signs off on a version, and a different version ships.
      </P>
      <P>
        Git fixes these only if the course is plain text. Then every change is
        a diff a subject expert can read, every published version has a commit,
        and you can roll back with a revert. A one-line fix to an answer key
        looks like this:
      </P>
      <Code>{`           - id: sql-sel-p2
             type: true_false
             question: '\`SELECT DISTINCT city FROM users\` can return duplicate city values.'
-            correct: 'true'
+            correct: 'false'
             explanation: DISTINCT eliminates duplicate rows from the result set.`}</Code>
      <P>
        A reviewer can approve that in ten seconds. They can&apos;t do the same
        with two copies of a binary project file.
      </P>

      <H2 id="three-ways">Three ways to do it</H2>
      <Table
        head={["Approach", "What it does well", "Where it breaks"]}
        rows={approaches.map((row) => [row.approach, row.good, row.limit])}
      />
      <P>
        The MDX route is a good fit if you have developers and need custom
        interactions or SCORM packages for an existing LMS. The YAML route is a
        good fit if you want the diff, the review and the pipeline without
        owning a player. The rest of this guide shows the YAML route.
      </P>

      <H2 id="the-file">Step 1: one course, one file</H2>
      <P>
        Install the CLI. It also sets up the MCP server if you use Claude Code,
        Cursor, Codex or Windsurf:
      </P>
      <Code>{`bunx @graspful/cli init`}</Code>
      <P>
        Scaffold a course, then commit the file. Concepts, lessons, worked
        examples, practice problems and prerequisites all live in it:
      </P>
      <Code>{`graspful create course --topic "SQL Fundamentals" --hours 10 -o courses/sql-fundamentals.yaml
git add courses/sql-fundamentals.yaml
git commit -m "Scaffold SQL fundamentals course"`}</Code>
      <P>
        Here is the top of a real example file from the Graspful repo (trimmed):
      </P>
      <Code>{`course:
  id: sql-fundamentals
  name: SQL Fundamentals
  estimatedHours: 10
  version: '2026.1'
  sourceDocument: SQL:2023 Standard (ISO/IEC 9075)
concepts:
  - id: select-queries
    name: SELECT Queries
    difficulty: 1
    estimatedMinutes: 15
    knowledgePoints:
      - id: basic-select
        instruction: 'SELECT retrieves data from one or more tables. ...'
        problems:
          - id: sql-sel-p1
            type: multiple_choice
            question: Which clause limits the columns returned by a query?
            options: [WHERE, SELECT, FROM, LIMIT]
            correct: 1
  - id: filtering-and-sorting
    name: Filtering and Sorting
    prerequisites:
      - select-queries`}</Code>
      <P>
        Every concept, knowledge point and problem has an <code>id</code>.
        Keep those IDs stable when you edit. They are how learner progress
        stays attached to the right content after an update. The{" "}
        <A href="/docs/course-schema">course schema</A> lists every field.
      </P>

      <H2 id="checks">Step 2: run the checks locally</H2>
      <P>
        Three commands work offline, with no account. This is real output from
        the example file above:
      </P>
      <Code>{`$ graspful validate courses/sql-fundamentals.yaml
PASS  course validation
  fileType: course
  concepts: 4
  knowledgePoints: 5
  problems: 15

$ graspful describe courses/sql-fundamentals.yaml
Course: "SQL Fundamentals" (v2026.1)
Concepts: 4 (4 authored, 0 stubs)
KPs: 5, Problems: 15
Graph depth: 3
Missing: 0 concepts need KPs, 0 KPs need problems

$ graspful review courses/sql-fundamentals.yaml
PASS
Score: 10/10
Stats: 4 concepts (4 authored, 0 stubs), 5 KPs, 15 problems`}</Code>
      <P>
        Break a prerequisite and <code>validate</code> fails with exit code 1,
        which is what a pipeline needs:
      </P>
      <Code>{`$ graspful validate courses/sql-fundamentals.yaml
FAIL  course validation (1 error):
  - Concept "filtering-and-sorting" has unknown prerequisite "no-such-concept"`}</Code>
      <P>
        <code>review</code> runs 10 quality checks and also exits with 1 when
        the course doesn&apos;t pass. The{" "}
        <A href="/docs/review-gate">review gate docs</A> describe each check.
        Add <code>--format json</code> before the command if another tool
        reads the result:
      </P>
      <Code>{`$ graspful --format json review courses/sql-fundamentals.yaml
{
  "passed": true,
  "score": "10/10",
  "failures": [],
  ...
}`}</Code>

      <H2 id="ci">Step 3: check every pull request</H2>
      <P>
        Because both commands return an exit code, CI needs no glue code. This
        is an example GitHub Actions workflow that checks each changed course
        on a pull request:
      </P>
      <Code>{`name: Course checks
on:
  pull_request:
    paths: ["courses/**.yaml"]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v2
      - name: Validate and review every course
        run: |
          for file in courses/*.yaml; do
            bunx @graspful/cli validate "$file"
            bunx @graspful/cli review "$file"
          done`}</Code>
      <P>
        Now a pull request shows two things side by side: the diff a subject
        expert reads, and a pass or fail from the automated checks. The checks
        cover structure. A person still has to confirm the facts and the answer
        keys. The{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          course quality checklist
        </A>{" "}
        lists what the automated checks can&apos;t see.
      </P>

      <H2 id="publish">Step 4: publish on merge</H2>
      <P>
        Importing needs an API key. Run <code>graspful register</code> once on
        your machine, then store the key as a CI secret named{" "}
        <code>GRASPFUL_API_KEY</code>. The CLI reads that variable before it
        looks for a saved login. Example job for the main branch:
      </P>
      <Code>{`name: Publish courses
on:
  push:
    branches: [main]
    paths: ["courses/**.yaml"]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v2
      - name: Import and publish
        env:
          GRASPFUL_API_KEY: \${{ secrets.GRASPFUL_API_KEY }}
        run: |
          for file in courses/*.yaml; do
            bunx @graspful/cli import "$file" --org your-org --replace --publish
          done`}</Code>
      <P>
        A new course imports as a draft unless you pass{" "}
        <code>--publish</code>. With <code>--publish</code>, the server runs
        the review again and only publishes a course that passes. A failed
        publish returns a nonzero exit code, so the job fails and you see it.
      </P>
      <Table
        head={["Command", "What it checks", "Exit code"]}
        rows={gates.map((row) => [row.command, row.checks, row.exit])}
      />

      <H2 id="learner-progress">What happens to learner progress on an update</H2>
      <P>
        This is the part a home-made pipeline tends to miss. Learners are
        partway through the course when you push version two.
      </P>
      <P>
        <code>--replace</code> updates the content of concepts and knowledge
        points in place, matched by ID. If the new file removes content that
        exists in the published course, the import stops with an error. The
        message says destructive updates are blocked because they can wipe
        learner progress.
      </P>
      <P>
        When you do mean to retire content, add{" "}
        <code>--archive-missing</code>. It archives the concepts and knowledge
        points you removed from the file and keeps learner state:
      </P>
      <Code>{`graspful import courses/sql-fundamentals.yaml --org your-org --replace --archive-missing`}</Code>
      <P>
        So the rule for authors is short: edit in place, keep IDs stable, and
        treat a removal as a decision that needs its own flag. The{" "}
        <A href="/blog/update-a-course-without-losing-learner-progress">
          course update guide
        </A>{" "}
        lists what each kind of edit does to learner progress.
      </P>

      <H2 id="agents">Where an AI agent fits</H2>
      <P>
        A text file with a validator is a good target for an agent. Give Claude
        Code your source material and ask it to edit the YAML in a branch, run{" "}
        <code>graspful validate</code> and <code>graspful review</code>, fix
        every failure and open a pull request. You review a diff, which is much
        faster than clicking through a generated course. The{" "}
        <A href="/blog/turn-docs-into-a-course-with-claude-code">
          docs-to-course walkthrough
        </A>{" "}
        shows that flow start to finish, and the{" "}
        <A href="/docs/mcp">MCP setup guide</A> covers the same steps as agent
        tools.
      </P>
      <P>
        We run our own courses this way. They live as YAML in the{" "}
        <a
          href="https://github.com/willwearing/graspful/tree/main/content/courses"
          className="font-medium text-primary underline underline-offset-4"
        >
          public Graspful repo
        </a>
        . One of them has 28 commits since April 2026, most of them small pull
        requests that add or correct a few lines.
      </P>

      <H2 id="limits">What this setup doesn&apos;t do</H2>
      <P>
        Graspful doesn&apos;t export SCORM or xAPI packages. Learners take the
        course on a Graspful academy site, where the diagnostic, mastery rules
        and spaced reviews run. If your courses must run inside an existing
        LMS, the MDX-and-player route is the better match. And the schema has a
        fixed set of problem types, so you can&apos;t code a custom interaction.
      </P>
      <P>
        If those limits are fine, the{" "}
        <A href="/docs/quickstart">quickstart</A> takes you from install to a
        first reviewed course, and the <A href="/docs/cli">CLI reference</A>{" "}
        has every command and flag used here.
      </P>
    </>
  );
}
