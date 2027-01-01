import { describe, expect, it } from "vitest";
import sitemap from "../sitemap";
import robots from "../robots";
import {
  buildRobotsConfig,
  buildSitemapEntries,
  privatePageRobots,
} from "@/lib/seo/surface-indexing";
import { BLOG_POSTS } from "@/lib/blog/posts";
import { DOCS_UPDATED } from "@/lib/seo/docs-updated";

describe("sitemap", () => {
  it("includes marketing pages for the platform host", async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(urls.some((url) => url.includes("graspful.ai") || url.includes("vercel.app"))).toBe(true);
    expect(urls.some((url) => url.includes("/pricing"))).toBe(true);
    expect(urls.some((url) => url.includes("/academies"))).toBe(true);
    expect(urls.some((url) => url.includes("/ai-course-builder"))).toBe(true);
    expect(urls.some((url) => url.includes("/docs/how-it-works"))).toBe(true);
    expect(
      urls.some((url) => url.includes("/docs/course-creation-guide")),
    ).toBe(true);
    expect(
      urls.some((url) => url.includes("/docs/concepts/mastery-learning")),
    ).toBe(true);
    expect(urls.some((url) => url.endsWith("/blog"))).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/turn-docs-into-a-course-with-claude-code")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/ai-generated-course-quality-checklist")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/add-spaced-repetition-to-an-online-course")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/turn-sops-into-onboarding-training")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/git-based-course-authoring")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/free-training-platform-for-a-small-team")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/mcp-servers-for-course-creation")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/how-to-create-an-adaptive-learning-course")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/how-to-create-an-exam-prep-course")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/can-chatgpt-create-a-course")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/can-notebooklm-create-a-course")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/update-a-course-without-losing-learner-progress")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/claude-code-course-generator")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/best-ai-tool-for-creating-course-content")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/add-a-pre-assessment-to-an-online-course")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/how-to-create-a-microlearning-course")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/design-a-mastery-learning-course")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/turn-youtube-videos-into-a-course")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/turn-a-powerpoint-into-an-online-course")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/turn-a-textbook-into-a-course-with-claude")),
    ).toBe(true);
    expect(urls.some((url) => url.endsWith("/blog/why-employees-forget-training"))).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/check-ai-generated-quiz-questions")),
    ).toBe(true);
    expect(
      urls.some((url) => url.endsWith("/blog/how-to-create-role-based-training")),
    ).toBe(true);
    expect(urls.some((url) => url.includes("/sign-up"))).toBe(false);
    expect(urls.some((url) => url.includes("/sign-in"))).toBe(false);
  });

  it("excludes authenticated routes from the platform sitemap", async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(urls.some((url) => url.includes("/dashboard"))).toBe(false);
    expect(urls.some((url) => url.includes("/study"))).toBe(false);
    expect(urls.some((url) => url.includes("/settings"))).toBe(false);
  });

  it("reduces academy sitemaps to academy-facing pages", () => {
    const entries = buildSitemapEntries("https://firefighterprep.vercel.app", "academy");
    const urls = entries.map((entry) => entry.url);
    expect(urls).toEqual(["https://firefighterprep.vercel.app"]);
  });

  it("omits sitemap entries entirely for the app host", () => {
    expect(buildSitemapEntries("https://app.graspful.ai", "app")).toEqual([]);
  });

  it("omits lastModified on pages with no tracked change date", () => {
    for (const surface of ["platform", "academy"] as const) {
      const entries = buildSitemapEntries("https://graspful.ai", surface).filter(
        (entry) => !entry.url.includes("/blog/") && !entry.url.includes("/docs/"),
      );
      expect(entries.length).toBeGreaterThan(0);
      for (const entry of entries) {
        expect(entry.lastModified).toBeUndefined();
      }
    }
  });

  it("reports a tracked change date for every docs page", () => {
    const docs = buildSitemapEntries("https://graspful.ai", "platform").filter(
      (entry) => entry.url.includes("/docs/"),
    );
    const paths = docs.map((entry) => new URL(entry.url).pathname);
    expect(paths.sort()).toEqual(Object.keys(DOCS_UPDATED).sort());
    for (const entry of docs) {
      expect(entry.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(entry.lastModified!).getTime()).toBeLessThanOrEqual(Date.now());
    }
  });

  it("reports each post's updatedAt as lastModified", () => {
    const entries = buildSitemapEntries("https://graspful.ai", "platform");
    expect(BLOG_POSTS.length).toBeGreaterThan(0);
    for (const post of BLOG_POSTS) {
      const entry = entries.find(
        (candidate) => candidate.url === `https://graspful.ai/blog/${post.slug}`,
      );
      expect(entry?.lastModified).toBe(post.updatedAt);
      expect(post.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(post.updatedAt >= post.publishedAt).toBe(true);
    }
  });
});

describe("robots", () => {
  it("allows crawlers to read noindex directives on the platform host", async () => {
    const config = await robots();
    const rules = Array.isArray(config.rules) ? config.rules[0] : config.rules;
    expect(rules.allow).toBe("/");
    expect(rules.disallow).toBeUndefined();
  });

  it("lets crawlers read noindex directives on the app host", () => {
    const config = buildRobotsConfig("https://app.graspful.ai", "app");
    const rules = Array.isArray(config.rules) ? config.rules[0] : config.rules;
    expect(rules.allow).toBe("/");
    expect(rules.disallow).toBeUndefined();
    expect(config.sitemap).toBeUndefined();
  });

  it("lets crawlers read noindex directives on academy routes", () => {
    const config = buildRobotsConfig("https://firefighterprep.vercel.app", "academy");
    const rules = Array.isArray(config.rules) ? config.rules[0] : config.rules;
    expect(rules.allow).toBe("/");
    expect(rules.disallow).toBeUndefined();
  });

  it("includes a sitemap url", async () => {
    const config = await robots();
    expect(config.sitemap).toContain("sitemap.xml");
  });

  it("explicitly allows current search and answer engine crawlers", () => {
    const config = buildRobotsConfig("https://graspful.ai", "platform");
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    const expectedAgents = [
      "GPTBot",
      "ChatGPT-User",
      "OAI-SearchBot",
      "Google-Extended",
      "ClaudeBot",
      "Claude-User",
      "Claude-SearchBot",
      "PerplexityBot",
      "Perplexity-User",
    ];

    for (const userAgent of expectedAgents) {
      expect(rules).toContainEqual(
        expect.objectContaining({ userAgent, allow: "/" }),
      );
    }
  });
});

describe("private page metadata", () => {
  it("keeps authenticated and control-plane pages out of search indexes", () => {
    expect(privatePageRobots).toMatchObject({
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    });
  });
});
