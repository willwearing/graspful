import { A, Code, H2, P } from "../prose";

const examRules: string[][] = [
  ["When it opens", "Every concept in the section is mastered and none needs review."],
  ["Pass mark", "75% by default. Set passingScore from 0 to 1."],
  ["Length", "10 questions by default. Set questionCount and an optional time limit."],
  ["Coverage", "A blueprint sets the minimum questions per concept."],
  ["Exam-only questions", "Problems marked purpose: exam never show up in lessons, quizzes or reviews."],
  ["Retakes", "Questions the learner saw in an earlier attempt are picked last."],
  ["Pass", "The section is certified and the next section opens."],
  ["Fail", "Any concept where the learner got under half right goes back to needs review."],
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

export function HowToCreateAnExamPrepCourse() {
  return (
    <>
      <P>
        To create an exam prep course, start from the official syllabus, split
        each subject into small concepts, map which concept needs which, and
        write exam-style questions at more than one difficulty for every
        concept. Then add practice exams that only open once a learner is
        ready. Graspful is an adaptive learning platform where AI agents like
        Claude Code build courses through a CLI and an MCP server, and it runs
        those courses for each learner.
      </P>
      <P>
        This post uses a real course file from the Graspful repo: New York
        State Real Estate Salesperson, built from the Department of State
        77-hour pre-licensing syllabus. It is not finished. It has the full
        map of 109 concepts, but only 3 have questions so far, and the review
        fails it. That makes it a useful example: you can see what the first
        pass gets right and what the checks still ask for.
      </P>

      <H2 id="syllabus">Step 1: Start from the official syllabus</H2>
      <P>
        Exam prep has one advantage over other courses: someone already wrote
        down what is on the test. Use that document as the source, not a
        textbook&apos;s chapter list or a competitor&apos;s course. The real
        file records it at the top:
      </P>
      <Code>{`course:
  id: ny-re-salesperson
  name: New York State Real Estate Salesperson
  description: Based on the DOS 77-hour pre-licensing syllabus (2022 edition)
  estimatedHours: 77
  sourceDocument: NY DOS Real Estate Salesperson Syllabus 2022`}</Code>
      <P>
        Each concept then points back to the syllabus subject it covers with{" "}
        <code>sourceRef</code>, and a tag for that subject. The New York file
        has 19 subjects, from license law (5 concepts) to legal issues (15
        concepts) to mortgage brokerage (2 concepts). When a learner asks
        &quot;is this on the exam?&quot;, the answer is in the file.
      </P>

      <H2 id="concepts">Step 2: Split each subject into small concepts</H2>
      <P>
        A syllabus subject is too big to track. &quot;Law of Agency&quot; is
        one line in the syllabus and 10 concepts in the course: fiduciary
        duties, creation of agency, the seller&apos;s agent relationship and so
        on. The platform tracks mastery and memory per concept, so a learner
        who knows agency in general but mixes up two of the duties gets drilled
        on those duties, not the whole subject.
      </P>
      <P>
        Each concept gets a difficulty from 1 to 10 and a time estimate. In
        the real file, &quot;Licensing Categories&quot; is difficulty 2 and 20
        minutes. &quot;Cap Rate and NOI Calculations&quot; is difficulty 7.
      </P>

      <H2 id="prerequisites">Step 3: Map the order learners need, not the syllabus order</H2>
      <P>
        The syllabus lists subjects in an order that suits a classroom. It does
        not say which topics depend on which. Here is one chain from the real
        file, trimmed:
      </P>
      <Code>{`- id: market-value-definition     # Subject 8: Valuation
- id: income-approach             # Subject 8: Valuation
  prerequisites: [market-value-definition]
- id: net-operating-income        # Subject 16: Commercial
  prerequisites: [income-approach, mortgage-basics]   # mortgage-basics is Subject 5
- id: cap-rate-and-noi            # Subject 16: Commercial
  prerequisites: [net-operating-income, income-approach]`}</Code>
      <P>
        Cap rate questions are in Subject 16, but a learner can&apos;t do them
        without valuation from Subject 8 and finance from Subject 5. With the
        map in place, Graspful only opens a concept when its prerequisites are
        mastered, so nobody starts on cap rates before they can read an income
        statement. In the New York file, 89 of the 109 concepts have
        prerequisites, and the longest chain is 6 concepts deep. The{" "}
        <A href="/docs/concepts/knowledge-graph">knowledge graph docs</A>{" "}
        explain the edge types.
      </P>

      <H2 id="questions">Step 4: Write exam-style questions at two or more difficulties</H2>
      <P>
        A licensing exam tests recall, rules applied to a case, and math.
        Write all three. These are real questions from the file:
      </P>
      <Code>{`- id: fid-p2
  type: multiple_choice
  question: A seller tells their listing agent that they will accept
    $20,000 less than the asking price. The agent shares this with a
    prospective buyer. Which fiduciary duty was violated?
  options: [Obedience, Loyalty, Confidentiality, Accountability]
  correct: 2

- id: cr-p1
  type: multiple_choice
  question: A property generates $120,000 in NOI and is valued at
    $1,500,000. What is the capitalization rate?
  options: [6%, 8%, 10%, 12.5%]
  correct: 1`}</Code>
      <P>
        Every problem should have an explanation, because on exam prep the
        explanation is where most of the learning happens. Give each problem a{" "}
        <code>difficulty</code> from 1 to 5. The New York file doesn&apos;t,
        so every problem counts as 3 and the course fails the difficulty
        check below. Graspful supports multiple choice, fill in the blank,
        true or false, ordering, matching and scenario questions.
      </P>

      <H2 id="review">Step 5: Run the checks before you write the rest</H2>
      <P>
        Run the review on the skeleton early. It shows what &quot;done&quot;
        means before you write 100 more concepts the wrong way. This is the
        real output for the New York file today (<code>@graspful/cli</code>{" "}
        0.3.0, trimmed):
      </P>
      <Code>{`$ graspful describe ny-real-estate-salesperson.yaml
Course: "New York State Real Estate Salesperson" (v2024.1)
Concepts: 109 (3 authored, 106 stubs)
KPs: 9, Problems: 18
Graph depth: 6
Missing: 106 concepts need KPs, 0 KPs need problems

$ graspful review ny-real-estate-salesperson.yaml
FAIL
Score: 6/10
Failures:
  [FAIL] publication_readiness: "licensing-categories" has no
  authored knowledge points; ... "fiduciary-duties/fiduciary-oldcar"
  instruction is a file reference; include its teaching text
  directly before publication; ... (+121 more)
  [FAIL] difficulty_staircase: "fiduciary-duties" has problems at
  only 1 difficulty level(s) - need 2+; ...
  [FAIL] problem_teaching_alignment: "forms-of-co-ownership/
  tenancy-in-common" has 2 problem(s) that share no vocabulary with
  the KP's instruction, worked example, earlier KPs, or
  prerequisite concepts; ...
  [FAIL] problem_variant_depth: "fiduciary-duties/fiduciary-vs-customer"
  has 1 problem(s) - need 3+; ...`}</Code>
      <P>
        Four lessons for the rest of the build. Put the teaching text in the
        file, not in a separate file it points to. Tag each question with a
        difficulty. Teach the words the questions use. Write at least 3
        questions per knowledge point, so a learner can&apos;t pass by
        remembering one. A course has to score 10/10 to publish. The{" "}
        <A href="/docs/review-gate">review gate docs</A> list all 10 checks,
        and the{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          quality checklist
        </A>{" "}
        covers what the checks can&apos;t catch, like a wrong answer key.
      </P>

      <H2 id="practice-exams">Step 6: Add practice exams per section</H2>
      <P>
        Concept mastery is not the same as passing a mixed exam. Graspful
        handles this with section exams. Group concepts into sections (one
        per syllabus subject works well) and give each section an exam:
      </P>
      <Code>{`sections:
  - id: s16-commercial
    name: Commercial & Investment Properties
    sectionExam:
      passingScore: 0.75
      questionCount: 5
      timeLimitMinutes: 10
      blueprint:
        - conceptId: cap-rate-and-noi
          minQuestions: 3

concepts:
  - id: net-operating-income
    section: s16-commercial
  - id: cap-rate-and-noi
    section: s16-commercial`}</Code>
      <P>
        We ran this on the New York file. With only cap-rate-and-noi in the
        section, validate fails with{" "}
        <code>Section &quot;s16-commercial&quot; needs at least two concepts when sectionExam is enabled</code>
        . With both concepts it passes. Here is what the platform does with
        the exam:
      </P>
      <Table head={["Rule", "What happens"]} rows={examRules} />
      <P>
        If you want questions learners have never seen in practice, mark them{" "}
        <code>purpose: exam</code>. Once a section has any of those, its exam
        draws only from them. Validate also checks that each section has
        enough questions for its exam and its blueprint, so you find a short
        pool before a learner does.
      </P>

      <H2 id="adaptive">What the learner gets</H2>
      <P>
        A placement test uses the questions you wrote to skip what a learner
        already knows. Someone who works in a brokerage may skip most of
        agency and start on finance. Lessons open in map order. Spaced reviews
        bring back concepts as memory fades, which matters when the exam is
        weeks after the lesson. The{" "}
        <A href="/blog/how-to-create-an-adaptive-learning-course">
          adaptive course guide
        </A>{" "}
        has the exact rules, and the{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          spaced repetition guide
        </A>{" "}
        has the review schedule.
      </P>

      <H2 id="build">Build it with an agent</H2>
      <P>
        The whole course is one YAML file, and the checks run on your machine
        without an account. With Claude Code or Cursor, a prompt like this
        works:
      </P>
      <Code>{`Build an exam prep course from the official syllabus in ./source.
Make one section per syllabus subject and tag every concept with a
sourceRef to its subject. Split subjects into concepts of one idea
each, and list as prerequisites only the concepts a lesson needs.
For each knowledge point, write the teaching text inline and at
least 3 exam-style questions with explanations, at 2 or more
difficulty levels. Add a section exam to each section. Run graspful
validate and graspful review after each concept and fix every failure.`}</Code>
      <P>
        Then check the answer keys against the syllabus yourself; a review
        can&apos;t tell a wrong rule from a right one. When the review passes,{" "}
        <code>graspful import course.yaml --org your-org --publish</code>{" "}
        puts the course live, and that step needs an account. The{" "}
        <A href="/docs/mcp">MCP setup</A> connects your editor, the{" "}
        <A href="/docs/course-schema">course schema</A> lists every field, and
        the <A href="/docs/quickstart">quickstart</A> has every command in one
        place.
      </P>
    </>
  );
}
