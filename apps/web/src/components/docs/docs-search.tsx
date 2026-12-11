"use client";

import { useState } from "react";
import Link from "next/link";

interface DocSearchEntry {
  href: string;
  title: string;
  description: string;
}

export function DocsSearch({ entries }: { entries: DocSearchEntry[] }) {
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = terms.length > 0
    ? entries.filter(({ title, description }) =>
        terms.every((term) => `${title} ${description}`.toLowerCase().includes(term)),
      )
    : [];

  return (
    <section id="search" className="mt-8 max-w-xl scroll-mt-24" data-markdown-ignore>
      <label htmlFor="docs-search" className="block text-sm font-medium">Search the docs</label>
      <input
        id="docs-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2"
      />
      <div aria-live="polite" className="text-sm">
        {terms.length > 0 && (matches.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {matches.map(({ href, title, description }) => (
              <li key={href}>
                <Link href={href} className="font-medium text-primary underline">{title}</Link>
                <p className="text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-muted-foreground">No matching pages.</p>
        ))}
      </div>
    </section>
  );
}
