import { A, Code, H2, P } from "../prose";

const savings: string[][] = [
  ["1 day", "33.7%", "31.7%"],
  ["6 days", "25.4%", "16.8%"],
  ["31 days", "21.1%", "4.1%"],
];

const causes: string[][] = [
  ["They never learned it", "Wrong answers on the day of the training", "Teach one idea at a time and check it before you move on"],
  ["They learned it, then never used it", "Right on day 1, wrong on day 30", "Short reviews with growing gaps"],
  ["They know the rule but miss the moment", "Can recite the rule, still get the real case wrong", "Practice with situations from the job"],
  ["They never needed to memorize it", "Long steps, rare tasks, details that change", "A checklist or a page they can search while they work"],
];

const plan: string[][] = [
  ["Day 0", "Training, then 5 questions with no notes", "Shows who never learned it"],
  ["Day 2", "2 new questions on the same rules", "First review, while most of it is still there"],
  ["Day 7", "2 situations from the job", "Tests use, not wording"],
  ["Day 30", "5 questions like the ones on day 0", "Your real retention number"],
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

export function WhyEmployeesForgetTraining() {
  return (
    <>
      <P>
        Employees forget training when they hear it once and then don&apos;t
        have to recall it. The fix is to make them recall it: ask questions
        with no notes on the day, again a few days later, and again after a
        few weeks, using situations from the job. Graspful is an adaptive
        learning platform where AI agents build courses through a CLI and an
        MCP server, and it schedules those reviews for each learner.
      </P>
      <P>
        You may have read that people forget 70% of training within 24 hours.
        We looked for the study behind that number and couldn&apos;t find one.
        This post covers what the research does say, how to tell why your own
        team forgets, and a 30-day plan you can run with any tool.
      </P>

      <H2 id="seventy-percent">Do employees really forget 70% of training in a day?</H2>
      <P>
        There&apos;s no fixed rate. The oldest training article we found with
        the figure is a{" "}
        <A href="https://www.learningguild.com/articles/brain-science-the-forgetting-curvethe-dirty-secret-of-corporate-training">
          2014 Learning Guild column
        </A>
        . It says people forget 50% within an hour, 70% within 24 hours and
        90% within a week. It credits &quot;research on the forgetting
        curve&quot; and names no study.
      </P>
      <P>
        Many pages credit Hermann Ebbinghaus, who published his memory
        experiments in 1885. He tested one person, himself, on lists of
        nonsense syllables. He measured savings: how much less time it took to
        learn a list the second time. A{" "}
        <A href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4492928">
          2015 replication
        </A>{" "}
        used the same method, also with one person. Here are both sets of
        results:
      </P>
      <Table head={["Time since learning", "Savings, Ebbinghaus", "Savings, 2015 replication"]} rows={savings} />
      <P>
        A saving of 33.7% after a day means relearning took about two thirds of
        the original time. That could be where &quot;70% forgotten&quot; came
        from, but it&apos;s a different measurement. It tells you about time
        spent relearning made-up syllables. It can&apos;t tell you how much of
        a safety course your team lost.
      </P>
      <P>
        Learning researcher Will Thalheimer checked how much forgetting varies.
        He looked at{" "}
        <A href="https://www.worklearning.com/2010/12/14/how-much-do-people-forget/">
          69 conditions from 14 research articles
        </A>
        . After one to two days, learners had forgotten anywhere from 0% to
        73%. The amount depended on the material, what people already knew and
        how they were taught. The last one is the part you control.
      </P>

      <H2 id="why">Four reasons people forget training</H2>
      <P>
        &quot;They forgot&quot; covers four different problems, and each has
        its own fix. Find yours before you book a refresher.
      </P>
      <Table head={["What happened", "How you can tell", "What fixes it"]} rows={causes} />
      <P>
        The last row saves the most work. If a task is rare, or the steps
        change every quarter, don&apos;t train people to remember it. Write a
        checklist and teach them where it is. Keep training for the things
        people must know in the moment: what to say to an angry customer, when
        to stop a machine, which request needs approval.
      </P>

      <H2 id="research">What helps people remember</H2>
      <P>
        <strong>Recall beats rereading.</strong> In a{" "}
        <A href="https://pubmed.ncbi.nlm.nih.gov/16507066/">2006 study</A>,
        students either reread a passage or took recall tests on it. Five
        minutes later, the rereaders did better. Two days and a week later,
        the tested group remembered substantially more. The rereaders had felt
        more confident. So a smooth training session, followed by &quot;any
        questions?&quot;, tells you very little.
      </P>
      <P>
        <strong>Reviews work better with a gap.</strong> A{" "}
        <A href="https://pubmed.ncbi.nlm.nih.gov/19076480/">2008 study</A>{" "}
        taught facts to more than 1,350 people and varied the time before one
        review. The best gap was about 20 to 40% of the delay for a test a week
        later, and about 5 to 10% for a test a year later. For something people
        need to know for a year, that puts a single review at roughly 3 to 5
        weeks after the training.
      </P>
      <P>
        <strong>Unused skills fade too.</strong> A{" "}
        <A href="https://pubmed.ncbi.nlm.nih.gov/40455501/">
          2025 review of 457 reports
        </A>{" "}
        looked at hands-on skills that people stopped using. Half of the gain
        in accuracy was gone after about 6.5 months. An annual refresher comes
        too late for a skill nobody practices in between.
      </P>

      <H2 id="plan">A 30-day plan you can run with any tool</H2>
      <P>
        Pick the five things people must remember from one training. A form or
        a chat message is enough to run this:
      </P>
      <Table head={["When", "What to ask", "Why"]} rows={plan} />
      <P>
        We chose these dates to be easy to run. The research supports the
        growing gaps, and the exact days are up to you. To get your own
        number, compare the first and last scores for the same people:
      </P>
      <Code>{`forgotten = (day 0 score - day 30 score) / day 0 score

Example: 4.5 out of 5 on day 0, 3.6 out of 5 on day 30
(4.5 - 3.6) / 4.5 = 20% forgotten`}</Code>
      <P>
        That number is about your people and your material, so it&apos;s worth
        more than any figure in a slide deck. Use new questions each time. If
        you repeat the same ones, people remember the answers and the score
        looks better than it is.
      </P>

      <H2 id="questions">Write questions that test the job</H2>
      <P>
        Say your rule is that refunds over $200 need a manager&apos;s approval.
        The obvious quiz question is &quot;What is the refund limit?&quot; We put
        that single question in a Graspful course file and ran the review from{" "}
        <code>@graspful/cli</code> 0.3.0. This is the real output:
      </P>
      <Code>{`$ graspful review quiz.yaml
FAIL
Score: 7/10

Failures:
  [FAIL] difficulty_staircase: "refund-limit" has problems at only
    1 difficulty level(s) - need 2+
  [FAIL] problem_variant_depth: "refund-limit/refund-limit-kp1"
    has 1 problem(s) - need 3+
  [FAIL] worked_example_coverage: 0/1 authored concepts have worked
    examples (0%) - need 50%+`}</Code>
      <P>
        One question at one level gives you nothing new to ask on day 7. We
        rewrote it as a choice between real amounts, then added a worked
        example and two situations. One of them:
      </P>
      <Code>{`- type: scenario
  difficulty: 3
  question: An angry customer on chat wants $260 back now. Your
    manager is in a meeting for an hour. What do you write?
  options:
    - Your refund of $260 is on its way.
    - I'm checking this refund with my manager and will reply
      within two hours.
    - We don't give refunds that large.
  correct: 1
  explanation: $260 needs approval before you promise it. Give a
    time for your reply, and make no promise about the refund.`}</Code>
      <P>
        The new version scored 10/10. The score checks structure, so have
        someone who does the job read the answers too. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list every check.
      </P>

      <H2 id="graspful">Let the software schedule the reviews</H2>
      <P>
        A form works for five facts and ten people. Past that, somebody has to
        track who missed what. Graspful keeps that record for each learner and
        each concept:
      </P>
      <P>
        <strong>A pass takes two correct answers in a row.</strong> One lucky
        guess doesn&apos;t count.
      </P>
      <P>
        <strong>Reviews spread out as memory holds.</strong> The gaps run 1, 3,
        7, 14, 30, 60, 120 and 240 days. A failed review can shorten the gap. See{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          how to add spaced repetition to a course
        </A>{" "}
        for the full schedule.
      </P>
      <P>
        <strong>People skip what they know.</strong> A diagnostic at the start
        finds it, so an experienced hire isn&apos;t retaught the basics.
      </P>
      <P>
        It has limits. People have to open the course to do a review. The
        creator dashboard shows the number of learners and average completion,
        with no report for each person. Graspful also isn&apos;t a searchable
        handbook, so keep your checklists where people already look.
      </P>
      <P>
        If your training starts as written procedures, follow{" "}
        <A href="/blog/turn-sops-into-onboarding-training">
          how to turn SOPs into onboarding training
        </A>
        . To build a first course with an AI agent, start with the{" "}
        <A href="/docs/quickstart">quickstart</A>.
      </P>
    </>
  );
}
