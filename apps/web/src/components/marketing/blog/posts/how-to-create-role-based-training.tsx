import { A, Code, H2, P } from "../prose";

const paths: string[][] = [
  ["Everyone takes everything", "37", "9.5 h", "100%"],
  ["Support", "15", "3.9 h", "41%"],
  ["Data analyst", "18", "4.6 h", "49%"],
  ["Integrations", "9", "2.3 h", "24%"],
];

const setups: string[][] = [
  ["One course for everyone", "Small teams, or roles that need nearly the same things", "People sit through parts they'll never use"],
  ["A separate course written for each role", "Roles that share almost nothing", "The same lesson lives in several places and drifts apart"],
  ["One master course, one path per role", "Roles that share some basics", "You have to write down what each topic depends on"],
];

const goals: string[][] = [
  ["Support", "Understand the product", "Spot a broken identity setup in a customer's account"],
  ["Data analyst", "Know the data model", "Write a query that counts active companies"],
  ["Integrations", "Be familiar with exports", "Send events to a customer's warehouse"],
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

export function HowToCreateRoleBasedTraining() {
  return (
    <>
      <P>
        To create role-based training, write down two or three things each role
        must be able to do, then work backwards through what each one depends
        on. Everything you reach is that role&apos;s training. Everything you
        don&apos;t reach can go. Then let each person skip the parts they
        already know.
      </P>
      <P>
        Graspful is an adaptive learning platform where AI agents build
        courses through a CLI and an MCP server. We tried this on a real
        onboarding course from our repo. It has 37 topics and takes about 9.5
        hours. Three sample roles needed 2.3 to 4.6 hours of it. The script is
        below, so you can run it on your own course.
      </P>

      <H2 id="setups">Three ways to train several roles</H2>
      <Table head={["Setup", "Good for", "What goes wrong"]} rows={setups} />
      <P>
        The rest of this guide covers the third one. You keep one master
        course, and each role gets a slice of it.
      </P>

      <H2 id="goals">Step 1: write goals as things people do</H2>
      <P>
        Ask each manager one question: what should this person be able to do
        on their own after 30 days? Keep the answers you could watch someone
        do. Two or three per role is enough, because the small steps come in
        through the dependencies.
      </P>
      <Table head={["Role", "Too vague", "Something you can watch"]} rows={goals} />

      <H2 id="dependencies">Step 2: list what each topic needs first</H2>
      <P>
        Split the master course into small topics, 5 to 20 minutes each. For
        each topic, list the ones a person must understand before it. In a
        Graspful course file that looks like this:
      </P>
      <Code>{`- id: identify-call
  name: The identify() Call
  estimatedMinutes: 18
  prerequisites: [anonymous-vs-identified]`}</Code>
      <P>
        This is the slow part, and an AI agent can draft it from your docs or
        SOPs. Have someone who does the job check it. If you don&apos;t have a
        course yet, start with{" "}
        <A href="/blog/turn-sops-into-onboarding-training">
          how to turn SOPs into onboarding training
        </A>
        .
      </P>

      <H2 id="script">Step 3: let a script find each path</H2>
      <P>
        Put the goals in <code>roles.yaml</code>, using topic ids from the
        course. We picked these to show the method. They&apos;re sample roles
        for this post:
      </P>
      <Code>{`Support: [identification-pitfalls, ph-sessions]
Data analyst: [hogql-basics, cohorts, group-gotchas]
Integrations: [ph-destinations-exports, ph-event-capture]`}</Code>
      <P>
        Save this as <code>role_paths.py</code>. It needs Python 3 and PyYAML
        (<code>pip install pyyaml</code>):
      </P>
      <Code>{`import sys, yaml

course = yaml.safe_load(open(sys.argv[1]))
roles = yaml.safe_load(open(sys.argv[2]))
concepts = {c["id"]: c for c in course["concepts"]}

def needed(goals):
    found, todo = set(), list(goals)
    while todo:
        cid = todo.pop()
        if cid not in found:
            found.add(cid)
            todo += concepts[cid].get("prerequisites", [])
    return found

def size(ids):
    hours = sum(concepts[i]["estimatedMinutes"] for i in ids) / 60
    return f"{len(ids)} concepts, {hours:.1f} h"

paths = {role: needed(goals) for role, goals in roles.items()}
used = set().union(*paths.values())
print("Whole course:", size(concepts))
for role, ids in paths.items():
    print(f"{role}:", size(ids))
print("In every path:", ", ".join(set.intersection(*paths.values())))
print("In no path:", size(set(concepts) - used))`}</Code>
      <P>
        This is the real output for{" "}
        <A href="https://github.com/willwearing/graspful/blob/main/content/courses/posthog-tam-onboarding.yaml">
          our onboarding course
        </A>
        , which teaches people who support PostHog customers:
      </P>
      <Code>{`$ python3 role_paths.py onboarding.yaml roles.yaml
Whole course: 37 concepts, 9.5 h
Support: 15 concepts, 3.9 h
Data analyst: 18 concepts, 4.6 h
Integrations: 9 concepts, 2.3 h
In every path: ph-events, what-is-a-pipeline
In no path: 9 concepts, 2.3 h`}</Code>
      <Table head={["Path", "Topics", "Lesson time", "Share of the course"]} rows={paths} />
      <P>
        The hours add up the minutes the author gave each topic. They&apos;re
        estimates, and they leave out reviews and exams.
      </P>

      <H2 id="read">Step 4: question what the script shows you</H2>
      <P>
        <strong>Look at the shared topics.</strong> Only 2 of our 37 topics
        are in all three paths. Teams often open with a long &quot;everyone
        needs this&quot; section. Here, the part everyone needs is two
        lessons.
      </P>
      <P>
        <strong>Look at the unused topics.</strong> Nine topics, 2.3 hours,
        help none of these goals. Each one is either a goal you forgot to
        write down or something you can cut. Ask the manager which.
      </P>
      <P>
        <strong>Look for a path that&apos;s too long.</strong> If one role
        still gets most of the course, check its goals first. Then check for
        &quot;nice to know&quot; links between topics. Every link you add
        makes somebody&apos;s training longer, so keep only the ones a person
        would get stuck without.
      </P>
      <P>
        Rules that apply to everyone, such as safety or security, should go in
        as a goal for every role. The script won&apos;t know they&apos;re
        required unless you say so.
      </P>

      <H2 id="split">Step 5: make a course for each role</H2>
      <P>
        Give your agent the master file, the roles and the script:
      </P>
      <Code>{`For each role in roles.yaml, write a course file with only the
concepts role_paths.py finds for it. Use a new course id and name,
such as support-onboarding. Copy each concept unchanged and keep
its id. Remove empty sections, links to concepts that aren't in the
file, and any section exam that uses one. List the exams you removed.
Run graspful validate and graspful review on every file.`}</Code>
      <P>
        We made our three files this way, with a short script. All three
        passed validation and scored 10/10 on review. Support came out at 15
        concepts and 106 practice problems.
      </P>
      <P>
        The checks catch a bad cut. We removed four basics from the support
        file by hand, as if someone had decided they weren&apos;t needed:
      </P>
      <Code>{`$ graspful validate support.yaml
FAIL  course validation (3 errors):
  - Concept "ph-persons" has unknown prerequisite "keys-and-identity"
  - Concept "ph-persons" has unknown prerequisite "relationships"
  - Concept "ph-distinct-id" has unknown prerequisite "keys-and-identity"`}</Code>
      <P>
        Exams need a look too. The support path lost one section exam, because
        that exam also tested a topic support doesn&apos;t take. Write a
        smaller one if you need a score for that section.
      </P>
      <P>
        Edit the master file from now on, and make the role files again after
        each change. Keeping the ids the same matters when people are partway
        through. See{" "}
        <A href="/blog/update-a-course-without-losing-learner-progress">
          how to update a course without losing progress
        </A>
        .
      </P>

      <H2 id="skip">Step 6: skip what each person already knows</H2>
      <P>
        A role tells you what someone needs. It says nothing about what they
        already know. Four topics in the support path, 54 minutes in all, are
        general data modeling. A hire who has worked with databases
        shouldn&apos;t sit through those, and a hire from retail should.
      </P>
      <P>
        A placement test sorts that out. In Graspful, each learner can take
        one before they start. It marks a topic as known once the estimate
        reaches 80%, and the course skips its lessons. You don&apos;t write a
        separate test, because it uses the practice questions in the course.{" "}
        <A href="/blog/add-a-pre-assessment-to-an-online-course">
          How to add a pre-assessment
        </A>{" "}
        has the scoring rules, which you can copy into another tool.
      </P>

      <H2 id="publish">Publish it, and what Graspful can&apos;t do yet</H2>
      <P>
        You can validate and review without an account. To publish, sign up
        for a free one and import each file:
      </P>
      <Code>{`bunx @graspful/cli import support.yaml --org your-org --publish
bunx @graspful/cli import data-analyst.yaml --org your-org --publish`}</Code>
      <P>
        Each file becomes its own academy on your site, and people open the
        one for their role. Import them one by one, as above. If you put all
        the roles in one academy, every learner gets the topics from every
        role.
      </P>
      <P>Check these limits before you choose Graspful for a big team:</P>
      <P>
        <strong>No role assignment.</strong> You tell people which academy to
        open. Graspful doesn&apos;t read job titles or connect to your HR
        system.
      </P>
      <P>
        <strong>Progress stays in one academy.</strong> Someone who moves from
        support to data takes the placement test again in the new one.
      </P>
      <P>
        <strong>No per-person report, invites or certificates.</strong> You
        see how many learners you have and their average completion. If you
        have to prove who finished what, use an LMS that tracks it.
      </P>
      <P>
        The steps above work in any tool, because the plan is just goals and
        dependencies. To try it on Graspful, follow the{" "}
        <A href="/docs/quickstart">quickstart</A> and ask your agent to build
        one role first. The <A href="/docs/course-schema">course schema</A>{" "}
        lists every field in the file.
      </P>
    </>
  );
}
