import type { StoredBlueprint } from "@/lib/thirty/schema";

const seconds = (ms: number) => `${(ms / 1000).toFixed(1)}s`;

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 text-xs uppercase tracking-[0.16em] text-slate-200/45">{children}</p>;
}

function PageList({ pages }: { pages: StoredBlueprint["source"]["pages"] }) {
  if (pages.length === 0) return <p className="text-slate-200/55">No pages were fetched.</p>;
  return (
    <ul className="space-y-1">
      {pages.map((page) => (
        <li key={page.url} className="break-all">
          <a
            href={page.url}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="text-slate-100/85 underline decoration-white/20 underline-offset-2 hover:decoration-teal-300"
          >
            {page.title || page.url}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function RunReceipt({ blueprint }: { blueprint: StoredBlueprint }) {
  const { receipt, source } = blueprint;

  if (!receipt) {
    return (
      <div className="grid gap-6 text-sm md:grid-cols-2">
        <div className="space-y-2">
          <p className="font-semibold text-white">Hand-drafted example</p>
          <p className="leading-relaxed text-slate-200/60">
            Written by hand from the company&apos;s public pages to show the standard a live run is held to. There is
            no run time, token count, or cost to report.
          </p>
        </div>
        <div>
          <Label>Pages read</Label>
          <PageList pages={source.pages} />
        </div>
      </div>
    );
  }

  const stats: Array<[string, string]> = [
    ["Total time", seconds(receipt.totalMs)],
    ["Tokens", `${receipt.tokens.input.toLocaleString("en-US")} in · ${receipt.tokens.output.toLocaleString("en-US")} out`],
    ["Model cost", `$${receipt.estCostUsd.toFixed(4)}`],
    ...(receipt.webSearches > 0 ? [["Web searches", String(receipt.webSearches)] as [string, string]] : []),
  ];
  const models = [
    `research: ${receipt.models.research}`,
    `blueprint: ${receipt.models.blueprint}`,
    receipt.models.search ? `search: ${receipt.models.search}` : null,
  ].filter(Boolean);

  return (
    <div className="space-y-8 text-sm">
      <dl
        className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] [&>*:last-child:nth-child(odd)]:col-span-2 sm:[&>*:last-child:nth-child(odd)]:col-span-1 ${
          stats.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"
        }`}
      >
        {stats.map(([label, value]) => (
          <div key={label} className="bg-[#0a0e0d] px-4 py-4">
            <dt className="text-xs uppercase tracking-[0.16em] text-slate-200/45">{label}</dt>
            <dd className="mt-1.5 font-serif text-2xl tabular-nums text-teal-300">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label>Steps</Label>
          <ol className="space-y-1">
            {receipt.steps.map((step, i) => (
              <li key={`${step.id}-${i}`} className="flex justify-between gap-4">
                <span className="min-w-0 text-slate-100/85">{step.label}</span>
                <span className="shrink-0 font-mono text-xs tabular-nums text-slate-200/50">{seconds(step.ms)}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-slate-200/45">Models: {models.join(", ")}</p>
        </div>
        <div>
          <Label>Pages read</Label>
          <PageList pages={source.pages} />
        </div>
      </div>
    </div>
  );
}
