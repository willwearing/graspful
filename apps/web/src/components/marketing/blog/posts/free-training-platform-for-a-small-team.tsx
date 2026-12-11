import { A, Code, H2, P } from "../prose";

type FitRow = { need: string; graspful: string };

const fit: FitRow[] = [
  { need: "Low cost", graspful: "Free account. Paid plans are not available yet, and sign-up starts no trial." },
  { need: "Someone to write the course", graspful: "An AI agent (Claude Code, Cursor, Codex) drafts it from your docs through the CLI or MCP server." },
  { need: "Quizzes", graspful: "Practice questions on every lesson, plus optional section exams with a passing score and time limit." },
  { need: "Logins", graspful: "Each person signs up on your academy site and gets their own account." },
  { need: "Self-paced", graspful: "Yes. A short diagnostic skips what each person already knows." },
  { need: "Progress", graspful: "Each learner sees their own mastery. You see the number of learners and their average completion." },
  { need: "Invite-only access", graspful: "No. There is no invite feature yet, so anyone with the academy link can sign up." },
  { need: "Per-person report", graspful: "No. The creator dashboard shows totals, not a row per learner." },
  { need: "Certificates", graspful: "No." },
  { need: "AI-generated video", graspful: "No. You can embed video links you already have." },
];

const plan: string[][] = [
  ["Day 1", "Collect the docs: SOPs, checklists, the safety sheet, the price list."],
  ["Day 1", "Have the agent scaffold one academy and one short course per area of the job."],
  ["Day 2", "The agent fills concepts one at a time. You read every answer key."],
  ["Day 2", "Run validate and review until review scores 10/10."],
  ["Day 3", "Register, import, publish, and send the academy link to your team."],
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
          {rows.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`}>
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

export function FreeTrainingPlatformForASmallTeam() {
  return (
    <>
      <P>
        A small team or a group of contractors can get a free training
        platform with logins, quizzes and progress tracking, but most free
        tools give you an empty shell and leave you to write every lesson.
        Graspful is an adaptive learning platform where AI agents like Claude
        Code build courses through a CLI and an MCP server, so an agent writes
        the first draft from your own documents and an automated review checks
        it before anyone on your team sees it.
      </P>
      <P>
        This guide shows what a small team really needs, what Graspful does
        and doesn&apos;t do today, and the exact commands to go from a folder
        of documents to a live training academy.
      </P>

      <H2 id="what-you-need">What a small team needs from a training platform</H2>
      <P>
        Lists of free learning management systems compare user limits and
        feature grids. For a team of 5 to 50 people, two other questions
        decide whether training happens at all: who writes the course, and
        does anyone remember it a month later? A platform with perfect
        reporting doesn&apos;t help if the course never gets written.
      </P>
      <P>
        Here is each common need and an honest answer for Graspful, checked
        against the product as it is today:
      </P>
      <Table
        head={["What you need", "Graspful today"]}
        rows={fit.map((row) => [row.need, row.graspful])}
      />
      <P>
        If you need invite-only access, a report per person or certificates
        right now, pick a tool that has them. If your problem is that the
        training never gets written, or that people forget it, read on.
      </P>

      <H2 id="write-it">Step 1: have an agent write the course from your docs</H2>
      <P>
        Set up the CLI and the MCP server in your editor. This works in Claude
        Code, Cursor, Codex and Windsurf. Scaffolding, filling, validating and
        reviewing run on your machine with no account:
      </P>
      <Code>{`bunx @graspful/cli init
graspful create academy --topic "Crew training" -o academy.yaml
graspful create course --topic "Job site safety" --hours 3 -o safety.yaml`}</Code>
      <P>
        Then give the agent your documents and a prompt like this one:
      </P>
      <Code>{`Read every file in ./docs. Fill safety.yaml with concepts, one per
decision a crew member makes on the job. Add prerequisites so no concept
depends on something taught later. For each knowledge point write a
short lesson, a worked example from a real situation in the docs, and at
least 3 practice problems. Prefer scenario questions over recall.
Only use facts that are in the docs. Then run graspful validate and
graspful review and fix every failure.`}</Code>
      <P>
        Scenario questions (&quot;the customer asks for X, what do you
        do?&quot;) test whether someone can do the job. Recall questions only
        test whether they read the page. The{" "}
        <A href="/blog/turn-sops-into-onboarding-training">
          SOPs to onboarding training guide
        </A>{" "}
        goes deeper on this step.
      </P>

      <H2 id="check-it">Step 2: check it before your team sees it</H2>
      <P>
        The review runs 10 automated checks, and a course must score 10/10 to
        publish. It catches missing practice, duplicate questions, questions
        on things the lesson never taught, and prerequisite loops. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list every check.
      </P>
      <Code>{`graspful validate safety.yaml
graspful review safety.yaml`}</Code>
      <P>
        The review can&apos;t tell if an answer matches how your business
        works. Read every answer key yourself, or ask the person who does the
        job best. The{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          AI-generated course quality checklist
        </A>{" "}
        has the five human checks.
      </P>

      <H2 id="publish-it">Step 3: publish and send the link</H2>
      <P>
        Register once to get an API key, then import the academy and publish
        it. Publishing runs the review again on the server:
      </P>
      <Code>{`graspful register
graspful import academy.yaml --org your-org --course-dir . --publish`}</Code>
      <P>
        Your academy gets its own site. Send the link to your team. Each
        person signs up there and starts with a short diagnostic, so an
        experienced hire skips the basics and a new one starts at the start.
        To change the site&apos;s name, colors and landing page, see the{" "}
        <A href="/docs/brand-schema">brand schema</A>.
      </P>

      <H2 id="plan">A three-day plan</H2>
      <Table head={["When", "What"]} rows={plan} />

      <H2 id="remember">Why your team remembers it</H2>
      <P>
        A quiz at the end of a video gives you one score on one day. Graspful
        asks each person to answer 2 questions in a row correctly before a
        topic counts as passed, then brings topics back for review after 1, 3,
        7, 14 and 30 days and longer. The{" "}
        <A href="/docs/concepts/spaced-repetition">spaced repetition docs</A>{" "}
        explain the schedule, and{" "}
        <A href="/docs/concepts/mastery-learning">mastery learning</A>{" "}
        explains the pass rule.
      </P>
      <P>
        Ready to start? <A href="/sign-up">Create a free account</A>, or go
        straight to the <A href="/docs/quickstart">quickstart</A> for every
        command in one place.
      </P>
    </>
  );
}
