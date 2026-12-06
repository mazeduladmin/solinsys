"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Logo } from "@/components/logo";

/** Route error boundary — keeps a failed render recoverable for the visitor. */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[solinsys] render error:", error);
  }, [error]);

  return (
    <section className="grid-lines-dark flex min-h-[100svh] items-center justify-center bg-navy px-6 pt-24 text-white">
      <div className="w-full max-w-lg text-center">
        <div className="flex justify-center">
          <Logo variant="light" />
        </div>

        <span className="mt-12 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white/6 text-amber-300">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </span>

        <h1 className="display-title mt-6 text-white">
          Something interrupted the system.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-white/60">
          An unexpected error occurred while rendering this page. You can try again, or head
          back to the homepage.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button type="button" onClick={reset} className="btn btn-primary group">
            <RotateCcw className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-180" />
            Try Again
          </button>
          <Link href="/" className="btn btn-ghost-dark">
            Back to Home
          </Link>
        </div>

        {error.digest && (
          <p className="mt-8 font-mono text-[0.7rem] text-white/30">
            Reference: {error.digest}
          </p>
        )}
      </div>
    </section>
  );
}
