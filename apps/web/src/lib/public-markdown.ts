export function markdownPagePath(pathname: string): string | undefined {
  if (pathname === "/" || pathname === "/index.md") return "/";
  if (pathname.endsWith("/.md")) return;
  const path = pathname.replace(/\.md$/, "");
  if (path === "/pricing" || path === "/docs" || path.startsWith("/docs/")) {
    return path;
  }
}

export function prefersMarkdown(accept: string | null): boolean {
  const qualities = new Map<string, number>();

  for (const entry of (accept ?? "").toLowerCase().split(",")) {
    const [type, ...parameters] = entry.split(";").map((part) => part.trim());
    const weight = parameters.find((part) => part.startsWith("q="));
    const quality = weight ? Number(weight.slice(2)) : 1;
    if (quality >= 0 && quality <= 1) {
      qualities.set(type, Math.max(quality, qualities.get(type) ?? 0));
    }
  }

  const markdown = qualities.get("text/markdown") ?? 0;
  const html = qualities.get("text/html") ?? qualities.get("text/*") ?? qualities.get("*/*") ?? 0;
  return markdown > 0 && markdown >= html;
}
