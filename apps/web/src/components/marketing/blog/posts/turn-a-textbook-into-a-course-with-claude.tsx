import { A, Code, H2, P } from "../prose";

const mapping: string[][] = [
  ["(not in the chapter)", "Independent clauses", "None", "Rules 3, 4 and 5 use the term. The chapter never teaches it."],
  ["Rule 1: possessive 's", "Possessive nouns", "None", "Needs nothing else, so it can open at any time."],
  ["Rule 2: commas in a series", "Commas in a list", "None", "Same."],
  ["Rule 4: comma before a conjunction", "Comma before a joining conjunction", "Independent clauses", "You have to see two clauses before you can join them."],
  ["Rule 5: no comma splices", "Semicolon between independent clauses", "Independent clauses, joining conjunction", "One repair for a splice is the comma and conjunction from Rule 4."],
  ["Rule 6: no broken sentences", "Sentence fragments", "Independent clauses", "The test is whether the words can stand alone."],
  ["Rule 3: commas around asides", "Commas around asides (2 lessons)", "Independent clauses", "The longest rule. It holds two ideas: paired commas, and which clauses take them."],
  ["Rule 7: opening phrases", "Opening phrases that match the subject", "Commas around asides", "Builds on setting a phrase off with a comma."],
];

const licenses: string[][] = [
  ["You wrote the book, or your company owns it", "Yes", "Check your publishing contract if a publisher holds the rights."],
  ["Public domain", "Yes", "Rules differ by country. Our example is public domain in the US."],
  ["Open license (Creative Commons and similar)", "Depends on the license", "Read it for credit, commercial use and changes."],
  ["Any other book", "Ask the publisher", "Buying a copy does not give you the right to publish its text."],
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

export function TurnATextbookIntoACourseWithClaude() {
  return (
    <>
      <P>
        Give Claude one chapter at a time. Have it list the ideas and the
        terms the chapter uses without teaching, put them in prerequisite
        order, and write a short lesson with a worked example and three or
        more questions for each one. Graspful is an adaptive learning platform
        where AI agents build courses through a CLI and an MCP server, and it
        runs those courses for each learner with mastery tracking and spaced
        reviews.
      </P>
      <P>
        The hard part is the order. A book can say &quot;see Rule 5&quot; in
        Rule 3 and trust you to flip ahead. A course has to decide what comes
        first. This post takes one real chapter through the whole process,
        with the real errors our checks gave us.
      </P>

      <H2 id="upload">Can you upload a textbook to Claude?</H2>
      <P>
        Yes, with page limits. As of December 2026, the Claude app takes PDFs
        of up to 1,000 pages. It reads text and visuals in PDFs of 100 pages
        or fewer. From 101 to 1,000 pages it reads the text only, so it misses
        diagrams and charts (
        <A href="https://support.claude.com/en/articles/8241126-uploading-files-to-claude">
          Claude&apos;s upload limits
        </A>
        ). Claude Code reads a long PDF in ranges of up to 20 pages at a time (
        <A href="https://code.claude.com/docs/en/tools-reference">
          tools reference
        </A>
        ).
      </P>
      <P>
        Split the book into one file per chapter, whichever tool you use. Each
        chapter then keeps its figures, and you can check one chapter&apos;s
        lessons against the source before you start the next.
      </P>

      <H2 id="rights">Check that you can use the book</H2>
      <P>
        Copyright doesn&apos;t protect facts, ideas or methods, but it can
        protect the way an author expresses them (
        <A href="https://www.copyright.gov/help/faq/faq-protect.html">
          US Copyright Office
        </A>
        ). That covers the author&apos;s wording, and it can cover their
        examples and exercises. This is a starting point, not legal advice:
      </P>
      <Table head={["The book", "Can you publish a course from it?", "Check"]} rows={licenses} />
      <P>
        This matters on Graspful, because there is no invite-only access yet.
        Anyone with the link to a published academy can sign up. Whatever the
        license, write the lessons and questions in your own words. A course
        needs shorter, plainer text than a book anyway.
      </P>

      <H2 id="chapter">The example: seven rules from a 1920 textbook</H2>
      <P>
        We used chapter II of{" "}
        <A href="https://www.gutenberg.org/ebooks/37134">
          The Elements of Style
        </A>{" "}
        by William Strunk Jr., which is public domain in the US. The chapter
        is about 2,000 words and has seven numbered rules on punctuation and
        sentences. It looks like a course outline already. Two things stop it
        from being one:
      </P>
      <P>
        <strong>It points forward.</strong> Rule 3 sends you to Rules 4, 5, 6,
        7, 16 and 18. Rule 4 sends you to Rule 5, and Rule 5 sends you back to
        Rule 4.
      </P>
      <P>
        <strong>It assumes a term.</strong> The chapter uses the word
        &quot;clause&quot; 24 times and never says what a clause is. The
        closest it gets is &quot;grammatically complete&quot; in Rule 5. A
        reader who doesn&apos;t know the term is lost by Rule 3.
      </P>

      <H2 id="book-order">What happens if you copy the chapter&apos;s structure</H2>
      <P>
        We first built the course the literal way: one concept per rule, with
        the book&apos;s cross-references as prerequisites. This is real output
        from <code>@graspful/cli</code> 0.3.0:
      </P>
      <Code>{`$ graspful validate chapter-order.yaml
FAIL  course validation (2 errors):
  - Cycle: rule-4 -> rule-5 -> rule-4
  - Cycle: rule-3 -> rule-6 -> rule-3`}</Code>
      <P>
        A cycle means no learner could ever open those rules. Rule 4 waits
        for Rule 5, and Rule 5 waits for Rule 4. In a book that&apos;s a helpful
        cross-reference. In a course it&apos;s a locked door.
      </P>
      <P>
        The tempting quick fix is a straight line: Rule 2 needs Rule 1, Rule 3
        needs Rule 2, and so on. That version passes validation. It&apos;s
        still wrong, and no check will tell you:
      </P>
      <Code>{`$ graspful validate chapter-chain.yaml
PASS  course validation

$ graspful describe chapter-chain.yaml
Concepts: 7 (7 authored, 0 stubs)
KPs: 7, Problems: 7
Graph depth: 7`}</Code>
      <P>
        Graph depth 7 for seven concepts means every rule blocks the next one.
        Someone stuck on the apostrophe in &quot;Charles&apos;s&quot; can&apos;t open
        the lesson on semicolons, and the two have nothing to do with each
        other. When depth is close to the number of concepts, the agent has
        copied the page order.
      </P>

      <H2 id="prerequisites">How to find the real order</H2>
      <P>
        Ask two questions about each idea. What must a learner already be able
        to do before this makes sense? Does the book teach that, or assume it?
        For this chapter, the answers changed the shape of the course:
      </P>
      <Table head={["In the book", "In the course", "Needs first", "Why"]} rows={mapping} />
      <P>
        The added concept removes both cycles. Rules 4 and 5 pointed at each
        other because both depend on a third idea that the book left out. If
        two topics in your book each seem to need the other, look for the
        missing idea under them.
      </P>
      <Code>{`concepts:
  - id: independent-clauses
    sourceRef: "Not in the book. Added because Rules 3, 4 and 5
      use the term without teaching it"
    prerequisites: []
  - id: comma-before-conjunction
    sourceRef: "Chapter II, Rule 4"
    prerequisites: [independent-clauses]
  - id: semicolon-between-clauses
    sourceRef: "Chapter II, Rule 5"
    prerequisites: [independent-clauses, comma-before-conjunction]
    knowledgePoints:
      - id: semicolon-between-clauses-kp1
        keyPrerequisite: independent-clauses
        instruction: Two independent clauses with no conjunction
          between them need a semicolon or a period ...
        workedExample: '"The invoice is late, we can''t ship today" is
          a comma splice ...'
  - id: possessives
    sourceRef: "Chapter II, Rule 1"
    prerequisites: []`}</Code>
      <P>
        Record where each concept came from in <code>sourceRef</code>, and say
        so when it came from you. When someone questions a lesson, you can go
        straight to the page. The{" "}
        <A href="/docs/course-schema">course schema</A> lists every field.
      </P>

      <H2 id="questions">Write the examples and questions the book leaves out</H2>
      <P>
        The chapter has good examples and no exercises. We wrote new examples
        in current English and three questions per lesson at two or more
        difficulty levels. The book-order draft, with one question per rule
        and no worked examples, scored 5/10 on review, and the cycles were
        one of its five failures. The reworked file:
      </P>
      <Code>{`$ graspful describe course.yaml
Concepts: 8 (8 authored, 0 stubs)
KPs: 9, Problems: 27
Graph depth: 3

$ graspful review course.yaml
PASS
Score: 10/10
Stats: 8 concepts (8 authored, 0 stubs), 9 KPs, 27 problems`}</Code>
      <P>
        If your textbook has exercises at the end of each chapter, use them to
        see what the author expects a learner to do. Then write your own. Old
        books need a second look too: conventions change, so check each rule
        against a current source before you teach it.
      </P>
      <P>
        A 10/10 score means the file is complete and well formed. It
        can&apos;t tell you that an answer key is right. Read every question
        yourself, with the{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          quality checklist
        </A>{" "}
        next to you.
      </P>

      <H2 id="prompt">The prompt</H2>
      <P>
        Use Claude Code, or another agent that can edit files and run
        commands. Connect the Graspful MCP server (see the{" "}
        <A href="/docs/mcp">MCP setup</A>) or let the agent run the CLI. Then
        give it one chapter:
      </P>
      <Code>{`Build a Graspful course YAML file from chapter-02.pdf.

First, before any lessons, give me three lists:
1. Every idea the chapter teaches, one line each.
2. Every term the chapter uses but never explains.
3. Every place it refers to a later section.

Then propose concepts in prerequisite order. Do not follow the page
order. Add a concept for each unexplained term a learner needs. If two
concepts each need the other, find the idea they share. Stop and show me
the order before you write lessons.

After I approve it, write each lesson in your own words, never the
book's. Use new examples. Add one worked example and at least 3 questions
per knowledge point, at 2 or more difficulty levels. Set sourceRef to the
chapter and page. Run graspful validate and graspful review after each
concept and fix every failure.`}</Code>
      <P>
        Read the three lists with care. A wrong order costs a minute to fix
        there. After the lessons exist, you have to rewrite them. Once the first chapter
        works, add the next one to the same file, so its concepts can list
        earlier ones as prerequisites.
      </P>

      <H2 id="publish">Publish it, or just study with Claude</H2>
      <P>
        Validate and review run on your machine without an account. To publish
        a course you have the rights to, sign up for a free account and run:
      </P>
      <Code>{`bunx @graspful/cli review course.yaml
bunx @graspful/cli import course.yaml --org your-org --publish`}</Code>
      <P>
        Learners take a placement test that skips what they already know, open
        a lesson once its prerequisites are mastered, and get{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          spaced reviews
        </A>{" "}
        after that.
      </P>
      <P>
        If you only want to get through one book yourself, you may not need a
        course. Upload a chapter and ask Claude to quiz you on it. Build the
        course when other people need to learn the material, or when you need
        to remember it months from now. For material that starts as a
        syllabus, see{" "}
        <A href="/blog/how-to-create-an-exam-prep-course">
          how to create an exam prep course
        </A>
        . The <A href="/docs/quickstart">quickstart</A> has the full setup.
      </P>
    </>
  );
}
