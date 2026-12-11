import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { NextRequest } from "next/server";
import { getHostSurface, getRequestHost } from "@/lib/hosts";

let pages: Record<string, string> | undefined;

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug?: string[] }> },
) {
  const surface = getHostSurface(getRequestHost(request.headers));
  const path = `/${(await context.params).slug?.join("/") ?? ""}`;
  let markdown: string | undefined;

  if (surface === "platform" || surface === "local") {
    const snapshot = pages ?? JSON.parse(
      await readFile(join(process.cwd(), ".generated/public-markdown.json"), "utf8"),
    ) as Record<string, string>;
    if (process.env.NODE_ENV === "production") pages = snapshot;
    if (Object.hasOwn(snapshot, path)) markdown = snapshot[path];
  }

  return new Response(markdown ?? "# Page not found\n\n- [Docs home](/docs)\n- [Search the docs](/docs#search)\n", {
    status: markdown ? 200 : 404,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": markdown ? "public, max-age=300" : "no-store",
    },
  });
}
