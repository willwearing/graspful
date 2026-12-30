import { A, Code, H2, P } from "../prose";

const results: string[][] = [
  ["Sales", "60", "92%", "B, 78%"],
  ["Firefighter exam prep", "65", "85%", "B, 82%"],
  ["Onboarding", "231", "62%", "A, 27%"],
  ["Electrical code", "120", "36%", "B, 45%"],
  ["Product data model", "252", "25%", "Even"],
  ["Data models", "75", "7%", "Even"],
];

const readings: string[][] = [
  ["Longest option near blind guessing", "Length gives nothing away", "Move on to the letters"],
  ["Longest option far above guessing", "Learners can score without reading", "Trim the right answers, then build up the wrong ones"],
  ["Longest option far below guessing", "Learners can rule out the longest one", "Let the right answer be the longest sometimes"],
  ["One letter far above the rest", "Learners can guess the letter", "Move the answers around or shuffle the options"],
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

export function CheckAiGeneratedQuizQuestions() {
  return (
    <>
      <P>
        To check AI-generated quiz questions, first see if someone can pass
        without knowing the subject: always pick the longest option, then
        always pick the same letter. Next, read each question for a single
        right answer, and match that answer to a line in your source. Graspful
        is an adaptive learning platform where AI agents build courses through
        a CLI and an MCP server, so we ran the first test on our own courses.
      </P>
      <P>
        One of them failed badly. It has 60 questions, and picking the longest
        option gets 92% of them right. It had also passed our automated review
        with 10/10. Below are the numbers, the script so you can test your own
        quiz, and how to fix what it finds.
      </P>

      <H2 id="longest-option">Can someone pass by picking the longest option?</H2>
      <P>
        A right answer has to be true, so writers add conditions and detail to
        it. The wrong ones stay short. The person taking the quiz learns to
        pick the long one.
      </P>
      <P>
        One person who makes a study tool{" "}
        <A href="https://www.reddit.com/r/studytips/comments/1yt245z/i_checked_473_quiz_questions_written_by_ai_always/">
          checked 473 AI-written questions
        </A>{" "}
        and scored about 47% by always picking the longest option. Blind
        guessing gets 25%. They call it a small test: one run, science
        textbooks, smaller models. We ran the same check on every course file
        in the{" "}
        <A href="https://github.com/willwearing/graspful/tree/main/content">
          Graspful repo
        </A>{" "}
        with 60 or more four-option questions:
      </P>
      <Table
        head={["Course", "Questions", "Score from the longest option", "Most common answer"]}
        rows={results}
      />
      <P>
        The last row has the opposite problem. The longest option is almost
        never right, so a learner can cross it out and guess from three. A good
        quiz lands near 25%.
      </P>
      <P>
        People make this mistake too. In a{" "}
        <A href="https://pubmed.ncbi.nlm.nih.gov/27681933/">
          2016 study of 1,925 exam questions
        </A>{" "}
        written by veterinary faculty, a longest right answer was one of the
        most common flaws. A{" "}
        <A href="https://pubmed.ncbi.nlm.nih.gov/41407519/">2026 study</A>{" "}
        compared 100 ChatGPT questions with 100 from faculty, for eye doctors in
        training. It found writing flaws in 56% of the ChatGPT questions and
        27% of the faculty ones.
      </P>

      <H2 id="script">Test your own quiz with this script</H2>
      <P>
        Put your quiz in a spreadsheet with the columns <code>question</code>,{" "}
        <code>A</code>, <code>B</code>, <code>C</code>, <code>D</code> and{" "}
        <code>answer</code>, where the answer is a letter. Export it as CSV and
        save this as <code>quiz_check.py</code>. It needs Python 3 and nothing
        else:
      </P>
      <Code>{`import csv, sys
from collections import Counter

letters, longest, chance, total = Counter(), 0, 0, 0
for row in csv.DictReader(open(sys.argv[1], encoding="utf-8-sig")):
    options = {k: row[k].strip() for k in "ABCD" if (row.get(k) or "").strip()}
    answer = row["answer"].strip().upper()
    top = max(len(text) for text in options.values())
    tied = [k for k, text in options.items() if len(text) == top]
    longest += (answer in tied) / len(tied)
    chance += 1 / len(options)
    letters[answer] += 1
    total += 1

print(f"Questions:           {total}")
print(f"Always pick longest: {longest / total:.0%}")
print(f"Blind guessing:      {chance / total:.0%}")
for k in sorted(letters):
    print(f"Answer is {k}:         {letters[k] / total:.0%}")`}</Code>
      <P>This is the real output for our sales course:</P>
      <Code>{`$ python3 quiz_check.py sales.csv
Questions:           60
Always pick longest: 92%
Blind guessing:      25%
Answer is A:         2%
Answer is B:         78%
Answer is C:         15%
Answer is D:         5%`}</Code>
      <P>
        If two options tie for longest, the script counts it as a guess between
        them. Leave out true or false questions. With fewer than about 20
        questions, a few of them can swing the result, so read those by eye.
      </P>
      <Table head={["What you see", "What it means", "What to do"]} rows={readings} />

      <H2 id="read">Four checks a person has to do</H2>
      <P>
        A script can count letters. It can&apos;t tell you if the question is
        any good. Read a sample of 10 for these:
      </P>
      <P>
        <strong>Cover the options.</strong> Can you answer from the question
        alone? If the question only makes sense once you see the choices, it
        isn&apos;t asking anything yet. &quot;Which of these is true?&quot;
        fails this one.
      </P>
      <P>
        <strong>Argue for each wrong answer.</strong> Try to defend it. If you
        can, the question has two right answers. If nobody would ever pick it,
        replace it with a mistake people really make.
      </P>
      <P>
        <strong>Find the line in the source.</strong> Ask the AI to copy the
        sentence that proves each answer, then check that the sentence is
        there. If it isn&apos;t, fix the answer or cut the question.
      </P>
      <P>
        <strong>Read the explanation.</strong> It should say why the answer is
        right and why the tempting wrong one is wrong. &quot;B is
        correct&quot; teaches nothing.
      </P>

      <H2 id="fix">How to fix a question that gives itself away</H2>
      <P>
        Here&apos;s a real question from the firefighter course. You can answer
        it without ever holding a radio:
      </P>
      <Code>{`When transmitting a radio message on the fireground,
the correct procedure is to:

A. Press the transmit button and immediately begin speaking
B. Press the transmit button, pause briefly (1 second), then
   speak clearly using plain language and the unit identifier
C. Speak as quickly as possible to keep the channel clear
D. Use 10-codes exclusively for all transmissions`}</Code>
      <P>
        B is twice as long because it holds three facts: pause, use plain
        language, and say who you are. Test one of them here and give the other
        two their own questions. Then make every wrong answer a mistake about
        the same step:
      </P>
      <Code>{`You need to send a radio message on the fireground.
What do you do first?

A. Press the button and start speaking straight away
B. Start speaking, then press the button a second later
C. Press the button, pause a second, then speak
D. Press the button and wait for someone to reply`}</Code>
      <P>
        The right answer is now the shortest, and you have to know about the
        pause to pick it. Don&apos;t make the right answer the shortest every
        time, or you&apos;ll build a new pattern. The goal is no pattern.
      </P>
      <P>
        You can ask your AI agent to do this. Telling it to &quot;make all
        options the same length&quot; may not be enough: the person who tested
        473 questions tried that on 71 more, and the longest option still
        scored 52%. Give the agent the script and a target it can check:
      </P>
      <Code>{`Run quiz_check.py on quiz.csv. For each question where the
right answer is the longest option, move extra detail into the
explanation, or split it into its own question. Rewrite wrong
answers as mistakes a beginner would make on the same step.
Keep the facts the same. Run the script again and stop when
"Always pick longest" is between 20% and 35% and no letter
is above 35%. Then list every question you changed.`}</Code>
      <P>
        Read the changed questions yourself. A shorter answer can lose the
        condition that made it true. The ranges are our rule of thumb for
        quizzes of 50 or more questions with four options.
      </P>

      <H2 id="graspful">What the Graspful review checks, and what it misses</H2>
      <P>
        <code>graspful review</code> checks structure. It fails a course with
        duplicate questions, fewer than three practice questions for a
        knowledge point, one difficulty level across a concept, or an answer
        key that points at nothing. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list all 10 checks.
      </P>
      <P>
        It doesn&apos;t look at option length or answer position today, which
        is how our sales course got 10/10. Graspful also shows options in the
        order they appear in the course file, so a file full of Bs stays full
        of Bs.
      </P>
      <P>
        That matters, because a learner passes a knowledge point with two right
        answers in a row. If the longest option is right 92% of the time, two
        blind picks get through about 85% of the time. So run the script as
        well as the review before you publish. The{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          course quality checklist
        </A>{" "}
        covers the rest of the course, and{" "}
        <A href="/blog/design-a-mastery-learning-course">
          how to design a mastery learning course
        </A>{" "}
        covers what a pass should prove.
      </P>
      <P>
        To have an agent write your first course and its questions, start with
        the <A href="/docs/quickstart">quickstart</A>.
      </P>
    </>
  );
}
