import { A, Code, H2, P } from "../prose";

const HELP_CREATE = "https://support.google.com/notebooklm/answer/16206563";
const HELP_FLASHCARDS = "https://support.google.com/gemininotebook/answer/16958963?hl=en";
const HELP_SOURCES = "https://support.google.com/gemininotebook/answer/16215270?hl=en";

const fit: string[][] = [
  [
    "You are learning a topic yourself",
    "NotebookLM",
    "Flashcards, quizzes and study guides from your own sources, with answers grounded in them.",
  ],
  [
    "A study group shares one set of sources",
    "NotebookLM",
    "Share the notebook as Viewer or Editor, or share a chat-only link.",
  ],
  [
    "Learners must go through topics in order",
    "A course",
    "Each concept lists its prerequisites, and a lesson opens only when they are mastered.",
  ],
  [
    "You need to know who learned what",
    "A course",
    "Mastery is tracked per concept for each learner who signs in.",
  ],
  [
    "Learners must still know it in a month",
    "A course",
    "Spaced reviews bring each concept back as the learner's memory of it fades.",
  ],
  [
    "New learners know some of it already",
    "A course",
    "A placement test skips what a learner already knows.",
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

export function CanNotebooklmCreateACourse() {
  return (
    <>
      <P>
        Not on its own. NotebookLM turns your sources into study material:
        flashcards, quizzes, study guides and audio or video overviews. It
        doesn&apos;t put lessons in an order learners must follow, track what
        each learner has mastered, or schedule reviews. Graspful is an
        adaptive learning platform where AI agents build courses through a CLI
        and an MCP server, and it runs those courses for each learner.
      </P>
      <P>
        This post shows what NotebookLM gives you, what a course needs on top,
        and how to turn a set of NotebookLM flashcards into a course, with
        real output from our checks.
      </P>

      <H2 id="what-notebooklm-makes">What NotebookLM makes from your sources</H2>
      <P>
        Google&apos;s help pages now call the product Gemini Notebook. As of
        December 8, 2026, the{" "}
        <A href={HELP_CREATE}>help page on creating a notebook</A> lists these
        Studio outputs: notes, Audio Overviews, Video Overviews, mind maps,
        reports (including a study guide and a briefing doc), data tables,
        flashcards or quizzes, slide decks and infographics.
      </P>
      <P>
        Flashcards and quizzes come from your own documents. The{" "}
        <A href={HELP_FLASHCARDS}>flashcards and quizzes help page</A> says you
        mark each card as &quot;Got it!&quot; or &quot;Missed it!&quot;, that
        your flashcard progress is kept when you leave and come back, and that
        you see your results at the end of a set and can review or retake it.
        You can practice the same cards, all cards, or only the ones you
        missed.
      </P>
      <P>
        You can share a notebook with up to 50 people from a personal account,
        as Viewer or Editor, or share a chat-only link. A free notebook holds
        up to 50 sources, per the{" "}
        <A href={HELP_SOURCES}>sources help page</A>.
      </P>
      <P>
        So yes, NotebookLM is good for learning. For one person studying
        their own material, it is one of the best tools there is.
      </P>

      <H2 id="what-a-course-needs">What a course needs on top</H2>
      <P>
        A course is for other people, and it has to work when you are not
        there. The help pages we read don&apos;t describe any of these:
      </P>
      <P>
        <strong>An order.</strong> Lessons that depend on each other must open
        in that order. A notebook is a pile of sources with outputs made from
        them.
      </P>
      <P>
        <strong>A record for each learner.</strong> Flashcard progress is kept
        for you. The owner analytics show users and queries per day, not who
        has learned which topic.
      </P>
      <P>
        <strong>Reviews on a schedule.</strong> &quot;Only cards you
        missed&quot; is a good filter. It is not a schedule that brings a
        topic back before a learner forgets it.
      </P>
      <P>
        <strong>Enough practice.</strong> A learner who sees the same card
        each time can pass by memory. A course needs several questions per
        idea, at more than one level.
      </P>
      <Table
        head={["If you need this", "Use", "Why"]}
        rows={fit}
      />

      <H2 id="flashcards-checked">A flashcard set, checked as a course</H2>
      <P>
        We wrote a short Git basics course in the shape a flashcard set has:
        one fact per card, one question per fact, and no link between the
        cards. Then we ran Graspful&apos;s checks on it (
        <code>@graspful/cli</code> 0.3.0, real output, long lines trimmed):
      </P>
      <Code>{`$ graspful describe flashcards.yaml
Concepts: 3 (3 authored, 0 stubs)
KPs: 3, Problems: 3
Graph depth: 1

$ graspful review flashcards.yaml
FAIL
Score: 7/10
Failures:
  [FAIL] difficulty_staircase: "what-is-a-commit" has problems at
  only 1 difficulty level(s) - need 2+; ...
  [FAIL] problem_variant_depth: "what-is-a-commit/what-is-a-commit-kp1"
  has 1 problem(s) - need 3+; ...
  [FAIL] worked_example_coverage: 0/3 authored concepts have worked
  examples (0%) - need 50%+`}</Code>
      <P>
        The format is valid, and the facts are right. It still fails, for
        three reasons that every flashcard set shares: one question per idea,
        every question at the same level, and no worked example. Graph depth 1
        says the fourth thing: nothing depends on anything else, though you
        can&apos;t understand a merge before you know what a branch is.
      </P>

      <H2 id="fixed">The same set, as a course</H2>
      <P>
        We linked the concepts in order, added a worked example to each, and
        wrote two more questions per idea, one of them a short scenario:
      </P>
      <Code>{`  - id: what-is-a-branch
    prerequisites: [what-is-a-commit]
  - id: what-is-a-merge
    prerequisites: [what-is-a-branch]

$ graspful describe fixed.yaml
KPs: 3, Problems: 9
Graph depth: 3

$ graspful review fixed.yaml
PASS
Score: 10/10`}</Code>
      <P>
        A 10/10 score means the course is complete and well formed. It does
        not prove the facts are right, so read every lesson and answer key
        against your sources. The{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          quality checklist
        </A>{" "}
        covers what only a person can check. Graspful only publishes a course
        that scores 10/10: the server runs the same{" "}
        <A href="/docs/review-gate">review</A> when you publish.
      </P>

      <H2 id="workflow">From a notebook to a course</H2>
      <P>
        Keep NotebookLM for what it does well: reading your sources and
        pulling out the key ideas. Then hand the result to an agent that can
        edit files and run commands, such as Claude Code, Cursor or Codex.
      </P>
      <P>
        1. In NotebookLM, make a study guide or briefing doc from your sources
        and save it as a file. Keep the sources themselves too.
      </P>
      <P>
        2. Connect the Graspful MCP server to your agent. The{" "}
        <A href="/docs/mcp">MCP setup</A> covers each editor. You need the API key only to import and publish. For Claude Code:
      </P>
      <Code>{`claude mcp add --scope user graspful --env GRASPFUL_API_KEY=gsk_your_key_here -- bunx @graspful/mcp`}</Code>
      <P>
        3. Give the agent the study guide, the sources and a prompt like this:
      </P>
      <Code>{`Build a Graspful course YAML file from study-guide.md. Use the files
in sources/ to check every fact. Make one concept per idea, and list as
prerequisites only the concepts each one needs. For each knowledge
point, write the teaching text, one worked example, and at least 3
questions at 2 or more difficulty levels that use the lesson's words.
Run graspful validate and graspful review after each concept and fix
every failure.`}</Code>
      <P>
        4. Validate and review run on your machine without an account. When
        the review passes, sign up for a free account and publish:
      </P>
      <Code>{`bunx @graspful/cli review course.yaml
bunx @graspful/cli import course.yaml --org your-org --publish`}</Code>
      <P>
        The <A href="/docs/course-schema">course schema</A> lists every field.
        The{" "}
        <A href="/blog/turn-docs-into-a-course-with-claude-code">
          docs-to-course walkthrough
        </A>{" "}
        shows a longer build, and{" "}
        <A href="/blog/can-chatgpt-create-a-course">
          Can ChatGPT create a course?
        </A>{" "}
        covers the same question for chat drafts.
      </P>
    </>
  );
}
