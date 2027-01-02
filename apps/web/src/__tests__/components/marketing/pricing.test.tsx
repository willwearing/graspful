import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { PricingSection } from "@/components/marketing/pricing";
import { PricingContent } from "@/components/marketing/pricing-content";
import { BrandProvider } from "@/lib/brand/context";
import { firefighterBrand, graspfulBrand, posthogBrand } from "@/lib/brand/defaults";

describe("PricingSection", () => {
  for (const brand of [firefighterBrand, graspfulBrand, posthogBrand, { ...posthogBrand, id: "posthog-tam" }]) {
    it(`shows the appropriate access offer for ${brand.id}`, () => {
      render(<BrandProvider brand={brand}><PricingSection /></BrandProvider>);
      if (brand.orgSlug === "posthog-tam") {
        expect(screen.getByRole("heading", { name: "Study PostHog technical concepts for free" })).toBeInTheDocument();
        expect(screen.queryByText(/paid subscriptions|billing is ready|access options/i)).not.toBeInTheDocument();
      } else {
        expect(screen.getByText("Paid subscriptions are not available yet.")).toBeInTheDocument();
      }
      expect(screen.queryByRole("button", { name: /trial|monthly|yearly/i })).not.toBeInTheDocument();
      const cta = screen.getByRole("link", { name: "Create free account" });
      expect(cta).toHaveAttribute("href", expect.stringContaining("/sign-up"));
      expect(cta.querySelector("button")).toBeNull();
    });
  }
  it("renders the pricing page heading as h1", () => {
    render(<PricingSection headingLevel="h1" />);
    expect(screen.getByRole("heading", { level: 1, name: "Start with a free account" })).toBeInTheDocument();
  });
});

describe("PricingContent", () => {
  it("shows creators the cost of each step and a no-account next step", () => {
    render(<BrandProvider brand={graspfulBrand}><PricingContent /></BrandProvider>);
    expect(screen.getByText(/Graspful costs \$0 today/)).toBeInTheDocument();
    expect(screen.getAllByText("$0")).toHaveLength(3);
    expect(screen.getByRole("link", { name: "Draft a course with no account" })).toHaveAttribute("href", "/docs/quickstart");
  });
  it("hides creator costs on academy sites", () => {
    render(<BrandProvider brand={firefighterBrand}><PricingContent /></BrandProvider>);
    expect(screen.queryByText("What each step costs today")).not.toBeInTheDocument();
    expect(screen.queryByText(/costs \$0/)).not.toBeInTheDocument();
  });
});
