import { Callout } from "@/components/docs/callout";
import { DocSection } from "@/components/docs/doc-section";
import { DocPage } from "@/components/docs/doc-page";
import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/code-block";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Spaced Repetition in Adaptive Courses: How Graspful Schedules Reviews",
  },
  description:
    "Graspful schedules spaced repetition reviews with the FIRe algorithm: memory decays as 0.5^(days/interval), early reviews count for less, and practicing an advanced concept credits the basics it uses.",
  keywords: [
    "spaced repetition",
    "FIRe algorithm",
    "fractional implicit repetition",
    "spacing effect",
    "memory decay",
    "forgetting curve",
    "encompassing edges",
    "graspful review",
  ],
  alternates: {
    canonical: "https://graspful.ai/docs/concepts/spaced-repetition",
  },
};

export default function SpacedRepetitionPage() {
  return (
    <DocPage
      title="Spaced Repetition"
      description="Graspful uses the FIRe (Fractional Implicit Repetition) algorithm to schedule reviews. FIRe is built for knowledge graphs: it gives credit for implicit practice through encompassing edges, so students spend less time drilling basics they already exercise through advanced work."
    >

      {/* The spacing effect */}
      <DocSection title="The spacing effect" headingId="spacing-effect">
        <p className="mt-2 text-muted-foreground">
          The spacing effect is one of the most robust findings in cognitive
          science: distributing practice over time produces stronger, longer-lasting
          memory than massing practice into one session. Reviewing something once
          a day for five days beats reviewing it five times in one day.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          The optimal spacing increases as memory strengthens. First review
          after 1 day. Then 3 days. Then 7, 14, 30. Successful reviews
          extend the interval. This is the core principle behind systems like
          Anki, SuperMemo, and Graspful&apos;s review scheduling.
        </p>
      </DocSection>

      {/* Exponential forgetting */}
      <DocSection title="Exponential forgetting" headingId="forgetting">
        <p className="mt-2 text-muted-foreground">
          Graspful stores a memory value from 0 to 1 for each concept a student
          has practiced. Memory decays over time with a half-life equal to the
          concept&apos;s current review interval:
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm font-mono">
            memory = memory * 0.5 ^ (days_since_practice / interval)
          </code>
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          After one full interval without practice, memory is half of what it
          was. After two intervals it is a quarter. Right after practice, no
          decay applies.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Graspful runs this calculation before it picks the next task. A
          mastered concept is due for a standard review when its memory is
          below 0.5, and for an urgent review when its memory is below 0.3.
          Decay alone does not change the mastery state. A concept moves from{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm font-mono">
            mastered
          </code>{" "}
          to{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm font-mono">
            needs_review
          </code>{" "}
          when the student scores under 60% on a review, or answers a problem
          on that concept incorrectly.
        </p>
      </DocSection>

      {/* FIRe Algorithm */}
      <DocSection title="The FIRe algorithm" headingId="fire">
        <p className="mt-2 text-muted-foreground">
          FIRe (Fractional Implicit Repetition) is Graspful&apos;s spaced
          repetition algorithm. It extends standard spaced repetition in two
          ways: early-repetition discounting and implicit repetition through
          the knowledge graph.
        </p>

        <h3 className="text-lg font-semibold text-foreground mt-6" id="interval-schedule">
          Interval schedule
        </h3>
        <p className="mt-2 text-muted-foreground">
          FIRe keeps a repetition number for each concept. The number can be
          fractional. Its whole part selects a rung on a fixed interval ladder,
          so 3.4 means rung 3 and a 14-day interval. A passed review raises the
          number. A failed review lowers it, and it never goes below 0.
        </p>
        <CodeBlock language="yaml" title="interval-schedule.yaml">
          {`# FIRe interval ladder (in days)
interval_schedule:
  - 1      # rung 0: review tomorrow
  - 3      # rung 1: review in 3 days
  - 7      # rung 2: review in 1 week
  - 14     # rung 3: review in 2 weeks
  - 30     # rung 4: review in 1 month
  - 60     # rung 5: review in 2 months
  - 120    # rung 6: review in 4 months
  - 240    # rung 7: review in 8 months (max)

# Example concept state (illustrative):
concept_state:
  concept_id: ohms-law
  rep_num: 3.4               # whole part 3 = rung 3
  interval: 14               # days
  last_practiced_at: "2026-03-10"
  memory: 0.52               # a standard review is due below 0.5`}
        </CodeBlock>

        <h3 className="text-lg font-semibold text-foreground mt-6" id="early-repetition">
          Early-repetition discounting
        </h3>
        <p className="mt-2 text-muted-foreground">
          A review is worth more when the student has started to forget. FIRe
          scales the credit from every review by how much memory has faded:
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm font-mono">
            credit = review_score * (1 - memory)
          </code>
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          The review score is the share of review problems answered correctly.
          A review passes at 60% or higher. The credit is added to memory, and
          the credit times the student&apos;s speed on that concept is added to
          the repetition number. The scale is continuous:
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>
            - <strong>Memory 0.95:</strong> a perfect review earns 0.05. The
            student still remembers, so the review adds little.
          </li>
          <li>
            - <strong>Memory 0.7:</strong> a perfect review earns 0.3.
          </li>
          <li>
            - <strong>Memory 0.5:</strong> a perfect review earns 0.5. This is
            the point where a standard review becomes due.
          </li>
          <li>
            - <strong>Memory 0.3:</strong> a perfect review earns 0.7. Below
            this point the review is urgent.
          </li>
        </ul>

        <h3 className="text-lg font-semibold text-foreground mt-6" id="decay-penalty">
          Decay penalty on failure
        </h3>
        <p className="mt-2 text-muted-foreground">
          When a student fails a review (under 60% correct), FIRe applies a
          penalty that grows with how much they have forgotten. Memory drops by
          0.5 * (1 - memory). The repetition number drops by
          0.5 * speed * (1 - memory)^2.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          At speed 1.0, a failure at memory 0.6 lowers the repetition number by
          0.08. A failure at memory 0.3 lowers it by about 0.25. The largest
          possible drop is 0.5, at memory 0. One bad day costs part of a rung,
          and repeated failures on a forgotten concept shorten the interval.
        </p>
      </DocSection>

      {/* Implicit repetition */}
      <DocSection title="Implicit repetition via encompassing edges" headingId="implicit-repetition">
        <p className="mt-2 text-muted-foreground">
          In a traditional spaced repetition system, every concept is reviewed
          on its own. In Graspful, practicing an advanced concept also counts
          as partial review of its foundations, through{" "}
          <Link
            href="/docs/concepts/knowledge-graph#encompassing-edges"
            className="text-primary hover:underline"
          >
            encompassing edges
          </Link>
          .
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          When a student correctly answers a Circuit Analysis problem, FIRe
          follows the encompassing edges and credits each concept it reaches,
          in proportion to the edge weight. A concept receives implicit credit
          only when the student&apos;s speed on it is 1.0 or higher. A wrong
          answer sends a smaller negative update along the same edges.
        </p>

        <h3 className="text-lg font-semibold text-foreground mt-6" id="weight-product">
          Weight product calculation
        </h3>
        <p className="mt-2 text-muted-foreground">
          Implicit credit is the product of the encompassing weights along the
          path, times the credit from the practiced problem. FIRe walks the
          graph breadth-first and credits each concept once, on the first path
          that reaches it:
        </p>
        <CodeBlock language="yaml" title="implicit-repetition-example.yaml">
          {`# Knowledge graph edges:
#
#   Circuit Analysis
#     ├── encompassing: Ohm's Law (weight: 0.8)
#     └── encompassing: Voltage   (weight: 0.6)
#
#   Ohm's Law
#     └── encompassing: Voltage   (weight: 0.6)

# When the student practices Circuit Analysis:

implicit_credit:
  # Direct encompassing edges are visited first:
  - target: ohms-law
    weight: 0.8              # direct edge from circuit-analysis
  - target: voltage
    weight: 0.6              # direct edge from circuit-analysis

  # The two-hop path (circuit-analysis -> ohms-law -> voltage)
  # would be worth 0.8 x 0.6 = 0.48. Voltage was already credited
  # through its direct edge, so the two-hop path is skipped.

  # Final weights applied:
  final:
    - concept: ohms-law
      weight: 0.8            # 0.8 x the credit from the practiced problem
    - concept: voltage
      weight: 0.6            # 0.6 x the credit from the practiced problem`}
        </CodeBlock>
        <p className="mt-3 text-sm text-muted-foreground">
          The size of the credit follows the memory of the concept the student
          practiced. A correct answer on Circuit Analysis at memory 0.4 is
          worth 1 - 0.4 = 0.6. Ohm&apos;s Law then gains 0.8 x 0.6 = 0.48 on
          its memory (capped at 1) and on its repetition number.
        </p>
      </DocSection>

      {/* Memory decay service */}
      <DocSection title="Memory decay service" headingId="decay-service">
        <p className="mt-2 text-muted-foreground">
          The memory decay service runs before Graspful picks the next task or
          builds a study session. It recalculates memory for every concept the
          student has practiced in the academy.
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>
            - <strong>Decay calculation:</strong> For each practiced concept,
            multiply memory by{" "}
            <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm font-mono">
              0.5 ^ (days / interval)
            </code>{" "}
            using the concept&apos;s current interval
          </li>
          <li>
            - <strong>Implicit credit:</strong> Credit from advanced practice
            is added to memory and to the repetition number when the practice
            happens, so the next decay starts from the higher value
          </li>
          <li>
            - <strong>Review thresholds:</strong> The task selector reads the
            decayed memory. Below 0.3 is an urgent review. From 0.3 to 0.5 is
            a standard review
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Urgent reviews come before new lessons in the task queue. Standard
          reviews are scheduled after the lessons that are ready at the
          frontier, so a student keeps learning new material while memory is
          only moderately faded.
        </p>
      </DocSection>

      {/* Practical impact */}
      <DocSection title="Practical impact" headingId="practical-impact">
        <p className="mt-2 text-muted-foreground">
          The combination of implicit repetition and the interval ladder means
          students spend significantly less time on explicit review than in
          traditional spaced repetition systems.
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>
            - <strong>Foundational concepts rarely need explicit review</strong>:{" "}
            they get constantly exercised through advanced practice via
            encompassing edges
          </li>
          <li>
            - <strong>Leaf concepts (no dependents) need the most review</strong>:{" "}
            nothing exercises them implicitly, so they follow the standard
            interval schedule
          </li>
          <li>
            - <strong>Mid-graph concepts get partial credit:</strong> some
            implicit review from above, but may still need occasional explicit
            review depending on edge weights
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          For course authors, this means encompassing edges directly affect the
          student experience. Well-connected graphs with accurate weights
          produce less review burden. Disconnected graphs with no encompassing
          edges behave like traditional flashcard systems: every concept needs
          independent review.
        </p>
      </DocSection>

      {/* Configuring spaced repetition */}
      <DocSection title="Configuration" headingId="configuration">
        <p className="mt-2 text-muted-foreground">
          FIRe parameters are set at the platform level. The main lever for
          course authors is the quality of encompassing edges: accurate
          weights produce better implicit repetition.
        </p>
        <CodeBlock language="yaml" title="encompassing-weights-guide.yaml">
          {`# Encompassing weight guide for course authors:
#
# Ask: "When a student solves a problem for concept B,
#        how much does that exercise concept A?"
#
# Examples:
concepts:
  - id: multi-step-equations
    name: Multi-step Equations
    difficulty: 5
    estimatedMinutes: 25
    prerequisites: [linear-equations, distributive-property]
    encompassing:
      # Solving multi-step equations heavily exercises
      # basic linear equation skills
      - concept: linear-equations
        weight: 0.8

      # It also exercises the distributive property,
      # but only when the problem includes parentheses
      - concept: distributive-property
        weight: 0.5

      # It exercises basic arithmetic, but only slightly:
      # the cognitive load is on the algebraic structure
      - concept: arithmetic-operations
        weight: 0.3`}
        </CodeBlock>
      </DocSection>

      {/* Next steps */}
      <Callout as="section" className="mt-16 p-8" title="Next steps">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            href="/docs/concepts/knowledge-graph"
            className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <span>Knowledge Graph and encompassing edges</span>
          </Link>
          <Link
            href="/docs/concepts/mastery-learning"
            className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <span>Mastery Learning and BKT</span>
          </Link>
          <Link
            href="/docs/concepts/adaptive-diagnostics"
            className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <span>Adaptive Diagnostics and MEPE</span>
          </Link>
          <Link
            href="/blog/add-spaced-repetition-to-an-online-course"
            className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5 text-primary" />
            <span>Guide: add spaced repetition to your course</span>
          </Link>
        </div>
      </Callout>
    </DocPage>
  );
}
