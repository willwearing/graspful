import { A, Code, H2, P } from "../prose";

const approaches: string[][] = [
  [
    "One pre-test for the whole course",
    "A fixed quiz at the start. You read the scores, or set rules such as \"80% on section 2 opens section 3\".",
    "Every learner answers every question. Skip rules are per section, and you keep them up to date by hand.",
  ],
  [
    "A test-out quiz per module",
    "Each module opens with a short quiz. A pass marks the module done.",
    "Easy to build in most course tools. A learner who knows 8 of 10 modules still sits 10 quizzes.",
  ],
  [
    "An adaptive placement test",
    "The test picks each next question from the answers so far, and uses the order of topics to infer the rest.",
    "Fewer questions for the same picture. It needs a map of which topic depends on which, and enough questions per topic.",
  ],
];

const updates: string[][] = [
  ["Correct, multiple choice", "50%", "82%", "A 20% chance of a lucky guess keeps it from going higher."],
  ["Correct, fill in the blank", "50%", "95%", "Guessing a typed answer is rare (5%), so it counts for more."],
  ["Correct, multiple choice, 40 seconds", "50%", "69%", "Answers over 20 seconds count for less, down to 30% of the gain."],
  ["Wrong", "50%", "11%", "A 10% chance of a slip on a known topic keeps it above zero."],
  ["\"I don't know this yet\"", "50%", "9%", "The wrong-answer update, then multiplied by 0.8."],
];

const results: string[][] = [
  ["80% or higher", "Mastered", "Counted as known. Its lessons are skipped."],
  ["50% to 80%", "In progress", "Stays in the course, with credit for what the test found."],
  ["20% to 50%", "In progress", "Same as above, from a lower estimate."],
  ["Under 20%", "Not started", "Taught from the start, once its prerequisites are done."],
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

export function AddAPreAssessmentToAnOnlineCourse() {
  return (
    <>
      <P>
        To add a pre-assessment to an online course, ask a few questions on
        each topic before the learner starts, then skip the topics they
        already know. The hard part is the skip: a quiz score that only goes
        into a report changes nothing for the learner.
      </P>
      <P>
        Graspful is an adaptive learning platform where your AI agent writes
        the course as one YAML file and Graspful runs it for learners. Every
        Graspful course gets an adaptive placement test that you don&apos;t
        write separately. This post compares three ways to build a
        pre-assessment, then shows the exact rules Graspful uses, so you can
        copy them into any tool.
      </P>

      <H2 id="three-ways">Three ways to build a pre-assessment</H2>
      <Table head={["Approach", "How it works", "Trade-off"]} rows={approaches} />
      <P>
        A fixed pre-test is the right choice for a short course or when you
        need the same evidence from every learner, for example to compare
        scores before and after. For a course with more than a handful of
        topics, an adaptive test asks fewer questions and skips more content.
      </P>

      <H2 id="what-to-write">What you write so a pre-assessment works</H2>
      <P>
        Any pre-assessment is only as good as its question bank. Three things
        matter more than the test format:
      </P>
      <P>
        <strong>Small topics.</strong> &quot;Module 3&quot; is too big to skip
        on one answer. A topic a learner can study in 5 to 15 minutes is small
        enough that one or two answers say something true about it. In a
        Graspful course these are concepts.
      </P>
      <P>
        <strong>Several questions per topic.</strong> If a topic has one
        question, every learner who retakes the test sees it again. Graspful
        picks a random practice question from the concept, and its review
        fails a course with fewer than 3 questions per knowledge point.
      </P>
      <P>
        <strong>The order of topics.</strong> If you know that closures need
        functions, a right answer on closures tells you about functions too.
        That is what lets an adaptive test skip questions. In the course file
        each concept lists its prerequisites:
      </P>
      <Code>{`concepts:
  - id: functions
    name: Functions
    prerequisites: [variables]
  - id: closures
    name: Closures
    prerequisites: [functions]`}</Code>
      <P>
        The diagnostic uses the practice questions you already wrote. It
        does not use exam or review questions, and it only covers published
        courses. There is no separate pre-test file to keep in sync.
      </P>

      <H2 id="scoring">How each answer moves the estimate</H2>
      <P>
        Graspful keeps one number per concept: the chance the learner already
        knows it. It starts at 50%. Each answer updates it with Bayesian
        Knowledge Tracing, with a 10% chance of a slip and a 20% (multiple
        choice) or 5% (fill in the blank) chance of a guess. These are the
        real results from 50%:
      </P>
      <Table head={["Answer", "Before", "After", "Why"]} rows={updates} />
      <P>
        Two rules come from this table that you can use in any tool. Prefer
        typed answers for placement, because a lucky multiple-choice guess
        can skip a topic. And give learners an &quot;I don&apos;t know&quot;
        button, with a note not to guess. Graspful shows &quot;I don&apos;t
        know this yet&quot; on every question, because a forced guess adds
        noise to the result.
      </P>

      <H2 id="spread">One answer, many topics</H2>
      <P>
        After each answer, the estimate spreads along the prerequisite links.
        A right answer raises the topics it builds on. A wrong answer lowers
        the topics that build on it. The effect falls by a factor of 0.85 for
        each step away. Then the test picks the next concept where an answer
        would cut the most uncertainty across the whole map. A concept near
        50% with many links usually wins.
      </P>
      <P>
        The test stops when no concept is left between 20% and 80%, or after
        20 questions when fewer than 5 concepts are still uncertain. The hard
        limit is 60 questions. The{" "}
        <A href="/docs/concepts/adaptive-diagnostics">adaptive diagnostics docs</A>{" "}
        have the full model.
      </P>

      <H2 id="results">What happens to the results</H2>
      <Table head={["Final estimate", "State", "What the learner gets"]} rows={results} />
      <P>
        The learner sees a summary: how many questions they answered and how
        many concepts fell into each group. Then the course continues from
        their own starting point. The placement test is not graded and gives
        no XP. It only sets where learning starts, which is what most
        pre-assessments should do.
      </P>
      <P>
        The placement test is optional. A learner opens it from the academy
        page with &quot;Take Diagnostic&quot;, and can study without it.
      </P>

      <H2 id="check-it">Check the question bank before you publish</H2>
      <P>
        You don&apos;t need an account to check a course. Ask your agent to
        write or convert the course file, then run:
      </P>
      <Code>{`bunx @graspful/cli validate course.yaml
bunx @graspful/cli review course.yaml`}</Code>
      <P>
        <code>validate</code> fails on a missing prerequisite or a cycle, which
        would break the placement test. <code>review</code> fails a knowledge
        point with too few questions, or a concept whose questions are all
        the same difficulty. A course must score 10/10 to publish. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list all 10 checks,
        and{" "}
        <A href="/blog/how-to-create-an-adaptive-learning-course">
          how to create an adaptive learning course
        </A>{" "}
        shows the rest of the learner path: lessons that open only after
        their prerequisites, and{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          spaced reviews
        </A>
        .
      </P>

      <H2 id="start">Try it on one course</H2>
      <P>
        Follow the <A href="/docs/quickstart">quickstart</A> to connect the CLI
        or the <A href="/docs/mcp">MCP server</A> to Claude Code, Cursor or
        Codex, and ask your agent to build a short course from a document you
        know well. When it passes review,{" "}
        <A href="/sign-up">create a free account</A> to import and publish it.
        Then take your own placement test.
      </P>
    </>
  );
}
