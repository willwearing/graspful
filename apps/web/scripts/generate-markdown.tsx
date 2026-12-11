import { mkdir, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";
import { BrandProvider } from "@/lib/brand/context";
import { graspfulBrand } from "@/lib/brand/defaults";
import { PricingContent } from "@/components/marketing/pricing-content";
import { Features } from "@/components/marketing/features";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { PricingSection } from "@/components/marketing/pricing";

const turndown = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });
turndown.use(gfm);
turndown.remove(["button", "script", "style"]);
turndown.addRule("skipSearchControls", {
  filter: (node) => node.nodeName.toLowerCase() === "svg" || node.hasAttribute("data-markdown-ignore"),
  replacement: () => "",
});

function Home() {
  const { landing, name } = graspfulBrand;

  return (
    <>
      <h1>{name}</h1>
      <p><strong>{landing.hero.headline}</strong></p>
      <p>{landing.hero.subheadline}</p>
      <ul>
        <li><a href="/docs">Documentation</a></li>
        <li><a href="/docs/quickstart">Create your first course</a></li>
        <li><a href="/docs/mcp">MCP setup</a></li>
        <li><a href="/docs/api">HTTP API</a></li>
        <li><a href="/pricing">Pricing</a></li>
      </ul>
      <Features
        heading={landing.features.heading}
        subheading={landing.features.subheading}
        features={landing.features.items}
      />
      <HowItWorks heading={landing.howItWorks.heading} steps={landing.howItWorks.items} />
      <PricingSection />
      <h2>Frequently asked questions</h2>
      {landing.faq.map(({ question, answer }) => (
        <section key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </section>
      ))}
    </>
  );
}

function renderMarkdown(Page: ComponentType) {
  const html = renderToStaticMarkup(<BrandProvider brand={graspfulBrand}><Page /></BrandProvider>);
  return `${turndown.turndown(html)}\n`;
}

const markdown: Record<string, string> = {
  "/": renderMarkdown(Home),
  "/pricing": renderMarkdown(PricingContent),
};

const scriptDir = dirname(fileURLToPath(import.meta.url));
const docsDir = join(scriptDir, "../src/app/(marketing)/docs");
for (const file of (await readdir(docsDir, { recursive: true })).sort()) {
  if (file !== "page.tsx" && !file.endsWith("/page.tsx")) continue;
  const path = `/docs/${file.slice(0, -"page.tsx".length)}`.replace(/\/$/, "");
  const { default: Page } = await import(join(docsDir, file));
  markdown[path] = renderMarkdown(Page);
}

const outputDir = join(scriptDir, "../.generated");
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "public-markdown.json"), JSON.stringify(markdown));
