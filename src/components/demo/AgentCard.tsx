import { getCatalogEntry } from "@/lib/thirty/projectCatalog";
import type { AgentValue, NormalizedAgent } from "@/lib/thirty/schema";
import { LockIcon, slugify } from "./OrgChart";

const VALUE_KIND_LABELS: Record<AgentValue["kind"], string> = {
  saves_time: "Saves time",
  cuts_cost: "Cuts cost",
  grows_revenue: "Grows revenue",
};

const PRODUCT_SITES: Record<string, string> = {
  stagesnap: "https://stagesnap.xyz",
  vibecation: "https://vibecation.xyz",
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.16em] text-teal-300/80">{label}</dt>
      <dd className="mt-1.5 text-sm leading-relaxed text-slate-100/85">{children}</dd>
    </div>
  );
}

type AgentCardProps = { agent: NormalizedAgent; index: number; isFirstBuild: boolean };

export default function AgentCard({ agent, index, isFirstBuild }: AgentCardProps) {
  const { value } = agent;
  const pattern = agent.relatedProject === "none" ? null : getCatalogEntry(agent.relatedProject);
  const patternHref = pattern ? PRODUCT_SITES[agent.relatedProject] : undefined;

  return (
    <article
      id={`agent-${slugify(agent.name)}`}
      aria-labelledby={`agent-${index}-name`}
      className="flex h-full scroll-mt-24 flex-col gap-5 rounded-2xl border border-white/[0.08] bg-[#0a0e0d] p-6 sm:p-8"
    >
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-serif text-2xl text-teal-300/70">0{index + 1}</span>
          {isFirstBuild ? (
            <span className="rounded-full border border-teal-300/40 bg-teal-300/10 px-2.5 py-0.5 text-xs font-semibold text-teal-100">
              Build this one first
            </span>
          ) : null}
        </div>
        <h3 id={`agent-${index}-name`} className="text-lg font-semibold [overflow-wrap:anywhere]">
          {agent.name}
        </h3>
        <p className="text-sm leading-relaxed text-slate-200/70">{agent.role}</p>
        {value ? (
          <div className="border-l-2 border-teal-300/70 pl-3">
            <span className="text-xs uppercase tracking-[0.16em] text-teal-200">{VALUE_KIND_LABELS[value.kind]}</span>
            <p className="mt-1.5 text-base font-medium leading-snug text-slate-50">{agent.impact}</p>
          </div>
        ) : null}
      </header>

      <dl className="space-y-4 border-t border-white/[0.06] pt-5">
        {value ? (
          <>
            <Field label="Who it helps">{value.who}</Field>
            <Field label="How this gets done today">{value.today}</Field>
            <Field label="How to size the payoff">{value.sizing}</Field>
          </>
        ) : null}
        <Field label="Trigger">{agent.trigger}</Field>
        {agent.does.length > 0 ? (
          <Field label="What it does">
            <ul className="space-y-1.5">
              {agent.does.map((step) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-300" />
                  {step}
                </li>
              ))}
            </ul>
          </Field>
        ) : null}
        {agent.tools.length > 0 ? (
          <Field label="Tools">
            <ul className="space-y-1.5">
              {agent.tools.map((tool) => (
                <li key={`${tool.name}-${tool.system}`} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span
                    className={`rounded border px-1.5 font-mono text-[11px] uppercase ${
                      tool.access === "write"
                        ? "border-amber-400/50 text-amber-300"
                        : "border-white/15 text-slate-200/60"
                    }`}
                  >
                    {tool.access}
                  </span>
                  <span>{tool.name}</span>
                  {tool.system ? <span className="text-slate-200/50">in {tool.system}</span> : null}
                </li>
              ))}
            </ul>
          </Field>
        ) : null}
        <Field label="Human approval">
          <span className="flex gap-2">
            {agent.humanGate.required ? <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" /> : null}
            <span>
              <span className="font-medium text-slate-50">
                {agent.humanGate.required ? "Needs approval. " : "Runs unattended. "}
              </span>
              {agent.humanGate.detail}
            </span>
          </span>
        </Field>
        {agent.evidence ? <Field label="Why this one">{agent.evidence}</Field> : null}
        {value ? null : <Field label="Expected impact">{agent.impact}</Field>}
      </dl>

      {pattern ? (
        <p className="mt-auto border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-slate-200/55">
          We have shipped this pattern:{" "}
          {patternHref ? (
            <a href={patternHref} target="_blank" rel="noreferrer" className="font-semibold text-teal-300 hover:text-teal-200">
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
}
