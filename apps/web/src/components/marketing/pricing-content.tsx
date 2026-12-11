import Link from "next/link";
import { PricingSection } from "@/components/marketing/pricing";

export function PricingContent() {
  return (
    <div className="bg-background text-foreground">
      <PricingSection headingLevel="h1" />
      <div className="mx-auto max-w-3xl px-6 pb-16 text-center">
        <p className="text-sm text-muted-foreground">
          Ready to start?{" "}
          <Link
            href="/agents"
            className="font-medium text-primary hover:underline"
          >
            See how AI agents build courses
          </Link>{" "}
          or{" "}
          <Link
            href="/docs/quickstart"
            className="font-medium text-primary hover:underline"
          >
            read the quickstart guide
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
