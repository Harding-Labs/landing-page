"use client";

import Link from "next/link";
import { track } from "@/lib/analytics/track";
import { EXAMPLE_LINKS } from "@/lib/thirty/exampleLinks";

export default function ExampleLinks({ offered = false, className = "mt-6" }: { offered?: boolean; className?: string }) {
  return (
    <div className={`max-w-xl ${className}`}>
      <p className="text-sm text-slate-200/60">
        {offered ? "Open a hand-drafted example instead:" : "Or open a hand-drafted example:"}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Hand-drafted example blueprints">
        {EXAMPLE_LINKS.map((example) => (
          <li key={example.slug}>
            <Link
              href={`/b/${example.slug}`}
              onClick={() => track("example_opened", { example: example.slug, via: "links" })}
              className={`inline-flex items-baseline gap-2 rounded-full border px-3.5 py-1.5 text-left text-sm backdrop-blur-sm transition hover:border-teal-300/40 hover:bg-white/[0.05] ${
                offered ? "border-teal-300/50 bg-teal-300/10" : "border-white/10 bg-background/60"
              }`}
            >
              <span className="font-semibold text-white">{example.name}</span>
              {example.label ? <span className="text-slate-200/45">{example.label}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
