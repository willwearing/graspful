import { createServerClient } from "@supabase/ssr";
import { createSessionCookieAdapter } from "@graspful/creator-ui/session-cookies";
import { NextResponse, type NextRequest } from "next/server";
import { resolveBrand } from "@/lib/brand/resolve";
import { lookupBrandDomain } from "@/lib/brand/resolve-db";
import {
  decideRoute,
  getHostSurface,
  getRequestHost,
  isPlatformSubdomain,
  routeNeedsSession,
  type RoutingContext,
} from "@/lib/hosts";
import { markdownPagePath, prefersMarkdown } from "@/lib/public-markdown";
import { isProbePath } from "@/lib/probe-paths";

/** A few bytes instead of a rendered page, for scanners and unknown hosts. */
function notFound() {
  return new NextResponse("Not Found", {
    status: 404,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}

export async function proxy(request: NextRequest) {
  try {
    const hostname = getRequestHost(request.headers);
    const surface = getHostSurface(hostname);
    const cookieHeader = request.headers.get("cookie");
    const pathname = request.nextUrl.pathname;

    if (isProbePath(pathname)) {
      return notFound();
    }

    // Wildcard DNS sends every *.graspful.ai name here. Only serve the ones
    // that belong to an academy. A backend outage returns "unknown", not
    // "missing", so real academies keep working.
    if (
      surface === "academy" &&
      isPlatformSubdomain(hostname) &&
      (await lookupBrandDomain(hostname)) === "missing"
    ) {
      return notFound();
    }

    const markdownPath = surface === "platform" || surface === "local"
      ? markdownPagePath(pathname)
      : undefined;

    if (
      markdownPath &&
      (request.method === "GET" || request.method === "HEAD") &&
      request.headers.get("rsc") !== "1" &&
      (pathname.endsWith(".md") || prefersMarkdown(request.headers.get("accept")))
    ) {
      const destination = request.nextUrl.clone();
      destination.pathname = `/api/public-markdown${markdownPath === "/" ? "" : markdownPath}`;
      destination.search = "";
      return NextResponse.rewrite(destination);
    }

    const brandId = surface === "local" ? (await resolveBrand(hostname, cookieHeader)).id : undefined;
    const routing: RoutingContext = { brandId, currentUrl: request.nextUrl, surface };

    if (!routeNeedsSession(pathname, routing)) {
      const decision = decideRoute(pathname, false, routing);
      if (decision.action === "redirect") {
        return NextResponse.redirect(new URL(decision.to, request.url));
      }

      return NextResponse.next();
    }

    const sessionCookies = createSessionCookieAdapter(request);

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return sessionCookies.response;
    }

    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: sessionCookies.cookies,
    });

    // getClaims verifies the JWT against the project's cached signing keys,
    // and refreshes an expired session, without a round trip to Supabase Auth.
    const { data } = await supabase.auth.getClaims();
    const signedIn = Boolean(data?.claims?.sub);

    const decision = decideRoute(pathname, signedIn, routing);
    if (decision.action === "redirect") {
      return sessionCookies.redirect(new URL(decision.to, request.url));
    }

    return sessionCookies.response;
  } catch (error) {
    console.error("[proxy] Error:", error);
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|manifest\\.json|images|icon|api|ingest|sitemap\\.xml|robots\\.txt|llms\\.txt|llms-full\\.txt|agents\\.md$|openapi\\.json$|BingSiteAuth\\.xml).*)",
  ],
};
