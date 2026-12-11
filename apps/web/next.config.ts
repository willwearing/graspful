import type { NextConfig } from "next";
import { join } from "node:path";
import { withPostHogConfig } from "@posthog/nextjs-config";
import { cdnCacheHeaders } from "./src/lib/cdn-cache";

const nextConfig: NextConfig = {
  outputFileTracingRoot: join(__dirname, "../.."),
  outputFileTracingIncludes: {
    "/agents.md": ["../../CLAUDE.md"],
    "/api/public-markdown/**": ["./.generated/public-markdown.json"],
  },
  transpilePackages: ["@graspful/shared", "@graspful/creator-ui"],
  async headers() {
    return cdnCacheHeaders();
  },
  async redirects() {
    const docsAliases = [
      { source: "/docs/auth-and-access", path: "/docs/quickstart", anchor: "#register" },
      { source: "/docs/cli-reference", path: "/docs/cli" },
      { source: "/docs/mcp-server", path: "/docs/mcp" },
      { source: "/docs/pricing", path: "/pricing" },
    ];

    return docsAliases.flatMap(({ source, path, anchor = "" }) => [
      { source, destination: `${path}${anchor}`, permanent: true },
      { source: `${source}.md`, destination: `${path}.md`, permanent: true },
    ]);
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
};

const enablePostHogSourceMaps =
  process.env.NODE_ENV === "production" &&
  Boolean(process.env.POSTHOG_PERSONAL_API_KEY && process.env.POSTHOG_PROJECT_ID);

export default withPostHogConfig(nextConfig, {
  personalApiKey: process.env.POSTHOG_PERSONAL_API_KEY || "",
  projectId: process.env.POSTHOG_PROJECT_ID,
  host: process.env.POSTHOG_HOST || "https://us.i.posthog.com",
  sourcemaps: {
    enabled: enablePostHogSourceMaps,
    releaseName: "graspful-web",
    releaseVersion:
      process.env.VERCEL_GIT_COMMIT_SHA ||
      process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA,
    deleteAfterUpload: true,
  },
});
