"use client";

import { useEffect, useRef } from "react";
import { getCatalogEntry } from "@/lib/thirty/projectCatalog";
import type { AgentValue, StoredBlueprint } from "@/lib/thirty/schema";
import { BOOKING_URL, CONTACT_EMAIL, ctaPrimary, ctaSecondary, EMAIL_URL } from "@/lib/site";
import { RUN_PROMISE } from "./runModel";
import { useBlueprintDemo } from "./useBlueprintDemo";

const EXAMPLES = [
  { slug: "example-allbirds", name: "Allbirds", label: "direct-to-consumer apparel" },
  { slug: "example-linear", name: "Linear", label: "B2B software" },
  { slug: "example-sweetgreen", name: "sweetgreen", label: "multi-location restaurants" },
] as const;

const PRODUCT_SITES: Record<string, string> = {
  stagesnap: "https://stagesnap.xyz",
  vibecation: "https://vibecation.xyz",
};

function ArrowUpRight() {
  return (
    <svg
      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
    </svg>
  );
}

function valueKindLabel(kind: AgentValue["kind"]): string {
  switch (kind) {
    case "saves_time":
      return "Saves time";
    case "cuts_cost":
      return "Cuts cost";
    case "grows_revenue":
      return "Grows revenue";
    default: {
      const unreachable: never = kind;
      return unreachable;
    }
  }
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.16em] text-teal-300/80">{label}</dt>
      <dd className="mt-1.5 text-sm leading-relaxed text-slate-100/85">{children}</dd>
    </div>
  );
}

