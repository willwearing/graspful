import type { ReactNode } from "react";
import { A, Code, H2, P } from "../prose";

function C({ children }: { children: ReactNode }) {
  return <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">{children}</code>;
}

const loop: string[][] = [
  [
    "Teach one unit",
    "A short lesson on one idea.",
    "A knowledge point: a few sentences of teaching and a worked example.",
  ],
  [
    "Check it (formative check)",
    "A few questions that show who has it and who doesn't.",
    "3 or more questions per knowledge point. Review fails the course if a knowledge point has fewer.",
  ],
  [
    "Correct the gap (correctives)",
    "Teach it again a different way, aimed at the mistake.",
    "After a wrong answer the learner sees the correct answer and the question's explanation. After 6 wrong answers in one session, the lesson pauses until the next session. If a concept fails twice, the learner goes back to its weakest prerequisite.",
  ],
  [
    "Check it again",
    "A second check on the same idea with new questions.",
    "The learner passes a knowledge point with 2 correct answers in a row, plus a transfer question if the knowledge point has one.",
  ],
  [
    "Move on only when it holds",
    "The next unit opens when the learner passes the check.",
    "A concept opens only when its prerequisites are mastered. A concept is mastered when all its knowledge points pass.",
  ],
  [
    "Keep it (reviews)",
    "Added after the 1968 model, because mastery fades.",
    "Mastered concepts come back for review. A wrong answer on a mastered concept marks it for review.",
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

export function DesignAMasteryLearningCourse() {
  return (
    <>
      <P>
        Mastery learning means a learner moves to the next unit only after
        they show they know the current one. To design a course for it, split
        the subject into small units in a fixed order, check each unit with
        questions, teach the gap again when a learner misses, check again, and
        open the next unit only when the check passes.
      </P>
      <P>
        Graspful is an adaptive learning platform where your AI agent writes
        the course as one YAML file and Graspful runs it for learners, with
        mastery rules built in. This post gives the design steps for any
        course, then shows how each step looks in a real course file and what
        the runtime does with it.
      </P>

      <H2 id="what">What mastery learning is</H2>
      <P>
        Benjamin Bloom described mastery learning in 1968 in &quot;Learning
        for Mastery&quot;. The idea: hold the goal fixed and let the time
        change. In a normal course every learner gets the same time, so the
        results spread out. In a mastery course every learner must reach the
        same level, so the time spreads out instead. Thomas Guskey&apos;s{" "}
        <A href="https://tguskey.com/wp-content/uploads/Mastery-Learning-1-Mastery-Learning.pdf">
          summary of the model
        </A>{" "}
        and the{" "}
        <A href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/mastery-learning">
          EEF evidence page
        </A>{" "}
        cover the research. Most pages on the topic are about classrooms. This
        one is about a self-paced online course, where software has to do the
        checking and the re-teaching that a teacher does in a class.
      </P>

      <H2 id="loop">The mastery loop, and where it goes in a course file</H2>
      <P>
        The classroom model is a loop: teach, check, correct, check again,
        move on. Here is each step, what it means in any course, and how
        Graspful does it. Every row on the right is checked against the
        Graspful code.
      </P>
      <Table head={["Step", "In any course", "In Graspful"]} rows={loop} />

      <H2 id="steps">How to design the course</H2>
      <P>
        <strong>1. Write the end goal as a task.</strong> &quot;Understand
        data modeling&quot; can&apos;t be checked. &quot;Given a product
        description, pick the entities, attributes and keys&quot; can. If you
        can&apos;t write a question for the goal, you can&apos;t check
        mastery of it.
      </P>
      <P>
        <strong>2. Split it into units of one idea.</strong> Mastery works
        per unit, so a unit must be small enough to pass or fail as a whole.
        In Graspful a unit is a concept, and each concept has 2 or 3
        knowledge points, the steps inside the idea. The{" "}
        <A href="/blog/how-to-create-a-microlearning-course">
          microlearning post
        </A>{" "}
        has real unit sizes.
      </P>
      <P>
        <strong>3. Put the units in a prerequisite order.</strong> Mastery
        gating needs an order to gate. For each unit, list the units a learner
        must know first. It forms a graph: two units can share a
        prerequisite and open at the same time. In Graspful this is the{" "}
        <C>prerequisites: [entities, attributes]</C>{" "}
        field on each concept, and <A href="/docs/concepts/knowledge-graph">the
        knowledge graph docs</A> explain the frontier it makes.
      </P>
      <P>
        <strong>4. Write more questions than one check needs.</strong> A
        learner who misses must see new questions on the second try, or they
        memorize the answer and skip the idea. Write at least 3 per knowledge
        point at rising difficulty, and add one question that uses the idea
        in a new setting (a transfer question).
      </P>
      <P>
        <strong>5. Write the correction into each question.</strong> The
        explanation is the corrective. Say why the right answer is right in
        terms of the idea. Here is a real
        question from the PostHog onboarding course file (trimmed):
      </P>
      <Code>{`- question: A delivery app tracks each delivery attempt,
    including its time and outcome. One parcel can have
    several attempts. What should the model include?
  options:
  - Only an outcome label on the customer.
  - One latest-attempt field on Parcel, with earlier attempts overwritten.
  - A DeliveryAttempt entity with one instance per attempt.
  - One shared attempt record for all parcels.
  correct: 2
  explanation: Each attempt has its own identity and facts.
    Overwriting one field would lose the required history.
  type: scenario
  difficulty: 3`}</Code>
      <P>
        To mark a question as a transfer question, add{" "}
        <C>isTransfer: true</C>{" "}
        to it. When a knowledge point has one, the learner must answer it
        correctly before the knowledge point passes.
      </P>
      <P>
        <strong>6. Set the bar for a whole section.</strong> Unit checks show
        that each idea works alone. A section exam shows the ideas work
        together, without hints. This is the real section from the same
        course file:
      </P>
      <Code>{`sections:
- id: data-modeling-basics
  name: Data Modeling Basics
  sectionExam:
    enabled: true
    blueprint:
    - conceptId: entities
      minQuestions: 2
    - conceptId: attributes
      minQuestions: 2
    - conceptId: keys-and-identity
      minQuestions: 2
    passingScore: 0.75
    questionCount: 6
    timeLimitMinutes: 12`}</Code>
      <P>
        The blueprint makes each concept get at least that many questions.
        If you leave out the passing score, the default is 0.75. Validate
        fails if the section doesn&apos;t have enough questions for its exam.
      </P>
      <P>
        <strong>7. Let learners skip what they already know.</strong> A
        mastery course that makes an expert sit through the basics wastes
        their time. Graspful runs a short placement test and marks known
        concepts as mastered. See{" "}
        <A href="/blog/add-a-pre-assessment-to-an-online-course">
          how to add a pre-assessment to an online course
        </A>
        .
      </P>
      <P>
        <strong>8. Plan the reviews.</strong> Bloom&apos;s model stops at
        mastery, but people forget. Bring mastered units back on a schedule.
        See <A href="/blog/add-spaced-repetition-to-an-online-course">how to
        add spaced repetition to an online course</A>.
      </P>

      <H2 id="bar">How high should the mastery bar be?</H2>
      <P>
        Classroom mastery programs often set the bar at 80 to 90 percent on
        the check. One online check with 3 questions can&apos;t give a useful
        percent, so Graspful uses a streak: 2 correct answers in a row resets
        to zero on any miss. A lucky guess followed by a miss doesn&apos;t
        count. For a section exam you set the percent yourself. Pick a higher
        bar when later units build hard on this one, and a lower one when the
        section is a survey of ideas that don&apos;t depend on each other.
      </P>

      <H2 id="stuck">What happens when a learner is stuck</H2>
      <P>
        This is the part most mastery designs leave out, and where online
        courses lose people. Graspful does three things, in this order:
      </P>
      <P>
        <strong>It shows the explanation.</strong> After every wrong answer.
      </P>
      <P>
        <strong>It pauses the lesson.</strong> After 6 wrong answers on one
        concept in a session, the concept leaves the queue until the next
        session, and the learner works on other open concepts.
      </P>
      <P>
        <strong>It goes back a step.</strong> When a concept fails twice and
        isn&apos;t mastered, Graspful looks back through its prerequisites,
        picks the weakest one that isn&apos;t mastered, and sends the learner
        there first. Often a learner who is stuck on a unit has a gap in an
        earlier unit.
      </P>
      <P>
        The <A href="/docs/concepts/mastery-learning">mastery learning
        docs</A> cover the model behind these rules.
      </P>

      <H2 id="check">Check the design before learners see it</H2>
      <P>
        Run <C>bunx @graspful/cli validate course.yaml</C>{" "}
        to catch missing prerequisites, cycles and section exams that
        can&apos;t be filled, then{" "}
        <C>bunx @graspful/cli review course.yaml</C>{" "}
        for the 10 quality checks, including questions per knowledge point
        and more than one difficulty level per concept. A course needs 10/10
        to publish. Review doesn&apos;t check that your answers are true;
        read them against your source. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list every check.
      </P>

      <H2 id="start">Build one</H2>
      <P>
        Follow the <A href="/docs/quickstart">quickstart</A> to connect the
        CLI or the <A href="/docs/mcp">MCP server</A> to Claude Code, Cursor
        or Codex, and ask your agent to build the course from your source.
        Validate and review run on your machine with no account. When the
        course scores 10/10, <A href="/sign-up">create a free account</A> to
        import and publish it.
      </P>
    </>
  );
}
