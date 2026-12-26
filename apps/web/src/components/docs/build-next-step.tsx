import { ArrowRight } from "lucide-react";
import { Callout } from "@/components/docs/callout";
import { TrackedMarketingLink } from "@/components/marketing/tracked-marketing-link";

const steps = [
  { href: "/docs/quickstart", label: "Quickstart: build your first course" },
  { href: "/sign-up", label: "Create free account to import and publish" },
];

/** Closes a docs page with the two actions a course creator can take next. */
export function BuildNextStep() {
  return (
    <Callout as="section" className="mt-8 p-8" title="Build your own course">
      <p className="mt-2 text-sm text-muted-foreground">
        Scaffold, validate and review a course on your machine with no
        account. You need a free account to import and publish it.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {steps.map(({ href, label }) => (
          <TrackedMarketingLink
            key={href}
            href={href}
            location="docs_next_step"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>{label}</span>
          </TrackedMarketingLink>
        ))}
      </div>
    </Callout>
  );
}