function BlueprintResult({ blueprint: stored }: { blueprint: StoredBlueprint }) {
  const { company, source, blueprint } = stored;
  const isExample = stored.kind === "example";
  const firstName = blueprint.firstBuild.agentName;
  const removal = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Remove blueprint ${stored.slug}`)}`;

  return (
    <div className="mt-12 space-y-10">
      <p className="max-w-3xl rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-slate-200/70">
        {isExample
          ? `Hand-drafted example, not a live run. Not affiliated with or endorsed by ${company.name}.`
          : `Drafted automatically from ${source.host}'s public website. A person has not reviewed it, and it is not affiliated with or endorsed by the company.`}
        {source.method === "search"
          ? " Based on web search, because the site did not load for our bot."
          : null}
      </p>

      <div className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-teal-300/90">Agent blueprint for</p>
        <h3 className="text-balance text-3xl font-medium sm:text-4xl">{company.name}</h3>
        <p className="text-sm text-slate-200/50">{source.host}</p>
        <p className="text-pretty text-xl leading-snug text-slate-100/90 sm:text-2xl">{blueprint.headline}</p>
      </div>

      <dl className="grid gap-6 border-y border-white/[0.06] py-8 sm:grid-cols-3">
        <Field label="What they do">{company.oneLiner || "Not stated on the site."}</Field>
        <Field label="What they sell">
          {company.offerings.length > 0 ? company.offerings.join(", ") : "Not stated on the site."}
        </Field>
        <Field label="Who buys it">{company.customers || "Not stated on the site."}</Field>
      </dl>

      <div className="max-w-3xl space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-teal-300/90">Build this one first</p>
        <h3 className="text-2xl font-medium">{firstName}</h3>
        {blueprint.firstBuild.why ? (
          <p className="text-pretty text-base leading-relaxed text-slate-200/75">{blueprint.firstBuild.why}</p>
        ) : null}
        {blueprint.firstBuild.scope.length > 0 ? (
          <ul className="space-y-2 pt-1 text-sm text-slate-100/85">
            {blueprint.firstBuild.scope.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-300" />
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {blueprint.agents.map((agent, index) => {
          const pattern = agent.relatedProject === "none" ? null : getCatalogEntry(agent.relatedProject);
          const patternHref = pattern ? PRODUCT_SITES[agent.relatedProject] : undefined;
          return (
            <article
              key={agent.name}
              className="flex h-full flex-col gap-5 rounded-2xl border border-white/[0.08] bg-[#0a0e0d] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-serif text-2xl text-teal-300/70">0{index + 1}</span>
                {agent.name === firstName ? (
                  <span className="rounded-full border border-teal-300/40 bg-teal-300/10 px-2.5 py-0.5 text-xs font-semibold text-teal-100">
                    Build this one first
                  </span>
                ) : null}
                {agent.value ? (
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-200/45">
                    {valueKindLabel(agent.value.kind)}
                  </span>
                ) : null}
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-semibold">{agent.name}</h4>
                <p className="text-sm leading-relaxed text-slate-200/70">{agent.role}</p>
                {agent.impact ? <p className="text-sm leading-relaxed text-slate-100/90">{agent.impact}</p> : null}
              </div>
              <dl className="mt-auto space-y-4 border-t border-white/[0.06] pt-5">
                {agent.value ? (
                  <>
                    <Field label="Who it helps">{agent.value.who}</Field>
                    <Field label="How this gets done today">{agent.value.today}</Field>
                    <Field label="How to size the payoff">{agent.value.sizing}</Field>
                  </>
                ) : null}
                <Field label="Human approval">
                  <span className="font-medium text-slate-50">
                    {agent.humanGate.required ? "Needs approval. " : "Runs unattended. "}
                  </span>
                  {agent.humanGate.detail}
                </Field>
              </dl>
              {pattern ? (
                <p className="text-sm leading-relaxed text-slate-200/55">
                  We have shipped this pattern:{" "}
                  {patternHref ? (
                    <a
                      href={patternHref}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-teal-300 hover:text-teal-200"
                    >
                      {pattern.projectName}
                    </a>
                  ) : (
                    <span className="text-slate-100/80">{pattern.projectName}</span>
                  )}
                  . {pattern.relevance}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>

      {blueprint.nonObvious ? (
        <div className="max-w-3xl space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-teal-300/90">Easy to miss</p>
          <p className="text-pretty text-base leading-relaxed text-slate-100/85">{blueprint.nonObvious}</p>
        </div>
      ) : null}

      {blueprint.caveats.length > 0 ? (
        <div className="max-w-3xl space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-200/45">Caveats</p>
          <ul className="space-y-2 text-sm text-slate-200/60">
            {blueprint.caveats.map((caveat) => (
              <li key={caveat} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/30" />
                {caveat}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-teal-400/[0.12] via-transparent to-transparent px-8 py-12 sm:px-12">
        <div className="max-w-2xl space-y-5">
          <h3 className="text-balance text-2xl font-medium leading-tight sm:text-3xl">
            {isExample ? "Want a blueprint like this for your company?" : `Want ${firstName} built?`}
          </h3>
          <p className="text-pretty text-base leading-relaxed text-slate-200/75">
            {isExample
              ? "Book a free 15-minute assessment. We will find the first agent worth building for your team."
              : `Book a free 15-minute assessment and we will talk through building ${firstName} first.`}
          </p>
          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <a className={ctaPrimary} href={BOOKING_URL} target="_blank" rel="noreferrer">
              Book a free 15-minute assessment
              <ArrowUpRight />
            </a>
            <a className={ctaSecondary} href={EMAIL_URL}>
              Prefer email? Write to Davin
            </a>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-200/45">
        Is this your company and you want it taken down?{" "}
        <a href={removal} className="underline underline-offset-2 hover:text-white">
          Email Davin.
        </a>
      </p>
    </div>
  );
}

export default function BlueprintDemo() {
  const demo = useBlueprintDemo();
  const resultRef = useRef<HTMLDivElement>(null);
  const { error, next } = demo;
  const showActions = error && (error.code === "lost" || next.includes("retry") || next.includes("book_call"));

  useEffect(() => {
    if (!demo.blueprint) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resultRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [demo.blueprint]);

  return (
    <div className="mt-8">
      <form method="post" action="/api/blueprint" onSubmit={demo.onSubmit} noValidate={demo.hydrated}>
        <label htmlFor="blueprint-url" className="sr-only">
          Your company&apos;s website
        </label>
        <div className="flex max-w-3xl flex-col gap-3 sm:flex-row">
          <input
            id="blueprint-url"
            name="url"
            type="text"
            inputMode="url"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            maxLength={2048}
            required
            placeholder="yourcompany.com"
            autoComplete="url"
            value={demo.url}
            onChange={(event) => demo.setUrl(event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "blueprint-error" : "blueprint-help"}
            disabled={demo.busy}
            className={`h-12 w-full min-w-0 rounded-full border bg-white/[0.03] px-5 text-base text-white placeholder:text-slate-200/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300/70 sm:flex-1 ${
              error ? "border-red-400/60" : "border-white/15"
            }`}
          />
          <button type="submit" className={`${ctaPrimary} h-12 shrink-0`} disabled={demo.busy}>
            Draft my blueprint
            <ArrowUpRight />
          </button>
        </div>
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Confirm website
            <input type="text" name="website_confirm" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>
      </form>

      {error ? (
        <div
          id="blueprint-error"
          role="alert"
          className="mt-4 max-w-3xl rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm"
        >
          <p className="text-slate-50">{error.message}</p>
          {demo.retryNote ? <p className="mt-1 text-slate-200/70">{demo.retryNote}</p> : null}
          {showActions ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {error.code === "lost" || next.includes("retry") ? (
                <button type="button" onClick={demo.retry} className={ctaSecondary}>
                  {error.code === "lost" ? "Check again" : "Try again"}
                </button>
              ) : null}
              {next.includes("book_call") ? (
                <a className={ctaPrimary} href={BOOKING_URL} target="_blank" rel="noreferrer">
                  Book a free 15-minute assessment
                  <ArrowUpRight />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : (
        <p id="blueprint-help" className="mt-3 max-w-3xl text-sm text-slate-200/55">
          {demo.statusLine ?? RUN_PROMISE}
          {demo.busy && demo.elapsedMs > 0 ? ` ${Math.round(demo.elapsedMs / 1000)}s` : null}
          {demo.slow ? " Taking a little longer than usual." : null}
        </p>
      )}

      {demo.steps.length > 0 && demo.phase !== "ready" ? (
        <ol className="mt-6 max-w-3xl space-y-3" aria-label="Blueprint progress">
          {demo.steps.map((step) => (
            <li key={step.id} className="text-sm">
              <p
                className={
                  step.status === "active"
                    ? "font-semibold text-teal-200"
                    : step.status === "failed"
                      ? "text-red-300"
                      : step.status === "done"
                        ? "text-slate-100/80"
                        : "text-slate-200/40"
                }
              >
                {step.label}
                {step.status === "skipped" ? " (skipped)" : null}
              </p>
              {step.details.length > 0 ? (
                <p className="mt-0.5 text-slate-200/50">{step.details.join(" · ")}</p>
              ) : null}
            </li>
          ))}
        </ol>
      ) : null}

      {demo.phase === "running" || demo.phase === "submitting" ? (
        <button type="button" onClick={demo.reset} className="mt-4 text-sm font-semibold text-slate-200/60 hover:text-white">
          Cancel
        </button>
      ) : null}

      <div className="mt-8 max-w-3xl">
        <p className="text-sm text-slate-200/60">
          {demo.offersExamples
            ? "Open a hand-drafted example instead. These are not live output."
            : "Or open a hand-drafted example. These are not live output."}
        </p>
        <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap" aria-label="Hand-drafted example blueprints">
          {EXAMPLES.map((example) => (
            <li key={example.slug}>
              <button
                type="button"
                disabled={demo.busy}
                onClick={() => void demo.openSlug(example.slug)}
                className="inline-flex items-baseline gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-left text-sm transition hover:border-teal-300/40 hover:bg-white/[0.05] disabled:opacity-50"
              >
                <span className="text-[10px] uppercase tracking-[0.16em] text-teal-300/80">Example</span>
                <span className="font-semibold text-white">{example.name}</span>
                <span className="text-slate-200/45">{example.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {demo.blueprint ? (
        <div ref={resultRef} className="scroll-mt-24">
          <div className="mt-10 flex items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-200/45">
              {demo.blueprint.kind === "example" ? "Example blueprint" : `Blueprint for ${demo.host || demo.blueprint.source.host}`}
            </p>
            <button type="button" onClick={demo.reset} className="text-sm font-semibold text-teal-300 hover:text-teal-200">
              Draft another
            </button>
          </div>
          <BlueprintResult blueprint={demo.blueprint} />
        </div>
      ) : null}
    </div>
  );
}
