import { test, expect } from "@playwright/test";

const POST_PATH = "/blog/turn-docs-into-a-course-with-claude-code";

test.describe("Blog smoke tests", () => {
  test("/blog loads and links to the first post", async ({ page }) => {
    const res = await page.goto("/blog");
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(/blog/i);
    await expect(page.locator(`a[href="${POST_PATH}"]`).first()).toBeVisible();
  });

  test(`${POST_PATH} loads with heading, Article JSON-LD and CTA`, async ({ page }) => {
    const res = await page.goto(POST_PATH);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /docs into a course with claude code/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('article a[href="/sign-up"]').first()).toBeVisible();
  });

  test("a post links to its related guides", async ({ page }) => {
    await page.goto(POST_PATH);
    const related = page.getByRole("navigation", { name: "Related guides" });
    await expect(related.getByRole("link")).toHaveCount(3);
    await expect(related.locator('a[href="/blog/claude-code-course-generator"]')).toBeVisible();
  });

  test("/docs lists the blog guides", async ({ page }) => {
    await page.goto("/docs");
    await expect(page.getByRole("heading", { name: "Guides", exact: true })).toBeVisible();
    for (const slug of ["design-a-mastery-learning-course", "turn-a-powerpoint-into-an-online-course"]) {
      await expect(page.locator(`main a[href="/blog/${slug}"]`)).toBeVisible();
    }
  });

  test("/blog/ai-generated-course-quality-checklist loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/ai-generated-course-quality-checklist";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /ai-generated course quality checklist/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator(`a[href="${POST_PATH}"]`).first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
  });

  test("/docs/review-gate links to the quality checklist", async ({ page }) => {
    await page.goto("/docs/review-gate");
    await expect(
      page.locator('main a[href="/blog/ai-generated-course-quality-checklist"]').first(),
    ).toBeVisible();
  });

  test("/blog/add-spaced-repetition-to-an-online-course loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/add-spaced-repetition-to-an-online-course";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /spaced repetition to an online course/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/concepts/spaced-repetition"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/course-schema"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
  });

  test("/docs/concepts/spaced-repetition links to the spaced repetition post", async ({ page }) => {
    await page.goto("/docs/concepts/spaced-repetition");
    await expect(
      page.locator('main a[href="/blog/add-spaced-repetition-to-an-online-course"]').first(),
    ).toBeVisible();
  });

  test("/blog/turn-sops-into-onboarding-training loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/turn-sops-into-onboarding-training";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /turn SOPs into onboarding training/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/mcp"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
  });

  test("docs-to-course post links to the SOP onboarding post", async ({ page }) => {
    await page.goto("/blog/turn-docs-into-a-course-with-claude-code");
    await expect(
      page.locator('main a[href="/blog/turn-sops-into-onboarding-training"]').first(),
    ).toBeVisible();
  });

  test("/blog/git-based-course-authoring loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/git-based-course-authoring";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /git-based course authoring/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/course-schema"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/cli"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
  });

  test("/docs/course-schema links to the Git-based authoring post", async ({ page }) => {
    await page.goto("/docs/course-schema");
    await expect(
      page.locator('main a[href="/blog/git-based-course-authoring"]').first(),
    ).toBeVisible();
  });

  test("/blog/mcp-servers-for-course-creation loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/mcp-servers-for-course-creation";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /mcp servers for course creation/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator("#lms-mcp-servers")).toBeVisible();
    await expect(page.locator('a[href="/docs/mcp"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/how-it-works"]').first()).toBeVisible();
  });

  test("/docs/mcp links to the course creation MCP comparison", async ({ page }) => {
    await page.goto("/docs/mcp");
    await expect(
      page.locator('main a[href="/blog/mcp-servers-for-course-creation"]').first(),
    ).toBeVisible();
  });

  test("/blog/how-to-create-an-adaptive-learning-course loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/how-to-create-an-adaptive-learning-course";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /adaptive learning course/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/concepts/adaptive-diagnostics"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/concepts/knowledge-graph"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
  });

  test("/docs/concepts/adaptive-diagnostics links to the adaptive course guide", async ({ page }) => {
    await page.goto("/docs/concepts/adaptive-diagnostics");
    await expect(
      page.locator('main a[href="/blog/how-to-create-an-adaptive-learning-course"]').first(),
    ).toBeVisible();
  });

  test("/docs/concepts/adaptive-diagnostics documents the real engine rules", async ({ page }) => {
    await page.goto("/docs/concepts/adaptive-diagnostics");
    const main = page.locator("main");
    await expect(main).toContainText("Course YAML has no diagnostic settings");
    await expect(main).toContainText("between 0.2 and 0.8");
    await expect(main).not.toContainText("skipForBeginners");
  });

  test("/blog/how-to-create-an-exam-prep-course loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/how-to-create-an-exam-prep-course";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /exam prep course/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/course-schema"]').first()).toBeVisible();
  });

  test("/docs/concepts/learning-staircase links to the exam prep guide", async ({ page }) => {
    await page.goto("/docs/concepts/learning-staircase");
    await expect(
      page.locator('main a[href="/blog/how-to-create-an-exam-prep-course"]').first(),
    ).toBeVisible();
  });

  test("/blog/can-chatgpt-create-a-course loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/can-chatgpt-create-a-course";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /chatgpt create a course/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/mcp"]').first()).toBeVisible();
  });

  test("/ai-course-builder links to the ChatGPT course guide", async ({ page }) => {
    await page.goto("/ai-course-builder");
    await expect(
      page.locator('main a[href="/blog/can-chatgpt-create-a-course"]').first(),
    ).toBeVisible();
  });

  test("/blog/can-notebooklm-create-a-course loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/can-notebooklm-create-a-course";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /notebooklm create a course/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/mcp"]').first()).toBeVisible();
  });

  test("/blog/can-chatgpt-create-a-course links to the NotebookLM course guide", async ({ page }) => {
    await page.goto("/blog/can-chatgpt-create-a-course");
    await expect(
      page.locator('main a[href="/blog/can-notebooklm-create-a-course"]').first(),
    ).toBeVisible();
  });

  test("/blog/update-a-course-without-losing-learner-progress loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/update-a-course-without-losing-learner-progress";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /without losing learner progress/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/course-schema"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
  });

  test("/blog/git-based-course-authoring links to the course update guide", async ({ page }) => {
    await page.goto("/blog/git-based-course-authoring");
    await expect(
      page.locator('main a[href="/blog/update-a-course-without-losing-learner-progress"]').first(),
    ).toBeVisible();
  });

  test("/blog/free-training-platform-for-a-small-team loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/free-training-platform-for-a-small-team";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /free training platform for a small team/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/turn-sops-into-onboarding-training links to the small team training guide", async ({ page }) => {
    await page.goto("/blog/turn-sops-into-onboarding-training");
    await expect(
      page.locator('main a[href="/blog/free-training-platform-for-a-small-team"]').first(),
    ).toBeVisible();
  });

  test("/blog/claude-code-course-generator loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/claude-code-course-generator";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /claude code course generator/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/mcp"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/turn-docs-into-a-course-with-claude-code links to the course generator post", async ({ page }) => {
    await page.goto("/blog/turn-docs-into-a-course-with-claude-code");
    await expect(
      page.locator('main a[href="/blog/claude-code-course-generator"]').first(),
    ).toBeVisible();
  });

  test("/blog/best-ai-tool-for-creating-course-content loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/best-ai-tool-for-creating-course-content";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /best ai tool for creating course content/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/can-chatgpt-create-a-course links to the AI course tool tests post", async ({ page }) => {
    await page.goto("/blog/can-chatgpt-create-a-course");
    await expect(
      page.locator('main a[href="/blog/best-ai-tool-for-creating-course-content"]').first(),
    ).toBeVisible();
  });

  test("/blog/add-a-pre-assessment-to-an-online-course loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/add-a-pre-assessment-to-an-online-course";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /add a pre-assessment to an online course/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/concepts/adaptive-diagnostics"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/how-to-create-an-adaptive-learning-course links to the pre-assessment post", async ({ page }) => {
    await page.goto("/blog/how-to-create-an-adaptive-learning-course");
    await expect(
      page.locator('main a[href="/blog/add-a-pre-assessment-to-an-online-course"]').first(),
    ).toBeVisible();
  });

  test("/blog/how-to-create-a-microlearning-course loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/how-to-create-a-microlearning-course";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /create a microlearning course/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/add-spaced-repetition-to-an-online-course links to the microlearning post", async ({ page }) => {
    await page.goto("/blog/add-spaced-repetition-to-an-online-course");
    await expect(
      page.locator('main a[href="/blog/how-to-create-a-microlearning-course"]').first(),
    ).toBeVisible();
  });

  test("/blog/design-a-mastery-learning-course loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/design-a-mastery-learning-course";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /mastery learning/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/concepts/mastery-learning"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/docs/concepts/mastery-learning links to the mastery learning post", async ({ page }) => {
    await page.goto("/docs/concepts/mastery-learning");
    await expect(
      page.locator('main a[href="/blog/design-a-mastery-learning-course"]').first(),
    ).toBeVisible();
  });

  test("/blog/turn-youtube-videos-into-a-course loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/turn-youtube-videos-into-a-course";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /youtube videos/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/course-schema"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/turn-docs-into-a-course-with-claude-code links to the YouTube post", async ({ page }) => {
    await page.goto("/blog/turn-docs-into-a-course-with-claude-code");
    await expect(
      page.locator('main a[href="/blog/turn-youtube-videos-into-a-course"]').first(),
    ).toBeVisible();
  });

  test("/blog/turn-a-powerpoint-into-an-online-course loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/turn-a-powerpoint-into-an-online-course";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /powerpoint/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/course-schema"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/turn-youtube-videos-into-a-course links to the PowerPoint post", async ({ page }) => {
    await page.goto("/blog/turn-youtube-videos-into-a-course");
    await expect(
      page.locator('main a[href="/blog/turn-a-powerpoint-into-an-online-course"]').first(),
    ).toBeVisible();
  });

  test("/blog/turn-a-textbook-into-a-course-with-claude loads with heading, Article JSON-LD and links", async ({ page }) => {
    const path = "/blog/turn-a-textbook-into-a-course-with-claude";
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /textbook/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('a[href="/docs/course-schema"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/turn-docs-into-a-course-with-claude-code links to the textbook post", async ({ page }) => {
    await page.goto("/blog/turn-docs-into-a-course-with-claude-code");
    await expect(
      page.locator('main a[href="/blog/turn-a-textbook-into-a-course-with-claude"]').first(),
    ).toBeVisible();
  });

  test("/blog/why-employees-forget-training loads with heading, Article JSON-LD and links", async ({ page }) => {
    const res = await page.goto("/blog/why-employees-forget-training");
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /forget training/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('main a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/turn-sops-into-onboarding-training links to the forgetting post", async ({ page }) => {
    await page.goto("/blog/turn-sops-into-onboarding-training");
    await expect(
      page.locator('main a[href="/blog/why-employees-forget-training"]').first(),
    ).toBeVisible();
  });

  test("/blog/check-ai-generated-quiz-questions loads with heading, Article JSON-LD and links", async ({ page }) => {
    const res = await page.goto("/blog/check-ai-generated-quiz-questions");
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /check AI-generated quiz questions/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('main a[href="/docs/review-gate"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/ai-generated-course-quality-checklist links to the quiz question post", async ({ page }) => {
    await page.goto("/blog/ai-generated-course-quality-checklist");
    await expect(
      page.locator('main a[href="/blog/check-ai-generated-quiz-questions"]').first(),
    ).toBeVisible();
  });

  test("/blog/how-to-create-role-based-training loads with heading, Article JSON-LD and links", async ({ page }) => {
    const res = await page.goto("/blog/how-to-create-role-based-training");
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(
      /role-based training/i,
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.some((text) => text.includes('"@type":"Article"'))).toBe(true);
    await expect(page.locator('main a[href="/docs/course-schema"]').first()).toBeVisible();
    await expect(page.locator('a[href="/docs/quickstart"]').first()).toBeVisible();
    await expect(page.locator('a[href="/sign-up"]').first()).toBeVisible();
  });

  test("/blog/turn-sops-into-onboarding-training links to the role-based training post", async ({ page }) => {
    await page.goto("/blog/turn-sops-into-onboarding-training");
    await expect(
      page.locator('main a[href="/blog/how-to-create-role-based-training"]').first(),
    ).toBeVisible();
  });

  test("unknown blog slugs return 404", async ({ page }) => {
    const res = await page.goto("/blog/does-not-exist");
    expect(res?.status()).toBe(404);
  });
});
