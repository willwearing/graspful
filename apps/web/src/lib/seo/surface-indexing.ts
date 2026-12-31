import type { Metadata, MetadataRoute } from "next";
import type { HostSurface } from "@/lib/hosts";
import { BLOG_POSTS } from "@/lib/blog/posts";
import { DOCS_UPDATED } from "@/lib/seo/docs-updated";

export const privatePageRobots = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
} satisfies NonNullable<Metadata["robots"]>;

export function buildSitemapEntries(
  baseUrl: string,
  surface: HostSurface,
): MetadataRoute.Sitemap {
  if (surface === "app") {
    return [];
  }

  if (surface === "academy") {
    return [
      {
        url: baseUrl,
        changeFrequency: "weekly",
        priority: 1.0,
      },
    ];
  }

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/agents`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-course-builder`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/academies`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/docs`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/docs/quickstart`,
      lastModified: DOCS_UPDATED["/docs/quickstart"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/docs/how-it-works`,
      lastModified: DOCS_UPDATED["/docs/how-it-works"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/docs/course-creation-guide`,
      lastModified: DOCS_UPDATED["/docs/course-creation-guide"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/docs/cli`,
      lastModified: DOCS_UPDATED["/docs/cli"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs/api`,
      lastModified: DOCS_UPDATED["/docs/api"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs/mcp`,
      lastModified: DOCS_UPDATED["/docs/mcp"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs/course-schema`,
      lastModified: DOCS_UPDATED["/docs/course-schema"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs/brand-schema`,
      lastModified: DOCS_UPDATED["/docs/brand-schema"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs/billing`,
      lastModified: DOCS_UPDATED["/docs/billing"],
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/docs/review-gate`,
      lastModified: DOCS_UPDATED["/docs/review-gate"],
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/docs/design-guide`,
      lastModified: DOCS_UPDATED["/docs/design-guide"],
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/docs/glossary`,
      lastModified: DOCS_UPDATED["/docs/glossary"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs/concepts/knowledge-graph`,
      lastModified: DOCS_UPDATED["/docs/concepts/knowledge-graph"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs/concepts/mastery-learning`,
      lastModified: DOCS_UPDATED["/docs/concepts/mastery-learning"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs/concepts/adaptive-diagnostics`,
      lastModified: DOCS_UPDATED["/docs/concepts/adaptive-diagnostics"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs/concepts/spaced-repetition`,
      lastModified: DOCS_UPDATED["/docs/concepts/spaced-repetition"],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/docs/concepts/task-selection`,
      lastModified: DOCS_UPDATED["/docs/concepts/task-selection"],
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/docs/concepts/gamification`,
      lastModified: DOCS_UPDATED["/docs/concepts/gamification"],
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/docs/concepts/learning-staircase`,
      lastModified: DOCS_UPDATED["/docs/concepts/learning-staircase"],
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    // Posts and docs pages carry a real content date, so they report it. Other
    // pages have no tracked change date and leave lastModified out.
    ...BLOG_POSTS.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

export function buildRobotsConfig(
  baseUrl: string,
  surface: HostSurface,
): MetadataRoute.Robots {
  if (surface === "app") {
    return {
      rules: {
        userAgent: "*",
        allow: "/",
      },
    };
  }

  if (surface === "academy") {
    return {
      rules: [
        {
          userAgent: "*",
          allow: "/",
        },
      ],
      sitemap: `${baseUrl}/sitemap.xml`,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: "GPTBot",
        allow: "/",
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
      },
      {
        userAgent: "Claude-User",
        allow: "/",
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
      },
      {
        userAgent: "Perplexity-User",
        allow: "/",
      },
      {
        userAgent: "Bytespider",
        allow: "/",
      },
      {
        userAgent: "CCBot",
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
