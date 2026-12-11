import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import { apiGetPublic, apiGetWithKey } from "./helpers/api-auth";
import { waitForEmailLink } from "./helpers/mail";

const backend = process.env.NEXT_PUBLIC_BACKEND_URL;

test("terminal sign-up verifies email and returns a scoped API key without a browser", async ({ request }) => {
  const data = {
    email: `e2e-terminal-${randomUUID()}@test.example.com`,
    password: "TerminalFlow9!Test",
  };

  const invalid = await request.post("/api/auth/signup", { data: { email: data.email } });
  expect(invalid.status()).toBe(400);

  const signup = await request.post("/api/auth/signup", { data });
  expect(signup.status()).toBe(202);
  expect(signup.headers()["cache-control"]).toBe("no-store");
  expect(await signup.json()).toEqual({ message: "Check your inbox for a confirmation email." });

  const unconfirmed = await request.post(`${backend}/auth/login`, { data });
  expect(unconfirmed.status()).toBe(401);

  const { url } = await waitForEmailLink(data.email, /confirm/i);
  const confirmed = await request.get(url, { maxRedirects: 0 });
  expect(confirmed.status()).toBe(307);
  expect(new URL(confirmed.headers().location).pathname).toBe("/docs/quickstart");

  const login = await request.post(`${backend}/auth/login`, { data });
  expect(login.status()).toBe(200);
  const { apiKey, orgSlug } = await login.json();
  expect(apiKey).toMatch(/^gsk_/);
  expect(orgSlug).toBeTruthy();

  const courses = `/orgs/${orgSlug}/courses`;
  expect(await apiGetWithKey(request, courses, apiKey)).toEqual({ status: 200, body: [] });
  expect(await apiGetPublic(request, courses)).toMatchObject({
    status: 401,
    body: { statusCode: 401, message: expect.any(String) },
  });
  expect(await apiGetWithKey(request, "/orgs/graspful/courses", apiKey)).toMatchObject({
    status: 403,
    body: { statusCode: 403, message: expect.any(String) },
  });
});
