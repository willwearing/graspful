import { createClient } from "@supabase/supabase-js";
import type { NextRequest } from "next/server";
import { getHostSurface, getPlatformHost, getRequestHost, isLocalHost } from "@/lib/hosts";

function json(body: object, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const surface = getHostSurface(getRequestHost(request.headers));
  const isLocal = surface === "local" && isLocalHost(request.nextUrl.hostname);
  if (surface !== "platform" && !isLocal) {
    return json({ message: "Not found" }, 404);
  }

  const type = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (type !== "application/json") {
    return json({ message: "Use Content-Type: application/json." }, 400);
  }

  const input = await request.json().catch(() => null);
  if (
    typeof input?.email !== "string" || !input.email.trim() || input.email.length > 254 ||
    typeof input?.password !== "string" || input.password.length < 8
  ) {
    return json({ message: "Supply an email and a password of at least 8 characters." }, 400);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return json({ message: "Sign-up temporarily unavailable." }, 503);
  }

  const origin = isLocal ? request.nextUrl.origin : `https://${getPlatformHost()}`;
  const confirmation = new URL("/auth/confirm", origin);
  confirmation.searchParams.set("next", "/docs/quickstart");
  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  const { error } = await supabase.auth.signUp({
    email: input.email.trim(),
    password: input.password,
    options: { emailRedirectTo: confirmation.toString() },
  });

  if (error?.status === 429) {
    return json({ message: "Too many sign-up requests. Try again later." }, 429);
  }
  // Give the same result for a new address and an existing account.
  if (error && error.code !== "user_already_exists" && error.code !== "email_exists") {
    return error.status && error.status < 500
      ? json({ message: "Sign-up rejected. Check your email and password." }, 422)
      : json({ message: "Sign-up temporarily unavailable." }, 503);
  }
  return json({ message: "Check your inbox for a confirmation email." }, 202);
}
