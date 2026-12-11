import type { Metadata } from "next";
import { resolvePageBrand } from "@/lib/brand/resolve";
import { PricingContent } from "@/components/marketing/pricing-content";

export async function generateMetadata(): Promise<Metadata> {
  const brand = await resolvePageBrand();
  const url = `https://${brand.domain}/pricing`;

  return {
    title: "Pricing",
    description: `Plans and pricing for ${brand.name}. Free account access and current billing availability.`,
    openGraph: {
      title: `Pricing: ${brand.name}`,
      description: `Create a free account. Paid subscriptions are not available yet. Plans and pricing for ${brand.name}.`,
      url,
      images: brand.ogImageUrl
        ? [
            {
              url: brand.ogImageUrl,
              width: 1200,
              height: 630,
              alt: `${brand.name} Pricing`,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `Pricing: ${brand.name}`,
      description: `Create a free account. Paid subscriptions are not available yet.`,
      images: brand.ogImageUrl ? [brand.ogImageUrl] : [],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default function PricingPage() {
  return <PricingContent />;
}
