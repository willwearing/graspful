import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-4 text-muted-foreground">The page you requested could not be found. Check the address or search the docs.</p>
      <nav aria-label="Find a page" className="mt-6 flex flex-wrap gap-5 text-primary">
        <Link className="underline" href="/docs">Docs home</Link>
        <Link className="underline" href="/docs#search">Search the docs</Link>
      </nav>
    </main>
  );
}
