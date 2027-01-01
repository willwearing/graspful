import { A, Code, H2, P } from "../prose";

type FormatRow = { format: string; good: string; limit: string };

const formats: FormatRow[] = [
  {
    format: "SOP document or wiki",
    good: "The source of truth. Easy to update and search.",
    limit: "Nothing checks that a new hire read it, understood it, or still remembers it in week three.",
  },
  {
    format: "Training video made from the SOP",
    good: "Fast to make with AI video tools, and easy to watch.",
    limit: "Watching is not practice. A video can't tell you which step a new hire gets wrong.",
  },
  {
    format: "Quiz at the end of onboarding",
    good: "Gives you one score per person.",
    limit: "One test on one day. It doesn't bring the hard steps back a week later.",
  },
  {
    format: "Adaptive course built from the SOPs",
    good: "Practice on each decision, skips what the hire already knows, brings reviews back over weeks.",
    limit: "You have to split the SOPs into concepts and write practice questions. An agent can do the first draft.",
  },
];

type CheckRow = { rule: string; value: string };

const runtimeRules: CheckRow[] = [
  { rule: "Diagnostic stops", value: "When no topic is uncertain, after 20 questions if fewer than 5 are uncertain, or at 60 questions" },
  { rule: "Diagnostic counts a topic as known", value: "Estimated mastery of 0.8 or higher" },
  { rule: "Pass a knowledge point", value: "2 correct answers in a row" },
  { rule: "Review intervals", value: "1, 3, 7, 14, 30, 60, 120, 240 days" },
  { rule: "Section exam (optional)", value: "You set the question count, passing score and time limit" },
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

export function TurnSopsIntoOnboardingTraining() {
  return (
    <>
      <P>
        To turn SOPs into onboarding training that new hires remember, split
        each SOP into the decisions a new hire has to make, write a practice
        question for each decision, test what each hire already knows, and
        bring the hard steps back over the next few weeks. Graspful is an
        adaptive learning platform where AI agents like Claude Code build
        courses through a CLI and an MCP server, so an agent can turn a folder
        of SOPs into that kind of course and check it before anyone takes it.
      </P>
      <P>
        This guide shows the four common formats and where each one breaks,
        then the exact commands to go from SOP files to a reviewed course, with
        real output from a real onboarding course.
      </P>

      <H2 id="why-sops-fade">Why SOP training fades after week one</H2>
      <P>
        Most SOP-to-training tools turn a document into a video or a slide
        deck. That fixes the first problem (nobody reads a 12-page SOP) and
        leaves the second one. A new hire watches the video on day two, does
        the task for the first time on day nine, and has forgotten the one step
        that matters. Nobody finds out until a customer does. See{" "}
        <A href="/blog/why-employees-forget-training">
          why employees forget training
        </A>{" "}
        for the research and a 30-day check.
      </P>
      <P>
        Training that sticks needs three things a document or a video
        can&apos;t do on its own: practice on each decision, a record of what
        each person knows, and reviews that come back before they forget.
      </P>
      <Table
        head={["Format", "What it does well", "Where it breaks"]}
        rows={formats.map((row) => [row.format, row.good, row.limit])}
      />

      <H2 id="split-sops">Step 1: split each SOP into concepts</H2>
      <P>
        An SOP is written in the order you do the work. A course has to be
        written in the order you learn it. So the first job is to turn each
        procedure into concepts (one idea a person can learn in 5 to 15
        minutes) and prerequisites (what they must know first).
      </P>
      <P>
        Set up the CLI and the MCP server in your editor. This works in Claude
        Code, Cursor, Codex and Windsurf:
      </P>
      <Code>{`bunx @graspful/cli init`}</Code>
      <P>
        Then scaffold an academy (a set of related courses) and one course per
        area of the job. Use <code>--source</code> to record which SOPs the
        course came from:
      </P>
      <Code>{`graspful create academy --topic "Support team onboarding" -o academy.yaml
graspful create course --topic "Refunds and escalations" --hours 4 \\
  --source "Support SOPs v3: refunds.md, escalations.md" -o refunds.yaml`}</Code>
      <P>
        Now give the agent the SOP folder and a prompt like this one:
      </P>
      <Code>{`Read every file in ./sops. Fill refunds.yaml with concepts, one per
decision a new hire makes (for example "when to refund without approval").
Add prerequisites so no concept depends on something taught later.
For each knowledge point write a short lesson, a worked example from a
real ticket type in the SOP, and at least 3 practice problems at two or
more difficulty levels. Prefer scenario questions over recall questions.
Only use facts that are in the SOPs. Then run graspful validate and
graspful review and fix every failure.`}</Code>
      <P>
        The last line of that prompt matters most. Recall questions (&quot;what
        is the refund limit?&quot;) test whether someone read the SOP.
        Scenario questions (&quot;a customer asks for X, what do you do?&quot;)
        test whether they can do the job. The{" "}
        <A href="/docs/course-schema">course schema</A> has every field the
        agent can write.
      </P>

      <H2 id="real-example">Step 2: look at a real onboarding course</H2>
      <P>
        Here is a real course built this way: technical onboarding for PostHog
        Technical Account Managers, built from official docs and architecture
        notes. It has 10 sections, 37 concepts, 79 knowledge points and 240
        practice problems, with an estimated 12 hours of study. This is what{" "}
        <code>graspful review</code> prints for it:
      </P>
      <Code>{`$ graspful review posthog-tam-onboarding.yaml
PASS
Score: 10/10
Stats: 37 concepts (37 authored, 0 stubs), 79 KPs, 240 problems

Warnings:
  [WARN] key_prerequisite_links: 79 KP(s) missing key prerequisite (warning during backfill): ...`}</Code>
      <P>
        Most of its 240 problems are scenarios. One from the first concept:
      </P>
      <Code>{`- question: A delivery app tracks each delivery attempt, including its
    time and outcome. One parcel can have several attempts. What should
    the model include?
  options:
  - Only an outcome label on the customer.
  - One latest-attempt field on Parcel, with earlier attempts overwritten.
  - A DeliveryAttempt entity with one instance per attempt.
  - One shared attempt record for all parcels.
  correct: 2
  type: scenario
  difficulty: 3`}</Code>
      <P>
        Your SOP version is the same shape: a situation from real work, four
        plausible actions, and one that follows the procedure.
      </P>

      <H2 id="review">Step 3: review before any new hire sees it</H2>
      <P>
        The review runs 10 automated checks, and the course must score 10/10
        to publish. It catches structure problems: missing practice, questions
        that test things the lesson never taught, duplicate questions, and
        prerequisites that loop. See the{" "}
        <A href="/docs/review-gate">review gate docs</A> for each check.
      </P>
      <P>
        It can&apos;t check that the answer matches your current SOP. Someone
        who does the job should read every answer key before launch. The{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          AI-generated course quality checklist
        </A>{" "}
        lists the five human checks that cover this.
      </P>

      <H2 id="publish">Step 4: import and publish</H2>
      <P>
        Register once to get an API key, then import the academy and publish.
        Publishing runs the review again on the server:
      </P>
      <Code>{`graspful register
graspful import academy.yaml --org your-org --course-dir . --publish`}</Code>
      <P>
        If you use the MCP server instead of the CLI, the agent calls{" "}
        <code>graspful_import_academy</code> with the same files. The{" "}
        <A href="/docs/mcp">MCP setup guide</A> covers the API key step.
      </P>

      <H2 id="what-new-hires-get">What new hires get</H2>
      <P>
        Each new hire starts with a short diagnostic. It skips what they
        already know, so an experienced hire doesn&apos;t sit through basics
        and a new grad starts at the start. A correct answer on an advanced
        topic also counts as evidence for its prerequisites. Then they study
        the next concepts they&apos;re ready for, pass each one with practice,
        and get reviews on a growing schedule. Here are the real rules:
      </P>
      <Table
        head={["Rule", "Value"]}
        rows={runtimeRules.map((row) => [row.rule, row.value])}
      />
      <P>
        The <A href="/docs/concepts/adaptive-diagnostics">diagnostic docs</A>{" "}
        explain how it picks questions, and{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          how to add spaced repetition to a course
        </A>{" "}
        explains the review schedule.
      </P>

      <H2 id="when-sops-change">Step 5: update the course when an SOP changes</H2>
      <P>
        SOPs change. Edit the SOP, ask the agent to update only the affected
        concepts, then validate, review and re-import:
      </P>
      <Code>{`graspful validate refunds.yaml
graspful review refunds.yaml
graspful import refunds.yaml --org your-org --replace --archive-missing`}</Code>
      <P>
        <code>--replace</code> replaces the course content with the new
        version, and <code>--archive-missing</code> archives concepts and
        knowledge points you removed from the file.
      </P>
      <P>
        Starting from product docs or a handbook instead of SOPs? The{" "}
        <A href="/blog/turn-docs-into-a-course-with-claude-code">
          docs-to-course walkthrough
        </A>{" "}
        uses the same steps, and the{" "}
        <A href="/docs/quickstart">quickstart</A> has every command in one
        place.
      </P>
      <P>
        Training a small team or contractors on a tight budget? See{" "}
        <A href="/blog/free-training-platform-for-a-small-team">
          how to build a free training platform for a small team
        </A>
        .
      </P>
      <P>
        Training more than one role? See{" "}
        <A href="/blog/how-to-create-role-based-training">
          how to create role-based training from one course
        </A>
        .
      </P>
    </>
  );
}
