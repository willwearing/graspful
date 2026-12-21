import { A, Code, H2, P } from "../prose";

const gaps: string[][] = [
  [
    "Bullets of three to six words",
    "Full sentences a learner can read alone",
    "The teaching is in the speaker notes and in your head. Write it out.",
  ],
  [
    "One slide, one topic",
    "One concept per idea, one knowledge point per fact",
    "A slide of 7 bullets is 7 facts. Review warns at 6 or more list items in one lesson.",
  ],
  [
    "Title, agenda and \"Questions?\" slides",
    "Nothing",
    "Leave them out. They hold no teaching.",
  ],
  [
    "A story slide (\"the fake invoice\")",
    "A worked example inside the concept it proves",
    "A story is evidence for an idea, not an idea of its own.",
  ],
  [
    "Slides in the order you present them",
    "Concepts in prerequisite order",
    "A lesson opens only after the concepts it needs are mastered.",
  ],
  [
    "A quiz at the end, if any",
    "3+ questions per lesson at 2+ difficulty levels",
    "Review fails on fewer than 3 practice questions or a single level.",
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

export function TurnAPowerpointIntoAnOnlineCourse() {
  return (
    <>
      <P>
        Pull the slide text and the speaker notes out of the deck, have an AI
        agent rewrite them as lessons in prerequisite order, and add a worked
        example and three or more questions to each lesson. Graspful is an
        adaptive learning platform where AI agents build courses through a
        CLI and an MCP server, and it runs those courses for each learner
        with mastery tracking and spaced reviews.
      </P>
      <P>
        Converting slide for slide, with a quiz at the end, keeps every gap
        the deck had. This post shows where those gaps are, a script
        that gets your notes out of the file, and real output from our checks
        on a deck converted both ways.
      </P>

      <H2 id="why-slides-are-not-a-course">Why a slide deck is not a course yet</H2>
      <P>
        A deck is made for a talk. The slides hold short cues, and the
        presenter says the rest. When you send the deck to someone who missed
        the talk, they get the cues without the teaching. These are the gaps
        to close:
      </P>
      <Table head={["In the deck", "In the course", "Why"]} rows={gaps} />

      <H2 id="extract">Step 1: Get the slide text and speaker notes out</H2>
      <P>
        Your speaker notes are the best source in the file, because they hold
        what you actually say. A <code>.pptx</code> file is a zip of XML
        files, so a short Python script with no extra packages can read both,
        in presentation order:
      </P>
      <Code>{`# deck_to_text.py: print each slide's text and speaker notes
import re, sys, zipfile, posixpath

def text(xml):
    paras = re.findall(r"<a:p>.*?</a:p>|<a:p .*?</a:p>", xml, re.S)
    lines = ["".join(re.findall(r"<a:t>([^<]*)</a:t>", p)) for p in paras]
    return "\\n".join(l for l in lines if l.strip())

def rels(z, path):
    d, f = posixpath.split(path)
    rp = posixpath.join(d, "_rels", f + ".rels")
    if rp not in z.namelist():
        return {}
    out = {}
    for tag in re.findall(r"<Relationship [^>]*>", z.read(rp).decode()):
        rid = re.search(r'Id="([^"]+)"', tag).group(1)
        target = re.search(r'Target="([^"]+)"', tag).group(1)
        out[rid] = (target.lstrip("/") if target.startswith("/")
                    else posixpath.normpath(posixpath.join(d, target)))
    return out

z = zipfile.ZipFile(sys.argv[1])
pres = z.read("ppt/presentation.xml").decode()
prels = rels(z, "ppt/presentation.xml")
for n, rid in enumerate(re.findall(r'<p:sldId [^>]*r:id="([^"]+)"', pres), 1):
    slide = prels[rid]
    notes = [t for t in rels(z, slide).values() if "notesSlide" in t]
    print(f"## Slide {n}")
    print(text(z.read(slide).decode()))
    if notes:
        body = text(z.read(notes[0]).decode())
        body = "\\n".join(l for l in body.splitlines() if not l.strip().isdigit())
        if body:
            print("Notes:\\n" + body)
    print()`}</Code>
      <Code>{`python3 deck_to_text.py security-awareness-2026.pptx > deck.md`}</Code>
      <P>
        We tested it on two real decks. It reads text boxes, tables and
        notes. It does not read text inside
        images or charts, so describe any diagram that carries teaching in a
        line of your own. For Keynote or Google Slides, export to{" "}
        <code>.pptx</code> first.
      </P>
      <P>
        If your notes are empty, record yourself giving the talk once and use
        the transcript as the notes. The{" "}
        <A href="/blog/turn-youtube-videos-into-a-course">
          video-to-course post
        </A>{" "}
        covers working from a transcript.
      </P>

      <H2 id="first-draft">Step 2: The slide-by-slide draft, and what the checks say</H2>
      <P>
        Take a security awareness deck: a title slide, an agenda, &quot;What
        phishing is&quot;, &quot;Red flags&quot; with seven bullets, &quot;Real
        example: the fake invoice&quot;, &quot;Report it&quot;, and
        &quot;Questions?&quot;. An agent told to &quot;turn this deck into a
        course&quot; tends to make one concept per content slide, with the
        bullets as the lesson:
      </P>
      <Code>{`concepts:
  - id: what-is-phishing          # slide 3
  - id: red-flags                 # slide 4
    knowledgePoints:
      - id: red-flags-kp1
        instruction: |
          - Sender address does not match the name
          - Urgent or threatening tone
          - Attachment you did not expect
          - Link text does not match the real URL
          - Asks you to sign in or share a password
          - Asks to change bank details
          - Generic greeting
  - id: fake-invoice-story        # slide 5
  - id: report-it                 # slide 6`}</Code>
      <P>
        The file is valid. Then we ran Graspful&apos;s review on it (
        <code>@graspful/cli</code> 0.3.0, real output, long lines trimmed):
      </P>
      <Code>{`$ graspful describe draft.yaml
Concepts: 4 (4 authored, 0 stubs)
KPs: 4, Problems: 4
Graph depth: 1

$ graspful review draft.yaml
FAIL
Score: 7/10
Failures:
  [FAIL] difficulty_staircase: "what-is-phishing" has problems at
  only 1 difficulty level(s) - need 2+; ...
  [FAIL] problem_variant_depth: "red-flags/red-flags-kp1" has
  1 problem(s) - need 3+; ...
  [FAIL] worked_example_coverage: 0/4 authored concepts have worked
  examples (0%) - need 50%+
Warnings:
  [WARN] kp_atomicity: "red-flags/red-flags-kp1" instruction has a
  parallel list of 7 items - likely teaches multiple facts at once.`}</Code>
      <P>
        The three failures are fixable by adding questions and examples. The
        warning is the slide problem: seven bullets is seven facts in one
        lesson, and a learner can&apos;t master seven facts with one question.
      </P>
      <P>
        Two problems pass the checks, and you have to catch them yourself.
        First, the fake invoice story became its own concept, so learners
        would &quot;master&quot; a story. Second, bullets this short are too
        thin for the check that compares questions with the lesson&apos;s
        words. It skips any lesson with fewer than 8 distinct word stems to
        compare, counting the lesson, its example and its prerequisites.
        Thin slides can hide a question the lesson never taught. Graph depth
        1 shows a third issue: nothing depends on anything, because slides
        have no prerequisites.
      </P>

      <H2 id="fixed">Step 3: The same deck, as a course</H2>
      <P>
        We dropped the title, agenda and questions slides. We wrote the
        speaker notes out as full sentences. We split the red flags into the
        two checks a person actually does (sender and link, then pressure and
        payment requests), turned the fake invoice story into the worked
        example for the payment concept, put reporting last because it needs
        both checks, and wrote three questions per lesson at two levels:
      </P>
      <Code>{`  - id: spot-pressure-requests
    sourceRef: "deck slides 4-5 and notes (fake invoice story)"
    prerequisites: [what-is-phishing]
    knowledgePoints:
      - id: pressure-requests-kp1
        instruction: Phishing adds pressure so you act before you
          check ... Confirm any payment or bank change by phone, using
          a number you already have, never one from the email.
        workedExample: A supplier email says their bank changed and the
          overdue invoice must be paid today to the new account ...
  - id: report-suspicious-email
    prerequisites: [check-sender-and-link, spot-pressure-requests]

$ graspful describe course.yaml
Concepts: 4 (4 authored, 0 stubs)
KPs: 5, Problems: 15
Graph depth: 3

$ graspful review course.yaml
PASS
Score: 10/10`}</Code>
      <P>
        The concept count stayed at four, but the concepts changed. The story
        is gone as a concept and the red flags became two concepts with
        three lessons between them. That is the usual shape of a converted
        deck: fewer slides survive than you expect, and the ones that do get
        longer.
      </P>
      <P>
        We also cut a statistic from the original slide (&quot;9 in 10 attacks
        start with email&quot;) because the deck gave no source for it.
        Slides collect numbers like that. If you can&apos;t find the source,
        leave it out.
      </P>
      <P>
        A 10/10 score means the course is complete and well formed. It does
        not prove the facts are right. Check every lesson and answer key
        yourself; the{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          quality checklist
        </A>{" "}
        covers what only a person can check.
      </P>

      <H2 id="images">What happens to your slide images</H2>
      <P>
        Graspful lessons can show images through image content blocks, which
        take a public URL, required alt text and an optional caption. Graspful does
        not upload or host images from your deck. If a diagram matters, export
        it, host it where your course can reach it, and add it as an image
        block. The <A href="/docs/course-schema">course schema</A> lists the
        fields for image, video, link and callout blocks. Keep the lesson text
        complete without the image, so the lesson still works if the picture
        does not load.
      </P>

      <H2 id="prompt">Step 4: Give the agent the deck text</H2>
      <P>
        Use an agent that can edit files and run commands, such as Claude
        Code, Cursor or Codex. Connect the Graspful MCP server (the{" "}
        <A href="/docs/mcp">MCP setup</A> covers each editor) or run the CLI
        with <code>bunx @graspful/cli</code>. Then give it{" "}
        <code>deck.md</code> and a prompt like this:
      </P>
      <Code>{`Build a Graspful course YAML file from deck.md (slide text and speaker
notes). Do not make one concept per slide. Skip title, agenda and
question slides. List every idea in the deck first, then group them into
concepts in prerequisite order, with one knowledge point per fact. Use
the speaker notes as the main source and write every lesson in full
sentences a reader can follow without the talk. Turn stories and
examples into worked examples inside the concept they prove. Set
sourceRef to the slide numbers each concept came from. Write at least 3
questions per knowledge point at 2 or more difficulty levels, using the
lesson's words. Drop any number the deck does not source. Run graspful
validate and graspful review after each concept and fix every failure.`}</Code>
      <P>
        &quot;Do not make one concept per slide&quot; is the line that
        matters most. Without it, the agent copies the deck&apos;s structure.
      </P>

      <H2 id="publish">Step 5: Publish</H2>
      <P>
        Validate and review run on your machine without an account. When the
        review passes, sign up for a free account and publish:
      </P>
      <Code>{`bunx @graspful/cli review course.yaml
bunx @graspful/cli import course.yaml --org your-org --publish`}</Code>
      <P>
        The server runs the same <A href="/docs/review-gate">review</A> when
        you publish, so a course that fails does not go live. Learners then
        get a placement test that skips what they already know, lessons in
        order, and{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          spaced reviews
        </A>{" "}
        that bring each concept back before they forget it.
      </P>
      <P>
        Graspful is the wrong tool if you need a SCORM file for your LMS or a
        narrated video of your slides; it hosts the course itself and has
        neither. For training built from written procedures instead of a
        deck, see{" "}
        <A href="/blog/turn-sops-into-onboarding-training">
          turning SOPs into onboarding training
        </A>
        . The <A href="/docs/quickstart">quickstart</A> has the full setup.
      </P>
    </>
  );
}
