import { A, Code, H2, P } from "../prose";

const edits: string[][] = [
  [
    "Fix a typo or reword a lesson",
    "Safe",
    "The knowledge point keeps its ID, so it is updated in place. Learners keep their mastery.",
  ],
  [
    "Fix a question or its answer key",
    "Safe",
    "The problem is matched by its ID and updated in place.",
  ],
  [
    "Add a question, knowledge point or concept",
    "Safe",
    "New items are created. Each learner already enrolled gets a fresh, unstarted state for a new concept.",
  ],
  [
    "Add a section",
    "Safe",
    "Enrolled learners get the new section in a locked state until they reach it.",
  ],
  [
    "Reorder items or move a concept to another section",
    "Safe",
    "Order and section are fields on the same record. The ID does not change.",
  ],
  [
    "Change prerequisites",
    "Safe",
    "The prerequisite links are rebuilt from the file on every import. Mastery records are not touched.",
  ],
  [
    "Rename an ID",
    "Blocked",
    "To the platform, a new ID is new content and the old ID is a removal. The import stops.",
  ],
  [
    "Remove an item",
    "Blocked unless you archive",
    "Add --archive-missing to retire it. Learner state is kept, and the item leaves the course.",
  ],
  [
    "Change the course ID",
    "New course",
    "The import creates a second course. Learners stay on the old one.",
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

export function UpdateACourseWithoutLosingLearnerProgress() {
  return (
    <>
      <P>
        Give every lesson, question and section a stable ID, and edit the
        content behind that ID in place. Progress is stored against the ID, so
        a reworded lesson or a fixed answer key keeps every learner&apos;s
        mastery, while a renamed or deleted ID is what loses it. Graspful is
        an adaptive learning platform where AI agents build courses through a
        CLI and an MCP server, and its import enforces this rule for you.
      </P>
      <P>
        This post lists what each kind of edit does to learner progress, shows
        a real edit that passes validation but would still lose progress, and
        gives a one-line check you can run before you ship an update.
      </P>

      <H2 id="why-progress-gets-lost">Why course updates lose progress</H2>
      <P>
        Course forums are full of the same story. An author fixes a slide,
        republishes a SCORM package, and learners who were halfway through
        start again. The tool saw a new package, so it treated the progress
        on the old one as belonging to something else.
      </P>
      <P>
        The cause is always identity. A learning platform stores progress
        against an identifier: a package, a lesson, a question. If an update
        changes the identifier, the platform can&apos;t connect old progress
        to new content. If the identifier stays the same, the content can
        change and the progress stays where it is.
      </P>
      <P>
        So the useful question is which of your edits change an identifier.
        In a Graspful course the answer is explicit, because every section,
        concept, knowledge point and problem has an <code>id</code> in the{" "}
        <A href="/docs/course-schema">course YAML</A>.
      </P>

      <H2 id="what-each-edit-does">What each kind of edit does to learner progress</H2>
      <P>
        This is how a re-import with <code>--replace</code> treats each change.
        Sections, concepts and knowledge points are matched by their ID, and
        problems by their ID inside the knowledge point.
      </P>
      <Table head={["Edit", "Result", "What happens"]} rows={edits} />
      <P>
        Most edits an author makes after launch are in the safe rows. The
        dangerous ones are the edits that look harmless: tidying an ID, or
        deleting a question you no longer like.
      </P>

      <H2 id="real-example">A real edit that passes validation</H2>
      <P>
        Here is a real update to our sample JavaScript Fundamentals course
        (15 concepts, 45 problems). It makes two changes: it rewords one
        lesson, and it gives a problem a clearer ID.
      </P>
      <Code>{`-          - id: var-decl-p2
+          - id: var-decl-const-mutation`}</Code>
      <P>
        The file is still valid. <code>graspful validate</code> (CLI 0.3.0)
        checks the schema and the graph, and it passes:
      </P>
      <Code>{`$ bunx @graspful/cli validate course.yaml
PASS  course validation
  fileType: course
  concepts: 15
  knowledgePoints: 15
  problems: 45`}</Code>
      <P>
        Validation runs on your machine and only sees the file. It can&apos;t
        know that <code>var-decl-p2</code> is live and has learner answers
        against it. The platform does. When you re-import this file with{" "}
        <code>--replace</code>, the import stops before it changes anything,
        with this error:
      </P>
      <Code>{`Destructive course updates are blocked because they can wipe learner
progress. Missing from replace import: problems
[variables-and-declarations:let-const-var-differences:var-decl-p2].
Keep stable slugs and revise content in place, or re-run with
archiveMissing to retire missing content without deleting learner state.`}</Code>
      <P>
        The reworded lesson would have been fine. The rename is what the
        import refuses. The fix is to put the old ID back and keep the new
        wording.
      </P>

      <H2 id="check-before-you-ship">Check for removed IDs before you ship</H2>
      <P>
        If your course lives in Git, you can catch this before the import.
        Every ID in the course file is on a line that starts with{" "}
        <code>id:</code> or <code>- id:</code>, so a removed ID is a removed
        line. Compare the file with the live version:
      </P>
      <Code>{`git diff -U0 origin/main -- course.yaml | grep -E '^-\\s+(- )?id:'`}</Code>
      <P>
        On the edit above it prints one line:
      </P>
      <Code>{`-          - id: var-decl-p2`}</Code>
      <P>
        No output means no ID was removed or renamed. Run the same command
        with <code>^\+</code> in place of <code>^-</code> to list new IDs. In
        CI, fail the job when the first command prints anything, unless the
        pull request is meant to retire content. The{" "}
        <A href="/blog/git-based-course-authoring">Git-based authoring guide</A>{" "}
        shows a full CI job around <code>graspful validate</code> and{" "}
        <code>graspful review</code>.
      </P>

      <H2 id="retire-content">When you do mean to remove something</H2>
      <P>
        Sometimes a lesson is wrong or out of date and has to go. Delete it
        from the file and re-import with both flags:
      </P>
      <Code>{`bunx @graspful/cli import course.yaml --org your-org --replace --archive-missing`}</Code>
      <P>
        The removed sections, concepts, knowledge points and problems are
        archived. Add <code>--format json</code> to see each one listed in
        the result&apos;s <code>warnings</code>. Archived items leave the
        course for every learner, but their learner state is not deleted. If
        you put the same ID back in the file later and re-import, the same
        record comes back.
      </P>
      <P>
        One detail to know: the platform still counts an archived item as
        part of the course when it compares files. Keep{" "}
        <code>--archive-missing</code> on later imports of that course, or the
        import will stop on the items you already retired.
      </P>
      <P>
        Agents get the same controls. The <code>graspful_import_course</code>{" "}
        and <code>graspful_import_academy</code> tools on the{" "}
        <A href="/docs/mcp">MCP server</A> take <code>replace</code> and{" "}
        <code>archiveMissing</code>, so an agent that edits your course can&apos;t
        drop content by accident either.
      </P>

      <H2 id="published-courses">Published courses must still pass review</H2>
      <P>
        One more gate applies to a course that is live. Before a replace
        import changes a published course, the platform runs the same{" "}
        <A href="/docs/review-gate">10 review checks</A> as{" "}
        <code>graspful review</code>. If the new file fails, the import stops
        with &quot;This course is published. Fix the review failures before
        replacing its live content.&quot;
      </P>
      <P>
        Our sample file shows why you should run review locally first. It
        passes validation, but review scores it 8 out of 10:
      </P>
      <Code>{`$ bunx @graspful/cli review course.yaml
FAIL
Score: 8/10
Stats: 15 concepts (15 authored, 0 stubs), 15 KPs, 45 problems

Failures:
  [FAIL] difficulty_staircase: "variables-and-declarations" has problems at only 1 difficulty level(s) - need 2+; "primitive-types" has problems at only 1 difficulty level(s) - need 2+; "function-declarations" has problems at only 1 difficulty level(s) - need 2+; "closures" has problems at only 1 difficulty level(s) - need 2+; "objects-and-prototypes" has problems at only 1 difficulty level(s) - need 2+ (+10 more)
  [FAIL] worked_example_coverage: 1/15 authored concepts have worked examples (7%) - need 50%+

Warnings:
  [WARN] key_prerequisite_links: 1 KP(s) missing key prerequisite (warning during backfill): variables-and-declarations.let-const-var-differences`}</Code>
      <P>
        If that course were published, this update would be rejected until
        those two checks pass. Learners never see a half-fixed version. The{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          quality checklist
        </A>{" "}
        explains each check and how to fix it.
      </P>

      <H2 id="update-checklist">A short update checklist</H2>
      <P>1. Edit content in place. Keep every existing ID.</P>
      <P>2. Give new items new IDs. Problem IDs must be unique.</P>
      <P>
        3. Run <code>graspful validate</code> and{" "}
        <code>graspful review</code>. Fix every failure.
      </P>
      <P>4. Run the removed-ID check against the live version of the file.</P>
      <P>
        5. Import with <code>--replace</code>. Add{" "}
        <code>--archive-missing</code> only when you mean to retire content.
      </P>
      <P>
        6. Never change <code>course.id</code> on a live course. A new ID makes
        a new course.
      </P>
      <P>
        A new concept starts unstarted for every learner already enrolled.
        The{" "}
        <A href="/blog/how-to-create-an-adaptive-learning-course">
          adaptive course guide
        </A>{" "}
        explains how each learner&apos;s path through the prerequisite graph
        is chosen.
      </P>
    </>
  );
}
