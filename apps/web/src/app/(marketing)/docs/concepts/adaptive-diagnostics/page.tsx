import { Callout } from "@/components/docs/callout";
import { DocSection } from "@/components/docs/doc-section";
import { DocPage } from "@/components/docs/doc-page";
import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/code-block";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Adaptive Diagnostics — Graspful Docs",
  description:
    "How Graspful's placement diagnostic picks each question by expected information gain, spreads each answer through the prerequisite graph, and stops at 60 questions or sooner.",
  keywords: [
    "adaptive diagnostic",
    "MEPE",
    "maximum expected posterior entropy",
    "evidence propagation",
    "placement test",
    "bayesian knowledge tracing",
    "graspful diagnostic",
  ],
  alternates: {
    canonical: "https://graspful.ai/docs/concepts/adaptive-diagnostics",
  },
};

const code = "rounded-md bg-muted px-1.5 py-0.5 text-sm font-mono";

export default function AdaptiveDiagnosticsPage() {
  return (
    <DocPage
      title="Adaptive Diagnostics"
      description="When a learner joins an academy, Graspful offers a placement diagnostic before they study. It asks about one concept at a time, picks the question that should teach it the most about the learner, and stops after 60 questions or sooner, so the learner can skip what they already know."
    >

      {/* Purpose */}
      <DocSection title="Why run a diagnostic?" headingId="purpose">
        <p className="mt-2 text-muted-foreground">
          A large academy can have hundreds of concepts. A learner who already
          knows half of them shouldn&apos;t have to prove it by working through
          every lesson. The diagnostic asks a small number of chosen questions
          and uses the prerequisite graph to infer what the learner knows about
          concepts it never asked about.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          The result is a personal starting point. After the diagnostic, the
          learner&apos;s{" "}
          <Link
            href="/docs/concepts/knowledge-graph#frontier"
            className="text-primary hover:underline"
          >
            knowledge frontier
          </Link>{" "}
          reflects what they know, not an assumption that they know nothing.
          The diagnostic covers every published course in the academy, and it
          asks about each concept at most once.
        </p>
      </DocSection>

      {/* BKT Engine */}
      <DocSection title="The BKT update" headingId="bkt-engine">
        <p className="mt-2 text-muted-foreground">
          The diagnostic tracks one number per concept: P(L), the probability
          that the learner has learned it. It uses the{" "}
          <Link
            href="/docs/concepts/mastery-learning#bkt"
            className="text-primary hover:underline"
          >
            Bayesian Knowledge Tracing
          </Link>{" "}
          update. Each concept starts at the learner&apos;s current mastery, or
          0.5 if they have none, and changes after every answer.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          The diagnostic doesn&apos;t teach. It shows no lessons or worked
          examples. It only gathers evidence.
        </p>

        <h3 className="text-lg font-semibold text-foreground mt-6" id="update-mechanics">
          Update rules
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>
            - <strong>Bayes&apos; rule with fixed slip and guess:</strong> slip
            is 0.1. Guess is 0.2 for multiple choice and 0.05 for fill in the
            blank. From P(L) = 0.5, a correct multiple-choice answer moves P(L)
            to 0.82 and a wrong one moves it to 0.11.
          </li>
          <li>
            - <strong>Slow correct answers count for less:</strong> if a correct
            answer takes more than 20 seconds, the gain is scaled down by 0.2
            for every extra 10 seconds, to no less than 30% of the full gain.
          </li>
          <li>
            - <strong>&quot;I don&apos;t know&quot; counts as wrong:</strong>{" "}
            the wrong-answer update is applied, then P(L) is multiplied by 0.8.
          </li>
          <li>
            - <strong>The answer spreads through the graph:</strong> see
            evidence propagation below.
          </li>
        </ul>
      </DocSection>

      {/* MEPE Selector */}
      <DocSection title="MEPE: Maximum Expected Posterior Entropy reduction" headingId="mepe">
        <p className="mt-2 text-muted-foreground">
          The MEPE selector picks the next concept by asking: &quot;Which
          question would reduce my total uncertainty about this learner the
          most?&quot; It&apos;s a greedy information-gain rule.
        </p>

        <h3 className="text-lg font-semibold text-foreground mt-6" id="how-mepe-works">
          How it works
        </h3>
        <p className="mt-2 text-muted-foreground">
          Uncertainty is the binary entropy of P(L), summed over every concept.
          For each concept not yet asked about, MEPE simulates a correct and a
          wrong answer, applies the BKT update and the graph propagation for
          each, and weights the two results by how likely each answer is. The
          concept with the largest expected drop in total entropy wins. Then
          the diagnostic picks one of that concept&apos;s practice problems at
          random.
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>
            - <strong>Uncertain concepts score high:</strong> entropy peaks at
            P(L) = 0.5, so a concept near 0.5 has the most to gain.
          </li>
          <li>
            - <strong>Well-connected concepts score high:</strong> an answer on
            a concept with many prerequisites or dependents also moves those
            concepts, so its expected drop is larger.
          </li>
          <li>
            - <strong>Settled concepts score low:</strong> near 0 or 1 there is
            little entropy left to remove.
          </li>
        </ul>

        <CodeBlock language="yaml" title="mepe-selection-example.yaml">
          {`# Diagnostic state (simplified)
# Entropy is binary entropy in bits (max 1.0 at P(L) = 0.5)
diagnostic_session:
  questions_answered: 5
  concepts:
    - concept: voltage
      p_learned: 0.92
      entropy: 0.40
    - concept: current
      p_learned: 0.88
      entropy: 0.53
    - concept: ohms-law          # prerequisites: voltage, current
      p_learned: 0.51
      entropy: 1.00
    - concept: circuit-analysis  # prerequisite: ohms-law
      p_learned: 0.35
      entropy: 0.93
    - concept: kirchhoffs-laws   # prerequisite: ohms-law
      p_learned: 0.40
      entropy: 0.97

# ohms-law is a strong pick:
# 1. Its own entropy is the highest (1.00)
# 2. A correct answer raises voltage and current (its prerequisites)
# 3. A wrong answer lowers circuit-analysis and kirchhoffs-laws
#    (its dependents)
# MEPE computes the expected drop for every candidate and takes
# the largest.`}
        </CodeBlock>
      </DocSection>

      {/* Evidence Propagation */}
      <DocSection title="Evidence propagation" headingId="evidence-propagation">
        <p className="mt-2 text-muted-foreground">
          One answer updates more than one concept. The diagnostic walks the
          prerequisite edges from the tested concept and adjusts every concept
          it reaches. The effect gets weaker by a factor of 0.85 per hop.
        </p>

        <h3 className="text-lg font-semibold text-foreground mt-6" id="downward-propagation">
          Correct answers raise prerequisites
        </h3>
        <p className="mt-2 text-muted-foreground">
          If a learner gets Circuit Analysis right, that is evidence they know
          what it builds on. Each prerequisite, and each prerequisite of those,
          is raised to at least the new P(L) × 0.85<sup>hops</sup>. It is never
          lowered.
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>
            - Circuit Analysis goes from 0.5 to 0.82 on a correct
            multiple-choice answer
          </li>
          <li>
            - Ohm&apos;s Law (1 hop) is raised to at least 0.82 × 0.85 = 0.70
          </li>
          <li>
            - Voltage and Current (2 hops) are raised to at least 0.82 × 0.72
            = 0.59
          </li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-6" id="upward-propagation">
          Wrong answers lower dependents
        </h3>
        <p className="mt-2 text-muted-foreground">
          If a learner gets Ohm&apos;s Law wrong, they probably don&apos;t know
          the concepts that build on it either. Each dependent is capped at the
          new P(L) + (1 − new P(L)) × (1 − 0.85<sup>hops</sup>). It is never
          raised.
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>
            - Ohm&apos;s Law goes from 0.5 to 0.11 on a wrong multiple-choice
            answer
          </li>
          <li>
            - Circuit Analysis (1 hop) is capped at 0.11 + 0.89 × 0.15 = 0.24
          </li>
          <li>
            - A concept 2 hops away is capped at 0.11 + 0.89 × 0.28 = 0.36
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Propagation follows prerequisite edges only. Encompassing edges
          don&apos;t affect the diagnostic; they drive{" "}
          <Link
            href="/docs/concepts/spaced-repetition"
            className="text-primary hover:underline"
          >
            review credit
          </Link>{" "}
          later.
        </p>
      </DocSection>

      {/* Stopping Criteria */}
      <DocSection title="Stopping criteria" headingId="stopping-criteria">
        <p className="mt-2 text-muted-foreground">
          A concept counts as uncertain while its P(L) is between 0.2 and 0.8.
          The diagnostic stops as soon as one of these is true:
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>
            - <strong>Hard cap:</strong> 60 questions have been asked.
          </li>
          <li>
            - <strong>Nothing uncertain:</strong> no concept is between 0.2 and
            0.8.
          </li>
          <li>
            - <strong>Diminishing returns:</strong> at least 20 questions have
            been asked and fewer than 5 concepts are uncertain.
          </li>
          <li>
            - <strong>Nothing left to ask:</strong> every concept has been
            asked about, or the next concept has no practice problem.
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          The question count isn&apos;t fixed. A small academy can finish in a
          handful of questions. An academy with many uncertain concepts can run
          to the 60-question cap.
        </p>
      </DocSection>

      {/* Speed Bootstrapping */}
      <DocSection title="Speed bootstrapping with IRT" headingId="speed-bootstrapping">
        <p className="mt-2 text-muted-foreground">
          When the diagnostic ends, Graspful also gives the learner a starting
          speed. It fits one ability score to the learner&apos;s right and
          wrong answers with a one-parameter Item Response Theory (IRT) model,
          clamped to −4 to 4.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Each concept&apos;s starting speed is e<sup>(ability − difficulty)</sup>,
          where difficulty is the concept&apos;s engine difficulty value (0 by
          default; it is separate from the{" "}
          <code className={code}>difficulty</code> field in course YAML). The
          speed uncertainty is set to 250 (new learners start at 350), so later practice keeps
          tuning it. Response time is not part of this fit; it only discounts
          slow correct answers in the BKT update.
        </p>

        <CodeBlock language="yaml" title="diagnostic-result.yaml">
          {`# How final P(L) maps to the learner's starting state (simplified)
diagnostic_result:
  questions_asked: 23
  concepts:
    - concept: voltage
      p_learned: 0.95
      classification: mastered               # P(L) >= 0.8
      starting_state: mastered
    - concept: ohms-law
      p_learned: 0.70
      classification: conditionally_mastered # 0.5 to 0.8
      starting_state: in_progress
    - concept: circuit-analysis
      p_learned: 0.30
      classification: partially_known        # 0.2 to 0.5
      starting_state: in_progress
    - concept: kirchhoffs-laws
      p_learned: 0.10
      classification: unknown                # below 0.2
      starting_state: unstarted`}
        </CodeBlock>
      </DocSection>

      {/* What authors control */}
      <DocSection title="What course authors control" headingId="diagnostic-config">
        <p className="mt-2 text-muted-foreground">
          Course YAML has no diagnostic settings. The thresholds on this page
          are fixed in the engine and apply to every academy. You shape the
          diagnostic through the course itself:
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>
            - <strong>Prerequisite edges:</strong> they decide how far one
            answer travels. A missing edge means the diagnostic can&apos;t infer
            across it. See the{" "}
            <Link
              href="/docs/concepts/knowledge-graph"
              className="text-primary hover:underline"
            >
              knowledge graph
            </Link>
            .
          </li>
          <li>
            - <strong>Practice problems:</strong> the diagnostic only asks
            non-archived practice problems from published courses, not review variants. A
            concept without one can&apos;t be asked about.
          </li>
          <li>
            - <strong>Problem type:</strong> a correct fill-in-the-blank answer
            raises P(L) more than a correct multiple-choice answer, because the
            guess rate is lower (0.05 vs 0.2).
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          See the{" "}
          <Link href="/docs/course-schema" className="text-primary hover:underline">
            course schema
          </Link>{" "}
          for the fields, and run{" "}
          <code className={code}>graspful review</code> before you import.
        </p>
      </DocSection>

      {/* Next steps */}
      <Callout as="section" className="mt-16 p-8" title="Next steps">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            href="/docs/concepts/mastery-learning"
            className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <span>Mastery Learning and BKT deep dive</span>
          </Link>
          <Link
            href="/docs/concepts/knowledge-graph"
            className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <span>Knowledge Graph and prerequisite edges</span>
          </Link>
          <Link
            href="/docs/concepts/spaced-repetition"
            className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <span>Spaced Repetition and the FIRe algorithm</span>
          </Link>
          <Link
            href="/blog/how-to-create-an-adaptive-learning-course"
            className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <span>Guide: create an adaptive learning course</span>
          </Link>
        </div>
      </Callout>
    </DocPage>
  );
}
