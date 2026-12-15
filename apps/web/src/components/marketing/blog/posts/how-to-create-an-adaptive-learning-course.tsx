import { A, Code, H2, P } from "../prose";

type DecisionRow = { decision: string; needs: string; rule: string };

const decisions: DecisionRow[] = [
  {
    decision: "Where does this learner start?",
    needs: "Questions for every concept",
    rule: "A placement test estimates each concept. Concepts at 80% or higher count as mastered and are skipped.",
  },
  {
    decision: "What comes next?",
    needs: "A prerequisite list on each concept",
    rule: "A concept opens when every prerequisite is mastered.",
  },
  {
    decision: "When can they move on?",
    needs: "At least 3 questions per knowledge point",
    rule: "Two correct answers in a row pass a knowledge point.",
  },
  {
    decision: "When do they go back?",
    needs: "The same prerequisite list",
    rule: "After two failed attempts at a concept, the next task is its weakest prerequisite.",
  },
  {
    decision: "When do they review?",
    needs: "Small concepts, one idea each",
    rule: "A review is due when the memory score for a concept drops under 0.5. Under 0.3 it is urgent.",
  },
];

const taskOrder: string[][] = [
  ["1", "Remediation", "The learner failed a concept twice and has a prerequisite that isn't mastered."],
  ["2", "Urgent review", "A concept they learned has a memory score under 0.3."],
  ["3", "Section exam", "A section of the course has its exam ready."],
  ["4", "Paused lesson", "A lesson they paused in an earlier session."],
  ["5", "New lesson", "A concept whose prerequisites are all mastered."],
  ["6", "Standard review", "A concept with a memory score from 0.3 to 0.5."],
  ["7", "Quiz", "Nothing above applies."],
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

export function HowToCreateAnAdaptiveLearningCourse() {
  return (
    <>
      <P>
        To create an adaptive learning course, you write three things a fixed
        course doesn&apos;t have: a map of which topic depends on which, small
        topics that each have their own questions, and questions at more than
        one difficulty. A platform then uses each learner&apos;s answers to
        pick what they see next. Graspful is an adaptive learning platform
        where AI agents like Claude Code build courses through a CLI and an MCP
        server, and it runs those courses for each learner.
      </P>
      <P>
        This post walks through the steps with a real course from the Graspful
        repo: JavaScript Fundamentals, 15 concepts and 45 problems. It shows
        the course file, the rules the platform applies, and the output of the
        checks, including the two it fails today.
      </P>

      <H2 id="what-adaptive-means">What an adaptive course decides for each learner</H2>
      <P>
        A fixed course gives everyone the same lessons in the same order. An
        adaptive course makes five decisions per learner. Each one needs
        something from the author.
      </P>
      <Table
        head={["Decision", "What you write", "The rule Graspful uses"]}
        rows={decisions.map((row) => [row.decision, row.needs, row.rule])}
      />
      <P>
        You write the content and the map. The platform does the tracking. The
        steps below cover the author&apos;s side.
      </P>

      <H2 id="concepts">Step 1: Split the subject into small concepts</H2>
      <P>
        The platform tracks mastery and memory per concept. A concept that
        covers a whole chapter gets one score for the whole chapter, so the
        course can&apos;t tell which part a learner missed. Split the subject
        until each concept is one idea a learner can know or forget.
      </P>
      <P>
        The JavaScript course has 15 concepts, such as variables, closures,
        the event loop and promises. The first three have estimates of 15 to
        20 minutes each. Inside a concept, knowledge points are the small
        steps, and each one has an instruction and its own problems.
      </P>

      <H2 id="prerequisites">Step 2: Write the prerequisite map</H2>
      <P>
        For each concept, list what a learner has to know first. This is the
        part most course tools don&apos;t ask for, and it is what makes the
        order adapt. Here are three concepts from the real file (trimmed):
      </P>
      <Code>{`- id: function-declarations
  name: Function Declarations, Expressions, and Arrow Functions
  difficulty: 2
  estimatedMinutes: 20
  prerequisites:
    - variables-and-declarations

- id: closures
  difficulty: 5
  prerequisites:
    - function-declarations

- id: promises
  difficulty: 5
  prerequisites:
    - closures
    - event-loop`}</Code>
      <P>
        A concept opens for a learner when every prerequisite is mastered. A
        learner who already knows functions can start on closures on day one.
        A learner who doesn&apos;t gets functions first. When several concepts
        are open at once, Graspful leans toward the easier one, using the{" "}
        <code>difficulty</code> number from 1 to 10.
      </P>
      <P>
        Keep the map honest. List a prerequisite only when the lesson or the
        problems use it. Extra prerequisites lock learners out of topics they
        are ready for. The{" "}
        <A href="/docs/concepts/knowledge-graph">knowledge graph docs</A> cover
        the edge types.
      </P>

      <H2 id="questions">Step 3: Give every concept its own questions</H2>
      <P>
        Every decision in the table above comes from answers. So each knowledge
        point needs enough problems that a learner can&apos;t pass by
        remembering one question. Graspful&apos;s review fails a knowledge
        point with fewer than 3 practice problems, and it fails a concept whose
        problems all sit at one difficulty level.
      </P>
      <P>
        Here is the real review output for the JavaScript course (
        <code>@graspful/cli</code> 0.3.0). It has 3 problems per knowledge
        point, and it still fails two checks:
      </P>
      <Code>{`$ graspful review javascript-fundamentals.yaml
FAIL
Score: 8/10
Stats: 15 concepts (15 authored, 0 stubs), 15 KPs, 45 problems

Failures:
  [FAIL] difficulty_staircase: "variables-and-declarations" has
  problems at only 1 difficulty level(s) - need 2+; ... (+10 more)
  [FAIL] worked_example_coverage: 1/15 authored concepts have
  worked examples (7%) - need 50%+`}</Code>
      <P>
        The first failure matters most for an adaptive course. With one difficulty level,
        a learner who passes the easy questions looks the same as one who can
        handle the hard ones. The review also asks for a worked example on at
        least half the concepts. A course has to score 10/10 to publish. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list all 10 checks.
      </P>

      <H2 id="placement">Step 4: Let a placement test set the start</H2>
      <P>
        You don&apos;t write a separate placement test. Graspful&apos;s
        diagnostic uses the problems you already wrote, and the prerequisite
        map lets it learn a lot from few questions:
      </P>
      <P>
        <strong>It starts at 50% for every concept.</strong> Then it picks the
        concept where an answer would tell it the most about the whole map.
      </P>
      <P>
        <strong>Answers spread through the map.</strong> A correct answer on
        closures raises the estimate for functions and variables too, since
        closures need them. A wrong answer on functions lowers the estimate for
        closures and everything after it.
      </P>
      <P>
        <strong>Guesses and slow answers count for less.</strong> A correct
        multiple-choice answer moves the estimate less than a correct
        fill-in-the-blank answer. A correct answer that takes over 20 seconds
        is discounted. Learners can also answer &quot;I don&apos;t know.&quot;
      </P>
      <P>
        <strong>It stops early.</strong> The test ends when no concept is left
        between 20% and 80%, or after 20 questions when fewer than 5 concepts
        are still uncertain. The hard limit is 60 questions.
      </P>
      <P>
        At the end, concepts at 80% or higher are marked mastered and their
        lessons are skipped. Concepts under 20% are marked not started. The
        rest are in progress. The{" "}
        <A href="/docs/concepts/adaptive-diagnostics">adaptive diagnostics docs</A>{" "}
        explain the model.
      </P>
      <P>
        Building a pre-test for a course you already have? See{" "}
        <A href="/blog/add-a-pre-assessment-to-an-online-course">
          how to add a pre-assessment to an online course
        </A>
        .
      </P>

      <H2 id="task-order">What each learner gets next</H2>
      <P>
        After the placement test, each study session asks one question: what
        is the best next task for this learner? Graspful checks this list from
        the top and takes the first match.
      </P>
      <Table head={["Order", "Task", "When it is chosen"]} rows={taskOrder} />
      <P>
        Two learners in the same course get different sessions from this list.
        One who forgot last week&apos;s topic gets a review first. One who is
        stuck goes back a step. One who is caught up gets a new lesson. The
        review timing comes from a memory score that halves once per interval;{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          the spaced repetition guide
        </A>{" "}
        has the schedule.
      </P>

      <H2 id="limits">What this kind of adaptive course doesn&apos;t do</H2>
      <P>
        Graspful adapts the start point, the order, the pace and the reviews.
        The lesson text and the problems are the ones you wrote. It
        doesn&apos;t rewrite a lesson for each learner while they study. Where
        learners get stuck, add a worked example and more problems.
      </P>

      <H2 id="build">Build and check the course</H2>
      <P>
        The whole course is one YAML file. These commands run on your machine
        without an account:
      </P>
      <Code>{`$ graspful validate javascript-fundamentals.yaml
$ graspful describe javascript-fundamentals.yaml
Course: "JavaScript Fundamentals" (v2024.1)
Concepts: 15 (15 authored, 0 stubs)
KPs: 15, Problems: 45
Graph depth: 6
Missing: 0 concepts need KPs, 0 KPs need problems

$ graspful review javascript-fundamentals.yaml`}</Code>
      <P>
        Graph depth is the longest chain of prerequisites, counted in concepts.
        A depth of 1 means no concept has a prerequisite, so the course
        can&apos;t adapt its order. When the
        review passes, <code>graspful import course.yaml --org your-org --publish</code>{" "}
        puts it live. That step needs an account.
      </P>
      <P>
        An agent can do the writing. With Claude Code or Cursor, a prompt like
        this works:
      </P>
      <Code>{`Build an adaptive course on <topic> from the files in ./source.
Split it into concepts of one idea each. For each concept, list as
prerequisites only the concepts its lesson or problems use. Write at
least 3 problems per knowledge point, at 2 or more difficulty levels,
and a worked example for at least half the concepts. Run graspful
validate and graspful review after each change and fix every failure.`}</Code>
      <P>
        Then read the map and the answer keys yourself. The{" "}
        <A href="/blog/turn-docs-into-a-course-with-claude-code">
          docs-to-course walkthrough
        </A>{" "}
        shows the full agent workflow, the <A href="/docs/mcp">MCP setup</A>{" "}
        connects your editor, and the <A href="/docs/quickstart">quickstart</A>{" "}
        has every command in one place.
      </P>
    </>
  );
}
