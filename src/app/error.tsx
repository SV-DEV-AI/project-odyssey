"use client";

import { useEffect } from "react";
import { ActionButton } from "@/components/common/ActionButton";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Odyssey Route Error]", error);
  }, [error]);

  return (
    <section
      aria-labelledby="error-heading"
      className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center"
    >
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400">
        System Recovery
      </p>
      <h1 id="error-heading" className="mt-3 font-display text-4xl font-semibold text-ink-primary">
        Something went wrong
      </h1>
      <p className="mt-3 text-sm text-ink-secondary">
        An unexpected runtime error occurred. You can retry loading the interface.
      </p>
      <div className="mt-6">
        <ActionButton variant="primary" onClick={reset}>
          Retry Interface
        </ActionButton>
      </div>
    </section>
  );
}
