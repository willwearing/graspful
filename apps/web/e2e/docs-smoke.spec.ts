import { test, expect } from "@playwright/test";

const DOCS_PAGES = [
  { path: "/docs", heading: /documentation/i },
  { path: "/docs/quickstart", heading: /quick\s*start/i },
  { path: "/docs/cli", heading: /cli/i },
  { path: "/docs/api", heading: /http api/i },
  { path: "/docs/mcp", heading: /mcp/i },
  { path: "/docs/course-schema", heading: /course/i },
  { path: "/docs/brand-schema", heading: /brand/i },
  { path: "/docs/billing", heading: /billing|revenue/i },
  { path: "/docs/review-gate", heading: /review|quality/i },
  { path: "/docs/course-creation-guide", heading: /course|creation|guide/i },
  { path: "/docs/design-guide", heading: /design/i },
  { path: "/docs/glossary", heading: /glossary/i },
  { path: "/docs/how-it-works", heading: /how.*works/i },
  { path: "/docs/concepts/adaptive-diagnostics", heading: /diagnostic/i },
  { path: "/docs/concepts/knowledge-graph", heading: /knowledge.*graph/i },
  { path: "/docs/concepts/mastery-learning", heading: /mastery/i },
  { path: "/docs/concepts/spaced-repetition", heading: /spaced.*repetition/i },
  { path: "/docs/concepts/task-selection", heading: /task.*selection/i },
  { path: "/docs/concepts/gamification", heading: /gamification/i },
  { path: "/docs/concepts/learning-staircase", heading: /staircase|learning/i },
];

