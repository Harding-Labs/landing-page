import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import CalendlyEmbed from "./CalendlyEmbed";

export const metadata: Metadata = {
  title: "Book a free 15-minute assessment | Harding Labs",
  description:
    "Pick a time for a free 15-minute call. Tell us where your team's hours go, and we will point at the first agent worth building.",
  alternates: { canonical: "/call" },
};

export default function CallPage() {
  return (
    <SitePage>
      <div className="mx-auto max-w-2xl pt-16 sm:pt-20">
        <p className="text-xs uppercase tracking-[0.2em] text-teal-300/90">Free assessment</p>
        <h1 className="mt-3 text-balance text-4xl font-medium sm:text-5xl">Book a 15-minute call</h1>
        <p className="mt-4 text-pretty text-base leading-relaxed text-slate-200/70">
          Tell us where your team&apos;s hours go. We will point at the one process where an agent would pay off first,
          and tell you plainly if AI is not the right fix.
        </p>
      </div>
      <CalendlyEmbed />
    </SitePage>
  );
}
