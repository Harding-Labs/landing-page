"use client";

import { useEffect, useRef } from "react";
import ArrowUpRight from "@/components/ArrowUpRight";
import type { StoredBlueprint } from "@/lib/thirty/schema";
import { BOOKING_URL, CONTACT_EMAIL, ctaPrimary, ctaSecondary, EMAIL_URL } from "@/lib/site";
import AgentCard from "./AgentCard";
import { useBlueprintRun } from "./BlueprintProvider";
import CopyLinkButton from "./CopyLinkButton";
import OrgChart from "./OrgChart";
import RunReceipt from "./RunReceipt";

function draftedOn(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-white/[0.06] py-10">
      <h3 id={id} className="mb-6 text-xs uppercase tracking-[0.2em] text-teal-300/90">
        {title}
      </h3>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.16em] text-slate-200/45">{label}</dt>
      <dd className="mt-1.5 text-sm leading-relaxed text-slate-100/85">{children}</dd>
    </div>
  );
}

function BlueprintView({ blueprint: stored, onDraftAnother }: { blueprint: StoredBlueprint; onDraftAnother?: () => void }) {
  const { company, source, blueprint } = stored;
  const isExample = stored.kind === "example";
  const firstName = blueprint.firstBuild.agentName;
  const drafted = draftedOn(stored.createdAt);
  const removal = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Remove blueprint ${stored.slug}`)}`;

  return (
    <article className="[overflow-wrap:anywhere]">
      <header className="max-w-4xl space-y-4 pb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-teal-300/90">Agent blueprint for</p>
        <h2 className="text-balance text-4xl font-medium sm:text-5xl">{company.name}</h2>
        <p className="text-sm text-slate-200/50">
          {source.host}
          {drafted ? ` · Drafted ${drafted}` : null}
        </p>
        <p className="max-w-3xl rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-slate-200/70">
          {isExample
            ? `Hand-drafted example, not a live run. Not affiliated with or endorsed by ${company.name}.`
            : `Drafted automatically from ${source.host}'s public website. A person has not reviewed it, and it is not affiliated with or endorsed by the company.`}
          {source.method === "search" ? " Based on web search, because the site did not load for our bot." : null}
        </p>
        <p className="pt-2 text-pretty text-2xl font-medium leading-snug text-slate-50 sm:text-3xl">{blueprint.headline}</p>
      </header>

      <Section id="bp-read" title="What we read">
        <dl className="grid gap-6 sm:grid-cols-3">
          <Field label="What they do">{company.oneLiner || "Not stated on the site."}</Field>
          <Field label="What they sell">
            {company.offerings.length > 0 ? company.offerings.join(", ") : "Not stated on the site."}
          </Field>
          <Field label="Who buys it">{company.customers || "Not stated on the site."}</Field>
        </dl>
      </Section>

      <Section id="bp-team" title="The team">
        <OrgChart agents={blueprint.agents} companyName={company.name} />
      </Section>

      <Section id="bp-agents" title="The agents">
        <div className="grid gap-4 lg:grid-cols-2">
          {blueprint.agents.map((agent, index) => (
            <AgentCard key={agent.name} agent={agent} index={index} isFirstBuild={agent.name === firstName} />
          ))}
        </div>
      </Section>

      <Section id="bp-first" title="Build this one first">
        <div className="max-w-3xl space-y-3">
          <p className="text-2xl font-medium">{firstName}</p>
          {blueprint.firstBuild.why ? (
            <p className="text-pretty text-base leading-relaxed text-slate-200/75">{blueprint.firstBuild.why}</p>
          ) : null}
          {blueprint.firstBuild.scope.length > 0 ? (
            <>
              <p className="pt-2 text-sm font-semibold text-white">First version</p>
              <ul className="space-y-2 text-sm text-slate-100/85">
                {blueprint.firstBuild.scope.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </Section>

      {blueprint.nonObvious ? (
        <Section id="bp-not-obvious" title="Easy to miss">
          <p className="max-w-3xl text-pretty text-lg leading-relaxed text-slate-100/90">{blueprint.nonObvious}</p>
        </Section>
      ) : null}

      {blueprint.caveats.length > 0 ? (
        <Section id="bp-caveats" title="Caveats">
          <ul className="max-w-3xl space-y-2 text-sm text-slate-200/60">
            {blueprint.caveats.map((caveat) => (
              <li key={caveat} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/30" />
                {caveat}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <div className="relative my-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-teal-400/[0.12] via-transparent to-transparent px-8 py-12 sm:px-12">
        <div className="max-w-2xl space-y-5">
          <h3 className="text-balance text-2xl font-medium leading-tight sm:text-3xl">
            {isExample ? "Want a blueprint like this for your company?" : `Want ${firstName} built?`}
          </h3>
          <p className="text-pretty text-base leading-relaxed text-slate-200/75">
            {isExample
              ? "Book a free 15-minute assessment. We will find the first agent worth building for your team."
              : `Book a free 15-minute assessment and we will talk through building ${firstName} first.`}
          </p>
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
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

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start">
        <CopyLinkButton />
        {onDraftAnother ? (
          <button type="button" onClick={onDraftAnother} className={ctaSecondary}>
            Draft another
          </button>
        ) : null}
      </div>

      <Section id="bp-receipt" title="Run receipt">
        <RunReceipt blueprint={stored} />
      </Section>

      <p className="border-t border-white/[0.06] pt-6 text-xs text-slate-200/45">
        Is this your company and you want it taken down?{" "}
        <a href={removal} className="underline underline-offset-2 hover:text-white">
          Email Davin.
        </a>
      </p>
    </article>
  );
}

export default function BlueprintResults() {
  const run = useBlueprintRun();
  const ref = useRef<HTMLElement>(null);
  const { blueprint, reset } = run;

  useEffect(() => {
    if (!blueprint) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ref.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [blueprint]);

  if (!blueprint) return null;

  const draftAnother = reset
    ? () => {
        reset();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("top")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        window.setTimeout(() => document.getElementById("blueprint-url")?.focus({ preventScroll: true }), 400);
      }
    : undefined;

  return (
    <section ref={ref} id="demo" className="relative scroll-mt-20 border-t border-white/[0.06]">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
        <BlueprintView blueprint={blueprint} onDraftAnother={draftAnother} />
      </div>
    </section>
  );
}
