import { A, Code, H2, P } from "../prose";

const fixes: string[][] = [
  [
    "Ideas come in the order the speaker thought of them",
    "Put concepts in prerequisite order",
    "A lesson opens only after the concepts it needs are mastered.",
  ],
  [
    "One idea is spread over several minutes, or repeated",
    "One concept per idea, with a timestamp range",
    "sourceRef holds the range, so you can check each lesson against the video.",
  ],
  [
    "The speaker shows one example, once",
    "A written worked example per lesson",
    "Review fails when under half the concepts have one.",
  ],
  [
    "Nothing asks the viewer to answer anything",
    "3+ questions per lesson, at 2+ difficulty levels",
    "Review fails on fewer than 3 practice questions or a single level.",
  ],
  [
    "The viewer forgets most of it in a week",
    "Spaced reviews per learner",
    "Graspful schedules reviews of each concept for each learner.",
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

export function TurnYoutubeVideosIntoACourse() {
  return (
    <>
      <P>
        Get the transcript, then have an AI agent turn it into lessons in
        prerequisite order, with a worked example and several questions per
        idea, and a link back to the minute of the video each lesson came
        from. Graspful is an adaptive learning platform where AI agents build
        courses through a CLI and an MCP server, and it runs those courses for
        each learner with mastery tracking and spaced reviews.
      </P>
      <P>
        This post shows the steps, the two mistakes a transcript leads an
        agent into, and real output from our checks on a course built both
        ways.
      </P>

      <H2 id="before-you-start">Before you start</H2>
      <P>
        Use videos you made, or videos you have the right to reuse. A course
        built on someone else&apos;s lecture is their work. Linking to the
        video is fine; copying its teaching into your course is a question for
        the owner.
      </P>
      <P>
        Graspful does not download videos, fetch transcripts or host video.
        You bring the transcript, and the course links to the video where it
        already lives.
      </P>

      <H2 id="get-the-transcript">Step 1: Get the transcript with timestamps</H2>
      <P>
        Keep the timestamps. You will use them to check each lesson against
        the video and to link learners to the right minute. On YouTube, open
        the video, expand the description and choose Show transcript. For your
        own channel, YouTube Studio lets you download the caption file. For a
        public video you have the right to use, the open source{" "}
        <A href="https://github.com/yt-dlp/yt-dlp">yt-dlp</A> tool saves the
        captions without the video:
      </P>
      <Code>{`yt-dlp --write-auto-subs --sub-langs en --skip-download \\
  -o lecture "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
# writes lecture.en.vtt`}</Code>
      <P>
        Automatic captions get names, numbers and technical terms wrong. Read
        the transcript once and fix those before the agent sees it. For a
        recorded class or talk that is not on YouTube, any transcription tool
        that keeps timestamps works.
      </P>

      <H2 id="what-a-transcript-lacks">What a transcript gives you, and what a course needs</H2>
      <P>
        A transcript is a record of what someone said, in the order they said
        it. A course is a plan for what a learner must do, in the order they
        can do it. These are the gaps:
      </P>
      <Table
        head={["In the transcript", "In the course", "How Graspful checks it"]}
        rows={fixes}
      />

      <H2 id="first-draft">Step 2: A first draft, and what the checks say</H2>
      <P>
        Take a lecture on browser caching where the speaker opens with a story
        about a 304 response, explains max-age at minute 4, and ETags at
        minute 7. An agent that follows the transcript makes three concepts in
        that order, one question each, with no prerequisites. We wrote that
        draft as a course file:
      </P>
      <Code>{`concepts:
  - id: not-modified-304          # said first, at 1:10
    sourceRef: "lecture 00:01:10-00:02:30"
  - id: cache-control-max-age     # 4:05
  - id: etag-revalidation         # 7:15`}</Code>
      <P>
        The file is valid. Then we ran Graspful&apos;s review on it (
        <code>@graspful/cli</code> 0.3.0, real output, long lines trimmed):
      </P>
      <Code>{`$ graspful describe draft.yaml
Concepts: 3 (3 authored, 0 stubs)
KPs: 3, Problems: 3
Graph depth: 1

$ graspful review draft.yaml
FAIL
Score: 6/10
Failures:
  [FAIL] difficulty_staircase: "not-modified-304" has problems at
  only 1 difficulty level(s) - need 2+; ...
  [FAIL] problem_teaching_alignment: "etag-revalidation/
  etag-revalidation-kp1" has 1 problem(s) that share no vocabulary
  with the KP's instruction, worked example, earlier KPs, or
  prerequisite concepts
  [FAIL] problem_variant_depth: "not-modified-304/not-modified-304-kp1"
  has 1 problem(s) - need 3+; ...
  [FAIL] worked_example_coverage: 0/3 authored concepts have worked
  examples (0%) - need 50%+`}</Code>
      <P>
        Two failures come from the transcript itself. The first is order. A
        304 only makes sense once you know what a stale copy and an ETag are,
        but the speaker told that story first, so the draft teaches it first.
        Graph depth 1 shows it: nothing depends on anything.
      </P>
      <P>
        The second is alignment. The question asked which <em>request
        header</em> carries the ETag, and the lesson never used those words.
        That slip is common with transcripts: the speaker mentions a detail in
        passing and the lesson leaves it out. Review catches a question that tests something the
        lesson doesn&apos;t teach.
      </P>

      <H2 id="fixed">Step 3: The same lecture, as a course</H2>
      <P>
        We put the concepts in prerequisite order, gave each one a worked
        example, wrote three questions per lesson at two or more levels, and
        added a video block that links to the minute the lesson came from:
      </P>
      <Code>{`  - id: etag-revalidation
    sourceRef: "lecture 00:07:15-00:09:50"
    prerequisites: [cache-control-max-age]
    knowledgePoints:
      - id: etag-revalidation-kp1
        keyPrerequisite: cache-control-max-age
        instruction: An ETag is a version label the server sends in a
          response header. When the stored copy is stale, the browser
          ... sends a request with the If-None-Match request header ...
        instructionContent:
          - type: video
            url: https://www.youtube.com/watch?v=YOUR_VIDEO_ID&t=435s
            title: "Lecture, 7:15: ETags"
        workedExample: The logo came with ETag "v7" and max-age=3600 ...
  - id: not-modified-304
    sourceRef: "lecture 00:01:10-00:02:30, 00:09:50-00:11:20"
    prerequisites: [etag-revalidation]

$ graspful describe course.yaml
KPs: 3, Problems: 9
Graph depth: 3

$ graspful review course.yaml
PASS
Score: 10/10`}</Code>
      <P>
        The 304 concept now lists two timestamp ranges, because the speaker
        covered it twice. That is normal for talks. One concept per idea,
        with every range it came from, keeps the course from teaching the same
        thing twice.
      </P>
      <P>
        In the lesson, a video block shows as a card with the title and a
        link that opens the video in a new tab. The <code>&amp;t=435s</code>{" "}
        part of the link starts it at 7:15. Keep the lesson text complete on
        its own, so a learner who never opens the video can still learn from
        it. The <A href="/docs/course-schema">course schema</A> lists the
        fields for video, image, link and callout blocks.
      </P>
      <P>
        A 10/10 score means the course is complete and well formed. It does
        not prove the facts are right, and a transcript is a weaker source
        than a written document. Check every lesson and answer key against
        the video. The{" "}
        <A href="/blog/ai-generated-course-quality-checklist">
          quality checklist
        </A>{" "}
        covers what only a person can check.
      </P>

      <H2 id="prompt">Step 4: Give the agent the transcript</H2>
      <P>
        Use an agent that can edit files and run commands, such as Claude
        Code, Cursor or Codex. Connect the Graspful MCP server (the{" "}
        <A href="/docs/mcp">MCP setup</A> covers each editor) or run the CLI
        with <code>bunx @graspful/cli</code>. Then give it the transcript and
        a prompt like this:
      </P>
      <Code>{`Build a Graspful course YAML file from lecture.en.vtt. The speaker
does not teach in prerequisite order: list every idea first, then order
the concepts so each one lists as prerequisites only the concepts it
needs. Merge ideas the speaker repeats into one concept. Set sourceRef
on each concept to every timestamp range it came from. For each
knowledge point, write the teaching text in full sentences (never
"as I said in the video"), one worked example, and at least 3
questions at 2 or more difficulty levels that use the lesson's words.
Add a video content block that links to the start of its range with
&t=<seconds>s. Run graspful validate and graspful review after each
concept and fix every failure.`}</Code>
      <P>
        The &quot;list every idea first&quot; line matters most. It stops the
        agent from writing lessons in spoken order.
      </P>

      <H2 id="publish">Step 5: Publish</H2>
      <P>
        Validate and review run on your machine without an account. When the
        review passes, sign up for a free account and publish:
      </P>
      <Code>{`bunx @graspful/cli review course.yaml
bunx @graspful/cli import course.yaml --org your-org --publish`}</Code>
      <P>
        The server runs the same{" "}
        <A href="/docs/review-gate">review</A> when you publish, so a course
        that fails does not go live. Learners then get a placement test that
        skips what they already know, lessons in order, and{" "}
        <A href="/blog/add-spaced-repetition-to-an-online-course">
          spaced reviews
        </A>{" "}
        that bring each concept back before they forget it.
      </P>
      <P>
        Building from written docs instead of video? The{" "}
        <A href="/blog/turn-docs-into-a-course-with-claude-code">
          docs-to-course walkthrough
        </A>{" "}
        shows a longer build, and the{" "}
        <A href="/blog/turn-a-powerpoint-into-an-online-course">
          PowerPoint-to-course post
        </A>{" "}
        covers slide decks and speaker notes. For a playlist, treat each video as a source for
        one section and let the agent connect concepts across videos. The{" "}
        <A href="/docs/quickstart">quickstart</A> has the full setup.
      </P>
    </>
  );
}
