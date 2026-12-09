"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ctaPrimary, ctaSecondary } from "@/lib/site";

export default function BlueprintError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[thirty] blueprint page error", error.digest ?? error.message);
  }, [error]);

  return (
    <div className="dot-grid flex min-h-[100dvh] items-center bg-background text-foreground">
      <div className="mx-auto w-full max-w-2xl px-6 py-24">
        <h1 className="text-3xl font-medium sm:text-4xl">Blueprints are temporarily unavailable</h1>
        <p className="mt-4 text-slate-200/70">Something on our side is down. Try again in a moment.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={() => reset()} className={ctaPrimary}>
            Try again
          </button>
          <Link href="/" className={ctaSecondary}>
            Back to the homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
