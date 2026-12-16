import { A, Code, H2, P } from "../prose";

const sizes: string[][] = [
  ["Concepts (one idea each)", "37", "The unit a learner masters, forgets and reviews."],
  ["Time per concept, set by the author", "10 to 18 minutes, median 15", "An estimate in the file. It is not measured learner time."],
  ["Knowledge points per concept", "2 or 3", "32 concepts have 2 and 5 have 3. Each is one step of the idea."],
  ["Words of teaching per knowledge point", "46 to 101, median 59", "77 of 79 are 80 words or fewer."],
  ["Questions per knowledge point", "3 or more", "240 questions across 79 knowledge points."],
];

const rules: string[][] = [
  [
    "One idea per unit",
    "A unit with a list of six facts is six units.",
    "Review warns when a knowledge point's teaching has a list of 6 or more items in a row.",
  ],
  [
    "Short teaching text",
    "If the text runs long, the unit is too big or needs a visual.",
    "Review fails a knowledge point with more than 100 words of teaching and no content block (image, video, link or callout).",
  ],
  [
    "Practice in every unit",
    "A short video with no question is a clip.",
    "Review fails a knowledge point with fewer than 3 questions.",
  ],
  [
    "More than one difficulty",
    "Three easy recall questions don't show a skill.",
    "Review fails a concept whose questions are all at one difficulty level.",
  ],
  [
    "An order between units",
    "Small units with no order are a pile of tips.",
    "Validate fails on a missing prerequisite or a cycle.",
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

export function HowToCreateAMicrolearningCourse() {
  return (
    <>
      <P>
        To create a microlearning course, split the subject into units of one
        idea each, keep the teaching in each unit short, put practice
        questions in every unit, and bring each idea back for review after
        the learner passes it. Most guides stop at &quot;keep it short&quot;.
        Short is the easy part. The parts that make it a course are the
        practice, the order and the reviews.
      </P>
      <P>
        Graspful is an adaptive learning platform where your AI agent writes
        the course as one YAML file and Graspful runs it for learners. Its
        course format is microlearning by design, and its review command
        checks unit size for you. This post gives the steps for any tool,
        then shows the real numbers from one course file.
      </P>

      <H2 id="steps">The steps</H2>
      <P>
        <strong>1. Write down the one skill.</strong> A microlearning course
        still has a goal, for example &quot;a new account manager can explain
        how our product stores customer data&quot;. Leave out everything that
        doesn&apos;t serve it.
      </P>
      <P>
        <strong>2. Split the skill into ideas.</strong> Keep splitting until
        each unit is one thing a learner can know or not know. &quot;Data
        modeling&quot; is a chapter. &quot;What an entity is&quot; is a unit.
      </P>
      <P>
        <strong>3. Put the units in order.</strong> For each unit, list the
        units a learner needs first. This is what turns a pile of short
        lessons into a path.
      </P>
      <P>
        <strong>4. Write each unit small.</strong> A few sentences of
        teaching, one worked example, then questions. If you need a second
        worked example, you have two units.
      </P>
      <P>
        <strong>5. Write at least three questions per step.</strong> One to
        recall the idea, one to apply it, one to judge a case. A learner who
        misses a question needs a different one on the next try.
      </P>
      <P>
        <strong>6. Schedule reviews.</strong> A five-minute lesson is forgotten
        as fast as a long one. Each idea has to come back days later.
      </P>

      <H2 id="example">A real microlearning course, in numbers</H2>
      <P>
        This is an onboarding course for technical account managers, written
        by an AI agent as one Graspful course file. These numbers come from
        the file itself:
      </P>
      <Table head={["Measure", "Value", "Note"]} rows={sizes} />
      <P>
        The author&apos;s time estimates add up to 568 minutes, about nine and a
        half hours, in 37 sittings of 10 to 18 minutes. Here is one knowledge
        point from the first concept, trimmed to the core text and one of its
        three questions:
      </P>
      <Code>{`- id: entities
  name: "Entities: Things That Exist"
  estimatedMinutes: 10
  prerequisites: []
  knowledgePoints:
    - id: what-is-an-entity
      instruction: |
        **An entity** is a kind of thing whose individual instances
        the system must track. A customer and an order can each have
        an identity and several facts. A name or a price is usually
        an attribute of such a thing.
      workedExample: >
        A clinic records each appointment, its time, patient, and
        outcome. Appointment is an entity because two appointments
        can involve the same patient and still need separate records.
      problems:
        - type: multiple_choice
          difficulty: 2
          question: Which requirement most strongly supports treating
            something as an entity?
          options:
            - The value appears on a report.
            - The word appears as a noun in a sentence.
            - The value can be stored as text.
            - The system must distinguish individual instances and
              store facts about each.
          correct: 3`}</Code>
      <P>
        That is the whole pattern: a definition, one example, a question.
        The next knowledge point in the same concept takes one step further.
      </P>

      <H2 id="rules">Five size rules, and how to check them</H2>
      <P>
        You can apply these rules by hand in any authoring tool. In Graspful,
        two commands check them on the course file:
      </P>
      <Table head={["Rule", "Why", "What Graspful checks"]} rows={rules} />
      <Code>{`bunx @graspful/cli validate course.yaml
bunx @graspful/cli review course.yaml`}</Code>
      <P>
        This is the review output for the course above:
      </P>
      <Code>{`PASS
Score: 10/10
Stats: 37 concepts (37 authored, 0 stubs), 79 KPs, 240 problems`}</Code>
      <P>
        Review runs 10 checks, and a course needs 10/10 to publish. The
        list-length check is a warning, so it doesn&apos;t block a publish,
        but treat each one as a unit to split. Review does not check that
        the content is true. Read it against your source. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list every check.
      </P>

      <H2 id="runtime">What makes small lessons stick</H2>
      <P>
        Unit size is what you control as the author. Three things happen
        after publishing that decide whether people remember it:
      </P>
      <P>
        <strong>A pass takes more than one answer.</strong> In Graspful a
        learner passes a knowledge point with at least two correct answers in
        a row. One lucky tap on a phone doesn&apos;t finish a lesson.
      </P>
      <P>
        <strong>Lessons open in order.</strong> A concept shows up only when
        its prerequisites are mastered, so a learner with ten free minutes
        never has to choose what to do next.
      </P>
      <P>
        <strong>Reviews come back on a schedule.</strong> Mastered concepts
        return for review at growing intervals. See{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          how to add spaced repetition to an online course
        </A>{" "}
        for the schedule, and the{" "}
        <A href="/docs/concepts/learning-staircase">learning staircase docs</A>{" "}
        for why small steps work.
      </P>
      <P>
        Learners who already know part of the subject can take a placement
        test and skip those concepts. See{" "}
        <A href="/blog/add-a-pre-assessment-to-an-online-course">
          how to add a pre-assessment to an online course
        </A>
        .
      </P>

      <H2 id="not-micro">When microlearning is the wrong format</H2>
      <P>
        Small units fit facts, procedures and decisions that a person can
        practice with a question. They fit badly when the skill is one long
        performance, such as writing a proposal or running a hard
        conversation. Teach the parts in small units, then practice the
        whole thing somewhere else. Graspful also has no video hosting or AI
        video: a lesson can embed a video link, but the format is text,
        examples and questions.
      </P>

      <H2 id="prompt">A prompt to start with</H2>
      <Code>{`Read docs/handbook.md and build a Graspful course from it.
Split it into concepts of one idea each. A concept should take
10 to 15 minutes. Give each concept 2 or 3 knowledge points with
under 80 words of teaching, one worked example, and 3 questions
at rising difficulty. List prerequisites for each concept.
Run validate and review after each concept and fix every failure
and every kp_atomicity warning.`}</Code>

      <H2 id="start">Try it on one document</H2>
      <P>
        Follow the <A href="/docs/quickstart">quickstart</A> to connect the CLI
        or the <A href="/docs/mcp">MCP server</A> to Claude Code, Cursor or
        Codex. Validate and review run on your machine with no account. When
        the course scores 10/10,{" "}
        <A href="/sign-up">create a free account</A> to import and publish it.
      </P>
    </>
  );
}
