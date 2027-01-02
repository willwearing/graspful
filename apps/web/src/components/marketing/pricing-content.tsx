"use client";

import { PricingSection } from "@/components/marketing/pricing";
import { TrackedMarketingLink } from "@/components/marketing/tracked-marketing-link";
import { useBrand } from "@/lib/brand/context";

// No endpoint applies a plan limit today. Update these rows when billing opens.
const costs = [
  {
    step: "Draft, validate and review a course",
    price: "$0",
    detail: "Runs on your machine with the CLI or MCP server. No account needed.",
  },
  {
    step: "Import and publish it",
    price: "$0",
    detail: "Needs a free account. The course must pass all 10 review checks to publish.",
  },
  {
    step: "Learners take it",
    price: "$0",
    detail: "Each learner creates a free account. You can't charge them through Graspful yet.",
  },
  {
    step: "Your AI agent",
    price: "Separate",
    detail: "You bring your own, such as Claude Code or Cursor, and pay its provider.",
  },
];

function CreatorCosts() {
  return (
    <section aria-labelledby="costs-today" className="px-6 pb-12">
      <div className="mx-auto max-w-3xl">
        <h2 id="costs-today" className="text-xl font-semibold text-foreground">
          What each step costs today
        </h2>
        <dl className="mt-4 divide-y divide-border rounded-xl border border-border bg-card">
          {costs.map(({ step, price, detail }) => (
            <div
              key={step}
              className="grid gap-1 px-6 py-4 sm:grid-cols-[1fr_auto] sm:gap-x-6"
            >
              <dt className="font-medium text-foreground">{step}</dt>
              <dd className="font-semibold text-foreground sm:text-right">{price}</dd>
              <dd className="text-sm text-muted-foreground sm:col-span-2">{detail}</dd>
            </div>
          ))}
        </dl>
        <TrackedMarketingLink
          href="/docs/quickstart"
          location="pricing_quickstart"
          className="mt-6 inline-block rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted"
        >
          Draft a course with no account
        </TrackedMarketingLink>
      </div>
    </section>
  );
}

export function PricingContent() {
  const brand = useBrand();

  return (
    <div className="bg-background text-foreground">
      <PricingSection headingLevel="h1" />
      {brand.id === "graspful" && <CreatorCosts />}
      <div className="mx-auto max-w-3xl px-6 pb-16 text-center">
        <p className="text-sm text-muted-foreground">
          Ready to start?{" "}
          <TrackedMarketingLink
            href="/agents"
            location="pricing_agents"
            className="font-medium text-primary hover:underline"
          >
            See how AI agents build courses
          </TrackedMarketingLink>{" "}
          or{" "}
          <TrackedMarketingLink
            href="/docs/quickstart"
            location="pricing_quickstart"
            className="font-medium text-primary hover:underline"
          >
            read the quickstart guide
          </TrackedMarketingLink>
          .
        </p>
      </div>
    </div>
  );
}
