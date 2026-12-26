import type { ReactNode } from "react";
import { BuildNextStep } from "@/components/docs/build-next-step";
import { cn } from "@/lib/utils";

interface DocPageProps {
  title: ReactNode;
  description: ReactNode;
  titleClassName?: string;
  /** Set on pages that already cover the quickstart and account steps. */
  hasOwnNextStep?: boolean;
  children: ReactNode;
}

export function DocPage({ title, description, titleClassName, hasOwnNextStep = false, children }: DocPageProps) {
  return (
    <div>
      <h1 className={cn("text-4xl font-bold tracking-[-0.04em] text-foreground", titleClassName)}>
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {description}
      </p>
      {children}
      {!hasOwnNextStep && <BuildNextStep />}
    </div>
  );
}
