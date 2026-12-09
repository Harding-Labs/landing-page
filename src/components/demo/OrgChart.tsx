import type { CSSProperties } from "react";
import type { NormalizedAgent } from "@/lib/thirty/schema";

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function LockIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="3" y="7" width="10" height="7" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 015 0v2" strokeLinecap="round" />
    </svg>
  );
}

export default function OrgChart({ agents, companyName }: { agents: NormalizedAgent[]; companyName: string }) {
  const gated = agents.filter((agent) => agent.humanGate.required).length;
  return (
    <figure aria-label={`Agent team for ${companyName}`} className="org-chart">
      <div className="flex md:justify-center">
        <div className="rounded-xl border border-teal-300/40 bg-teal-300/10 px-4 py-2.5 text-sm">
          <p className="font-semibold text-white">Your team</p>
          <p className="text-xs text-slate-200/60">Approves every gated action</p>
        </div>
      </div>
      <div className="org-chart__stem" aria-hidden="true" />
      <ol className="org-chart__agents mt-3 md:mt-0" style={{ "--org-cols": agents.length } as CSSProperties}>
        {agents.map((agent) => (
          <li key={agent.name} className="org-chart__agent">
            {agent.humanGate.required ? (
              <span
                className="org-chart__gate inline-flex h-5 w-5 items-center justify-center rounded-full border border-amber-400/70 bg-background text-amber-300"
                title="Needs human approval"
              >
                <LockIcon />
              </span>
            ) : null}
            <a
              href={`#agent-${slugify(agent.name)}`}
              className="block h-full rounded-xl border border-white/[0.08] bg-[#0a0e0d] px-3 py-2.5 transition-colors hover:border-teal-300/40"
            >
              <p className="text-sm font-semibold text-white [overflow-wrap:anywhere]">{agent.name}</p>
              <p className="mt-0.5 text-xs text-slate-200/55">
                {agent.humanGate.required ? "Human approval gate" : "Runs unattended"}
              </p>
            </a>
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-xs text-slate-200/50">
        {gated} of {agents.length} agents need a person&apos;s approval before they act.
      </figcaption>
    </figure>
  );
}
