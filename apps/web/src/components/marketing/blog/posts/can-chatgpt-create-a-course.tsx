import { A, Code, H2, P } from "../prose";

const gaps: string[][] = [
  [
    "Order of topics",
    "Concepts list their prerequisites. A lesson opens only when the ones before it are mastered.",
  ],
  [
    "Enough practice",
    "The review fails any knowledge point with fewer than 3 questions, and any concept with questions at only one difficulty.",
  ],
  [
    "Questions match the lesson",
    "The review fails a question that shares no words with its lesson, worked example or prerequisites.",
  ],
  [
    "What each learner knows",
    "A placement test skips what a learner already knows. Mastery is tracked per concept.",
  ],
  [
    "Coming back before they forget",
    "Spaced reviews bring a concept back as the learner's memory of it fades.",
  ],
  [
    "A place to take it",
    "The course runs on a hosted site with sign-in and progress for each learner.",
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

export function CanChatgptCreateACourse() {
  return (
    <>
      <P>
        Yes, ChatGPT can write a course: an outline, lessons and quiz
        questions, in minutes. What a chat gives you is text. It doesn&apos;t
        check that the course teaches in the right order, that there is enough
        practice, or that the questions test what the lessons teach, and it
        doesn&apos;t run the course for learners. Graspful is an adaptive
        learning platform where AI agents build courses through a CLI and an
        MCP server, and it runs those courses for each learner.
      </P>
      <P>
        This post shows the gap with real output. We wrote a short course in
        the shape a chat usually returns, ran Graspful&apos;s checks on it,
        then fixed it until it passed.
      </P>

      <H2 id="what-chatgpt-does-well">What ChatGPT does well</H2>
      <P>
        A chat assistant is good at the first draft. Give it your notes, a
        handbook or a topic, and ask for modules, lessons and a quiz. You get a
        clean outline and plain explanations fast. For many creators that is
        the hardest part: getting from a pile of knowledge to a structure.
      </P>
      <P>
        Use it for that. Ask for an outline, push back on the order, ask it to
        split big topics into small ones, and ask for examples from your own
        material. Then check the draft against what a course needs.
      </P>

      <H2 id="chat-draft">A chat-style draft, checked</H2>
      <P>
        Here is a three-lesson course on writing bug reports for new support
        staff. We wrote it by hand in the shape a chat draft usually has: a
        flat list of lessons, one short explanation each, and one quiz
        question per lesson. It is valid course YAML:
      </P>
      <Code>{`concepts:
  - id: what-is-a-bug-report
    name: What a bug report is for
    knowledgePoints:
      - id: what-is-a-bug-report-kp1
        instruction: A bug report tells an engineer what went wrong,
          where, and how to make it happen again ...
        problems:
          - id: what-is-a-bug-report-kp1-p1
            type: multiple_choice
            question: What is the main job of a bug report?
            ...
  - id: steps-to-reproduce
    ...
  - id: expected-vs-actual
    ...`}</Code>
      <P>
        It passes <code>graspful validate</code>, because the format is right.
        Then the review (<code>@graspful/cli</code> 0.3.0, real output, long
        lines trimmed):
      </P>
      <Code>{`$ graspful describe chat-draft.yaml
Concepts: 3 (3 authored, 0 stubs)
KPs: 3, Problems: 3
Graph depth: 1

$ graspful review chat-draft.yaml
FAIL
Score: 6/10
Failures:
  [FAIL] difficulty_staircase: "what-is-a-bug-report" has problems
  at only 1 difficulty level(s) - need 2+; ...
  [FAIL] problem_teaching_alignment: "steps-to-reproduce/
  steps-to-reproduce-kp1" has 1 problem(s) that share no vocabulary
  with the KP's instruction, worked example, earlier KPs, or
  prerequisite concepts
  [FAIL] problem_variant_depth: "what-is-a-bug-report/
  what-is-a-bug-report-kp1" has 1 problem(s) - need 3+; ...
  [FAIL] worked_example_coverage: 0/3 authored concepts have worked
  examples (0%) - need 50%+`}</Code>
      <P>Four problems, and each one is common in chat drafts:</P>
      <P>
        <strong>One question per lesson.</strong> A learner who sees the same
        question twice can pass by remembering the answer. The review wants at
        least 3 questions per knowledge point, so practice and review can use
        a different one each time.
      </P>
      <P>
        <strong>Every question at one level.</strong> A course should start
        with recall and move up to applying the idea. The review wants at
        least two difficulty levels per concept.
      </P>
      <P>
        <strong>A question the lesson doesn&apos;t teach.</strong> The steps
        lesson talks about &quot;exact values&quot;, and the question asked
        which step was &quot;written well&quot;. The words didn&apos;t match,
        so the check flagged it. This is a vocabulary check, so it catches
        drift, not wrong facts.
      </P>
      <P>
        <strong>No worked examples.</strong> Chat drafts explain the idea and
        go straight to the quiz. The review wants a worked example in at least
        half the concepts.
      </P>
      <P>
        The graph depth of 1 also tells you something: no lesson depends on
        another. In a real course, steps to reproduce come before expected vs
        actual result, because the second builds on the first.
      </P>

      <H2 id="fixed">The same course, fixed</H2>
      <P>
        We added a worked example to each concept, two more questions per
        knowledge point at difficulties 1 to 3, reworded the steps question to
        use the lesson&apos;s words, and linked the concepts in order:
      </P>
      <Code>{`  - id: steps-to-reproduce
    prerequisites: [what-is-a-bug-report]
  - id: expected-vs-actual
    prerequisites: [steps-to-reproduce]

$ graspful describe fixed.yaml
KPs: 3, Problems: 9
Graph depth: 3

$ graspful review fixed.yaml
PASS
Score: 10/10`}</Code>
      <P>
        A 10/10 score means the course is complete and well formed. It does
        not prove the facts are right. Read every lesson and answer key
        against your source before you publish. The{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          quality checklist
        </A>{" "}
        covers the checks only a person can do.
      </P>

      <H2 id="what-a-chat-leaves-out">What a chat leaves out, and what fills it</H2>
      <Table head={["What a course needs", "How Graspful handles it"]} rows={gaps} />
      <P>
        Graspful only publishes a course that scores 10/10: the server runs
        the same review when you publish, and a course that fails stays a
        draft. The <A href="/docs/review-gate">review gate docs</A> list all
        10 checks, and the{" "}
        <A href="/blog/how-to-create-an-adaptive-learning-course">
          adaptive course guide
        </A>{" "}
        explains the placement test and mastery rules. The{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          spaced repetition guide
        </A>{" "}
        has the review schedule.
      </P>

      <P>
        Comparing other tools too? See{" "}
        <A href="/blog/best-ai-tool-for-creating-course-content">
          five tests to run on any AI course tool
        </A>
        .
      </P>

      <H2 id="workflow">A workflow that uses both</H2>
      <P>
        Draft in ChatGPT if you like working in a chat. When you have an
        outline you trust, move to an agent that can edit files and run
        commands, such as Codex, Claude Code or Cursor. The Graspful MCP server
        runs on your machine, so you connect it to one of those agents. For
        Codex:
      </P>
      <Code>{`codex mcp add graspful --env GRASPFUL_API_KEY=gsk_your_key_here -- bunx @graspful/mcp`}</Code>
      <P>
        You need the API key only to import and publish. Scaffold, validate
        and review run without an account, from the agent or the CLI:
      </P>
      <Code>{`bunx @graspful/cli validate course.yaml
bunx @graspful/cli review course.yaml`}</Code>
      <P>Then give the agent your outline and a prompt like this:</P>
      <Code>{`Turn this outline into a Graspful course YAML file. Split each
lesson into concepts of one idea each, and list as prerequisites only
the concepts a lesson needs. For each knowledge point, write the
teaching text, one worked example, and at least 3 questions at 2 or
more difficulty levels that use the lesson's words. Run graspful
validate and graspful review after each concept and fix every failure.`}</Code>
      <P>
        The <A href="/docs/mcp">MCP setup</A> covers Claude Code, Cursor, VS
        Code and Codex. The <A href="/docs/course-schema">course schema</A>{" "}
        lists every field, and the{" "}
        <A href="/blog/turn-docs-into-a-course-with-claude-code">
          docs-to-course walkthrough
        </A>{" "}
        shows a longer build from start to finish. When the review passes,{" "}
        <code>graspful import course.yaml --org your-org --publish</code> puts
        the course live.
      </P>
      <P>
        Working from NotebookLM instead? Read{" "}
        <A href="/blog/can-notebooklm-create-a-course">
          can NotebookLM create a course?
        </A>
      </P>
    </>
  );
}
