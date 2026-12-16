import { A, Code, H2, P } from "../prose";

type OptionRow = { option: string; how: string; limit: string };

const options: OptionRow[] = [
  {
    option: "Fixed review schedule",
    how: "You send a review quiz or email to everyone on day 1, 3, 7 and 14 after a module.",
    limit: "Every learner gets the same schedule, whether they forgot the topic or not.",
  },
  {
    option: "Flashcards for learners",
    how: "You export key facts as cards and learners study them in a flashcard app.",
    limit: "Only learners who keep up the app get the benefit, and you can't see what they remember.",
  },
  {
    option: "Adaptive course platform",
    how: "The platform tracks memory per learner, per topic, and puts reviews into each study session.",
    limit: "You have to author the course in a structure the platform can schedule: topics, prerequisites and question banks.",
  },
];

type ScheduleRow = { interval: string; due: string; urgent: string };

const schedule: ScheduleRow[] = [
  { interval: "1 day", due: "1 day", urgent: "1.7 days" },
  { interval: "3 days", due: "3 days", urgent: "5.2 days" },
  { interval: "7 days", due: "7 days", urgent: "12.2 days" },
  { interval: "14 days", due: "14 days", urgent: "24.3 days" },
  { interval: "30 days", due: "30 days", urgent: "52.1 days" },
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

export function AddSpacedRepetitionToAnOnlineCourse() {
  return (
    <>
      <P>
        To add spaced repetition to an online course, each learner has to get
        a short review of a topic just before they forget it, with the gap
        growing after each good review: 1 day, then 3, then 7, then 14. That
        needs a record of what each learner knows, so a fixed course of videos
        and one final quiz can&apos;t do it on its own. Graspful is an adaptive
        learning platform where AI agents like Claude Code build courses
        through a CLI and an MCP server, and it schedules these reviews for
        every learner automatically.
      </P>
      <P>
        This post covers the three ways to add spaced repetition, the real
        schedule Graspful uses, the mastery rules that go with it, and the
        parts of the course you have to write so the reviews work.
      </P>

      <H2 id="options">Three ways to add spaced repetition</H2>
      <P>
        Most advice for course creators stops at &quot;send review
        reminders.&quot; That works, but it has limits. Here are the options
        side by side.
      </P>
      <Table
        head={["Option", "How it works", "Limit"]}
        rows={options.map((row) => [row.option, row.how, row.limit])}
      />
      <P>
        A fixed schedule is a good start if your platform is a list of
        modules. It needs no new tools. The cost is that a learner who already
        knows a topic gets the same reviews as one who is lost, and nobody gets
        moved back when a review goes badly. The rest of this post is about the
        third option.
      </P>

      <H2 id="schedule">The schedule Graspful uses</H2>
      <P>
        Graspful uses an algorithm called FIRe (fractional implicit
        repetition). For each learner and each concept it keeps a memory score
        from 0 to 1 and a review interval. The intervals come from a fixed
        ladder:
      </P>
      <Code>{`1, 3, 7, 14, 30, 60, 120, 240 days`}</Code>
      <P>
        Memory halves once per interval:
      </P>
      <Code>{`memory = memory × 0.5 ^ (days since last practice / interval)`}</Code>
      <P>
        A concept is up for review when its memory drops under 0.5. Under 0.3
        it is urgent. This table shows when that happens for a concept that
        starts at full memory:
      </P>
      <Table
        head={["Interval", "Review due (memory under 0.5)", "Urgent (memory under 0.3)"]}
        rows={schedule.map((row) => [row.interval, row.due, row.urgent])}
      />
      <P>
        Three rules make the schedule fit each learner:
      </P>
      <P>
        <strong>Early reviews count for less.</strong> The credit a review earns
        is scaled by how much the learner had forgotten (1 minus memory). A
        review at memory 0.9 earns a tenth of what a review at memory 0 would.
        Cramming a topic you still remember doesn&apos;t push the next review
        out much.
      </P>
      <P>
        <strong>Failing costs more when you forgot more.</strong> A failed
        review moves the concept down the ladder, and the drop grows with how
        much the learner had forgotten. One bad day close to schedule
        doesn&apos;t erase months of progress.
      </P>
      <P>
        <strong>Urgent reviews come first.</strong> When a learner starts a
        session, Graspful picks the next task in a fixed order. Urgent reviews
        come before new lessons. Reviews that are only just due come after new
        lessons, so learners keep moving forward while the memory is still
        fair.
      </P>
      <P>
        The <A href="/docs/concepts/spaced-repetition">spaced repetition docs</A>{" "}
        go deeper into the model.
      </P>

      <H2 id="mastery">Spaced repetition needs mastery gating</H2>
      <P>
        Reviews keep a topic from fading. They don&apos;t help a learner who
        never understood it. That is the job of mastery learning: a learner
        moves on only when the current material is solid. Graspful uses three
        rules for this:
      </P>
      <P>
        <strong>Concepts unlock in order.</strong> A concept shows up only when
        every prerequisite is mastered. The prerequisites come from the course
        graph you write.
      </P>
      <P>
        <strong>Two correct in a row.</strong> Each concept is split into
        knowledge points, small steps of one idea each. A learner passes a
        knowledge point with two correct answers in a row, so one lucky guess
        doesn&apos;t count.
      </P>
      <P>
        <strong>Stuck learners go back a step.</strong> After two failed
        attempts at a concept, the next task is a review of its weakest
        prerequisite. A quiz comes up once a learner earns 150 XP since the last one, and a concept
        missed on a quiz is marked for review.
      </P>
      <P>
        See <A href="/docs/concepts/mastery-learning">mastery learning</A> for
        how Graspful estimates what each learner knows.
      </P>

      <H2 id="authoring">What you write so the reviews work</H2>
      <P>
        The platform does the scheduling. The course file has to give it
        something to schedule. In a Graspful course YAML file, four things
        matter most:
      </P>
      <P>
        <strong>1. Small concepts.</strong> The schedule runs per concept. A
        concept that covers a whole chapter gets one memory score for the whole
        chapter. Split it until each concept is one thing a learner can
        remember or forget.{" "}
        <A href="/blog/how-to-create-a-microlearning-course">
          How to create a microlearning course
        </A>{" "}
        has size rules and a real example.
      </P>
      <P>
        <strong>2. Prerequisites.</strong> List what each concept needs first.
        This decides the order of lessons and where a stuck learner goes back
        to.
      </P>
      <P>
        <strong>3. Encompassing edges.</strong> Some concepts use others. When
        a learner practices search and rescue, they also use their breathing
        apparatus skills. An encompassing edge says so, with a weight from 0 to
        1 for how much of the basic skill the advanced one uses. This is from a
        real firefighter course in the Graspful repo (trimmed):
      </P>
      <Code>{`- id: search-rescue-techniques
  name: Search and Rescue Techniques
  prerequisites:
    - scba-donning-doffing-breathing
    - ppe-donning-doffing
    - forcible-entry
  encompassing:
    - concept: scba-donning-doffing-breathing
      weight: 0.5
    - concept: forcible-entry
      weight: 0.3
    - concept: emergency-egress
      weight: 0.4`}</Code>
      <P>
        When a learner practices search and rescue, half of that credit goes to
        their breathing apparatus review, and the credit carries on down the
        chain. Graspful only passes this credit to concepts the learner already
        handles well. The result: advanced learners spend less
        time on separate drills of the basics they use every day.
      </P>
      <P>
        <strong>4. More than one question per step.</strong> A review that
        shows the same question every time tests recall of that question.
        Graspful&apos;s review checks fail any knowledge point with fewer than
        3 problems and any concept with only one difficulty level.
      </P>
      <P>
        The <A href="/docs/course-schema">course schema</A> lists every field.
      </P>

      <H2 id="agent">Have an agent add it to your course</H2>
      <P>
        If you build the course with Claude Code, Cursor or Codex, the agent can
        write the graph and the edges. A prompt like this works on an existing
        course file:
      </P>
      <Code>{`Read course.yaml. For each concept, list which other concepts a
learner has to use to do it. Add those as encompassing edges with a
weight from 0 to 1 for how much of the other concept it uses. Don't
add an edge unless the lesson or the problems actually use that skill.
Then run graspful validate and graspful review and fix any failures.`}</Code>
      <P>
        Then check the edges yourself, the same way you check the facts. An
        agent can add an edge that sounds right but isn&apos;t, and a wrong
        edge gives credit for a skill the learner didn&apos;t use. The{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          AI-generated course quality checklist
        </A>{" "}
        covers the rest of what to check before you publish.
      </P>
      <P>
        Starting from your own docs instead of an existing course? The{" "}
        <A href="/blog/turn-docs-into-a-course-with-claude-code">
          docs-to-course walkthrough
        </A>{" "}
        goes from a folder of docs to a reviewed course, and the{" "}
        <A href="/docs/quickstart">quickstart</A> has every command in one
        place.
      </P>
    </>
  );
}
