import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/code-block";
import { DocPage } from "@/components/docs/doc-page";
import { DocSection } from "@/components/docs/doc-section";

export const metadata: Metadata = {
  title: "HTTP API",
  description: "OpenAPI specification and HTTP examples for the Graspful creator API.",
  alternates: { canonical: "https://graspful.ai/docs/api" },
};

export default function ApiDocsPage() {
  return (
    <DocPage title="HTTP API" description="Use HTTPS to list, import, review, and publish courses.">
      <p className="mt-4">
        <a className="text-primary underline" href="/openapi.json" type="application/json">
          OpenAPI specification (JSON)
        </a>
      </p>

      <DocSection title="Try a public request" headingId="public-request">
        <p className="text-muted-foreground">
          The public catalog returns a JSON array of brands with live academies. This request needs no account.
        </p>
        <CodeBlock language="bash">
          {`curl --fail-with-body https://api.graspful.ai/api/v1/brands/catalog/academies`}
        </CodeBlock>
      </DocSection>

      <DocSection title="List courses in your workspace" headingId="authentication">
        <p className="text-muted-foreground">
          Creator endpoints accept a bearer API key scoped to your workspace. Follow the{" "}
          <Link className="text-primary underline" href="/docs/quickstart#register">
            terminal sign-up and key instructions
          </Link>
          . Set <code>GRASPFUL_API_KEY</code> and <code>GRASPFUL_ORG</code> from the login response.
        </p>
        <CodeBlock language="bash">
          {`curl --fail-with-body \\
  -H "Authorization: Bearer $GRASPFUL_API_KEY" \\
  "https://api.graspful.ai/api/v1/orgs/$GRASPFUL_ORG/courses"`}
        </CodeBlock>
        <p className="text-muted-foreground">
          A new workspace returns <code>[]</code>. An invalid or missing key returns HTTP 401.
          A key scoped to a different workspace returns HTTP 403.
        </p>
      </DocSection>

      <DocSection title="Check publication results" headingId="publication">
        <p className="text-muted-foreground">
          A successful import can leave the course in draft. In the publish response,
          check that <code>published</code> is <code>true</code> before sharing the learner
          URL. If it is <code>false</code>, read <code>review.failures</code>, correct the
          course, and retry.
        </p>
      </DocSection>
    </DocPage>
  );
}