test.describe("Docs Pages Smoke Tests", () => {
  for (const { path, heading } of DOCS_PAGES) {
    test(`${path} loads and has heading`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(heading);
    });
  }

  for (const { path, heading } of [
    { path: "/", heading: /Graspful/i },
    { path: "/pricing", heading: /free account/i },
    ...DOCS_PAGES,
  ]) {
    test(`${path} serves public Markdown in both forms`, async ({ request }) => {
      const headers = { Host: "graspful.ai:3001" };
      const markdown = await request.get(path, { headers: { ...headers, Accept: "text/markdown" } });
      expect(markdown.status()).toBe(200);
      expect(markdown.headers()["content-type"]).toMatch(/^text\/markdown\b/i);
      expect(markdown.headers().vary.toLowerCase().split(/,\s*/)).toContain("accept");
      const body = await markdown.text();
      expect(body.split("\n", 1)[0]).toMatch(heading);

      const explicit = await request.get(path === "/" ? "/index.md" : `${path}.md`, {
        headers: { ...headers, Accept: "text/html" },
      });
      expect(explicit.status()).toBe(200);
      expect(explicit.headers()["content-type"]).toMatch(/^text\/markdown\b/i);
      expect(await explicit.text()).toBe(body);
    });
  }

  test("keeps HTML when Markdown is unacceptable or has lower priority", async ({ request }) => {
    for (const accept of ["text/markdown;q=0, */*", "text/markdown;q=0.2, text/html;q=0.8", "text/markdown;q=0.5, text/*"]) {
      const response = await request.get("/", { headers: { Host: "graspful.ai:3001", Accept: accept } });
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toMatch(/^text\/html\b/i);
    }
  });

  test("returns helpful 404s for unknown platform paths and supports docs search", async ({ page, request }) => {
    const response = await page.goto("http://graspful.ai:3001/ax-check-404-x6jlb11c");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Docs home" })).toHaveAttribute("href", "/docs");
    await page.getByRole("link", { name: "Search the docs" }).click();
    await expect(page).toHaveURL(/\/docs#search$/);
    await page.getByRole("searchbox", { name: "Search the docs" }).fill("OpenAPI");
    const result = page.locator("#search").getByRole("link", { name: "HTTP API" });
    await expect(result).toHaveAttribute("href", "/docs/api");

    for (const path of ["/docs/no-such-page", "/docs/no-such-page.md"]) {
      const missing = await request.get(path, { headers: { Host: "graspful.ai:3001" }, maxRedirects: 0 });
      expect(missing.status()).toBe(404);
    }
  });

  test("redirects the documentation paths guessed in the AX Check sessions", async ({ request }) => {
    for (const [source, destination] of [
      ["/docs/auth-and-access", "/docs/quickstart#register"],
      ["/docs/cli-reference", "/docs/cli"],
      ["/docs/mcp-server", "/docs/mcp"],
      ["/docs/pricing", "/pricing"],
    ]) {
      const response = await request.get(source, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers().location).toBe(destination);
    }
  });

  test("links to a public OpenAPI specification with authentication and error schemas", async ({ page, request }) => {
    await page.goto("/docs/api");
    const link = page.getByRole("link", { name: /openapi specification/i });
    await expect(link).toHaveAttribute("href", "/openapi.json");
    const response = await request.get("/openapi.json", { headers: { Host: "graspful.ai:3001" } });
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/^application\/json\b/i);
    const spec = await response.json();
    expect(spec.openapi).toMatch(/^3\./);
    expect(spec.components.securitySchemes.ApiKey.scheme).toBe("bearer");
    expect(spec.components.responses.Unauthorized.content["application/json"]).toBeDefined();
    expect(spec.paths["/orgs/{orgId}/courses"].get.responses["401"].$ref)
      .toBe("#/components/responses/Unauthorized");
  });

  test("docs index has navigation links", async ({ page }) => {
    await page.goto("/docs");
    // Should have links to sub-pages
    await expect(page.getByRole("link", { name: /quickstart/i }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /cli/i }).first()).toBeVisible();
  });

  test("docs pages have sidebar navigation", async ({ page }) => {
    await page.goto("/docs/cli");
    // Sidebar should have links to other docs pages
    const sidebar = page.locator("nav");
    await expect(sidebar.first()).toBeVisible();
  });

  test("docs/cli has command content", async ({ page }) => {
    await page.goto("/docs/cli");
    // Check page contains CLI commands (may be in code blocks)
    const content = await page.textContent("body");
    expect(content).toContain("validate");
    expect(content).toContain("import");
    expect(content).toContain("review");
  });

  test("docs/mcp has tool content", async ({ page }) => {
    await page.goto("/docs/mcp");
    const content = await page.textContent("body");
    expect(content).toContain("scaffold_course");
    expect(content).toContain("import_course");
  });

  test("docs/mcp API key step links to sign-up", async ({ page }) => {
    await page.goto("/docs/mcp");
    await expect(
      page.locator('article a[href="/sign-up"]', { hasText: "Create free account" }),
    ).toBeVisible();
  });

  test("docs/course-schema ends with next steps to quickstart and sign-up", async ({ page }) => {
    await page.goto("/docs/course-schema");
    await expect(page.locator('main a[href="/docs/quickstart"]', { hasText: "Quickstart: build your first course" })).toBeVisible();
    await expect(page.locator('main a[href="/sign-up"]', { hasText: "Create free account" })).toBeVisible();
  });

  test("docs/how-it-works ends with next steps to quickstart and sign-up", async ({ page }) => {
    await page.goto("/docs/how-it-works");
    await expect(page.locator('main a[href="/docs/quickstart"]', { hasText: "Quickstart: author, review" })).toBeVisible();
    await expect(page.locator('main a[href="/sign-up"]', { hasText: "Create free account" })).toBeVisible();
  });

  for (const path of ["/docs/course-creation-guide", "/docs/concepts/knowledge-graph"]) {
    test(`${path} ends with a quickstart and sign-up step`, async ({ page }) => {
      await page.goto(path);
      const step = page.locator("section", { has: page.getByRole("heading", { name: "Build your own course" }) });
      await expect(step.locator('a[href="/docs/quickstart"]')).toBeVisible();
      await step.locator('a[href="/sign-up"]').click();
      await expect(page).toHaveURL(/\/sign-up$/);
    });
  }

  for (const path of ["/docs/mcp", "/docs/quickstart", "/docs/course-creation-guide"]) {
    test(`${path} links to the docs-to-course walkthrough`, async ({ page }) => {
      await page.goto(path);
      await expect(
        page.locator('main a[href="/blog/turn-docs-into-a-course-with-claude-code"]').first(),
      ).toBeVisible();
    });
  }

  test("quickstart separates authoring, draft import, and confirmed publication", async ({ page }) => {
    await page.goto("/docs/quickstart");
    const headings = await page.getByRole("heading", { level: 2 }).allTextContents();
    expect(headings.slice(0, 6).map((heading) => heading.trim())).toEqual([
      "1. Install the CLI",
      "2. Plan and author the course",
      "3. Validate and review",
      "4. Register before importing",
      "5. Import as a draft",
      "6. Publish and confirm the result",
    ]);
    const content = await page.textContent("body");
    expect(content).toContain("published: false");
    expect(content).toContain("published: true");
    expect(content).toContain("cannot pass the publication review");
    expect(content).toContain("external agent");
    expect(content).not.toMatch(/course is live!|under 5 minutes/i);
  });

  test("review gate documents the active checks", async ({ page }) => {
    await page.goto("/docs/review-gate");
    const content = await page.textContent("body");
    expect(content).toContain("publication_readiness");
    expect(content).toContain("problem_teaching_alignment");
    expect(content).not.toContain("cross_concept_coverage");
  });

  test("docs/billing states that paid subscriptions are unavailable", async ({ page }) => {
    await page.goto("/docs/billing");
    const content = await page.textContent("body");
    expect(content).toContain("Paid subscriptions are not available yet");
  });
});
