"use client";

import { useSyncExternalStore } from "react";
import ArrowUpRight from "@/components/ArrowUpRight";
import { BOOKING_URL, ctaPrimary, ctaSecondary, EMAIL_URL } from "@/lib/site";
import BlueprintDrawing from "./BlueprintDrawing";
import { useBlueprintRun, type BlueprintRun } from "./BlueprintProvider";
import { RUN_PROMISE } from "./runModel";

const CHARS_TO_FULL_INK = 12;
const RESTING_INK = 0.14;

const noSubscribe = () => () => {};
const todayIso = () => new Date().toISOString().slice(0, 10);

export const EXAMPLES = [
  { slug: "example-allbirds", name: "Allbirds", label: "direct-to-consumer apparel" },
  { slug: "example-linear", name: "Linear", label: "B2B software" },
  { slug: "example-sweetgreen", name: "sweetgreen", label: "multi-location restaurants" },
] as const;

function UrlForm({ run }: { run: BlueprintRun }) {
  const { error } = run;
  return (
    <form method="post" action="/api/blueprint" onSubmit={run.onSubmit} noValidate={run.hydrated}>
      <label htmlFor="blueprint-url" className="sr-only">
        Your company&apos;s website
      </label>
      <div className="flex max-w-xl flex-col gap-3 sm:flex-row">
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
          value={run.url}
          onChange={(event) => run.setUrl(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "blueprint-error" : "blueprint-help"}
          disabled={run.busy}
          className={`h-12 w-full min-w-0 rounded-full border bg-background/70 px-5 text-base text-white backdrop-blur-sm placeholder:text-slate-200/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300/70 sm:flex-1 ${
            error ? "border-red-400/60" : "border-white/15"
          }`}
        />
        <button type="submit" className={`${ctaPrimary} h-12 shrink-0`} disabled={run.busy}>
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
  );
}

function RunError({ run }: { run: BlueprintRun }) {
  const { error, next } = run;
  if (!error) return null;
  const showActions = error.code === "lost" || next.includes("retry") || next.includes("book_call");
  return (
    <div id="blueprint-error" role="alert" className="mt-4 max-w-xl rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm">
      <p className="text-slate-50">{error.message}</p>
      {run.retryNote ? <p className="mt-1 text-slate-200/70">{run.retryNote}</p> : null}
      {showActions ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {error.code === "lost" || next.includes("retry") ? (
            <button type="button" onClick={run.retry} className={ctaSecondary}>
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
  );
}

function RunConsole({ run }: { run: BlueprintRun }) {
  const seconds = (run.elapsedMs / 1000).toFixed(1);
  return (
    <div className="max-w-xl rounded-2xl border border-white/10 bg-background/70 p-5 backdrop-blur-sm" aria-live="polite">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm font-semibold text-white">
          Drafting a blueprint for <span className="text-teal-200">{run.host}</span>
        </p>
        <p className="font-mono text-xs tabular-nums text-slate-200/55">{seconds}s</p>
      </div>
      <ol className="mt-4 space-y-3" aria-label="Blueprint progress">
        {run.steps.map((step) => (
          <li key={step.id} className="flex gap-3 text-sm">
            <span
              aria-hidden
              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                step.status === "active"
                  ? "animate-pulse-dot bg-teal-300"
                  : step.status === "done"
                    ? "bg-teal-300/60"
                    : step.status === "failed"
                      ? "bg-red-400"
                      : "bg-white/15"
              }`}
            />
            <div className="min-w-0">
              <p
                className={
                  step.status === "active"
                    ? "font-semibold text-teal-100"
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
                <p className="mt-0.5 truncate text-slate-200/50">{step.details.join(" · ")}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex items-center justify-between gap-4 text-xs text-slate-200/55">
        <span>{run.slow ? "Taking a little longer than usual." : RUN_PROMISE}</span>
        {run.phase === "running" || run.phase === "submitting" ? (
          <button type="button" onClick={run.reset} className="shrink-0 font-semibold text-slate-200/70 hover:text-white">
            Cancel
          </button>
        ) : null}
      </div>
    </div>
  );
}

function ExampleLinks({ run }: { run: BlueprintRun }) {
  return (
    <div className="mt-6 max-w-xl">
      <p className="text-sm text-slate-200/60">
        {run.offersExamples ? "Open a hand-drafted example instead:" : "Or open a hand-drafted example:"}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Hand-drafted example blueprints">
        {EXAMPLES.map((example) => (
          <li key={example.slug}>
            <button
              type="button"
              disabled={run.busy}
              onClick={() => void run.openSlug(example.slug)}
              className="inline-flex items-baseline gap-2 rounded-full border border-white/10 bg-background/60 px-3.5 py-1.5 text-left text-sm backdrop-blur-sm transition hover:border-teal-300/40 hover:bg-white/[0.05] disabled:opacity-50"
            >
              <span className="font-semibold text-white">{example.name}</span>
              <span className="text-slate-200/45">{example.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function drawingCaption(run: BlueprintRun, typed: number, progress: number): string {
  if (run.busy) return run.activeStep === "check" ? "Checking the drawing" : "Drafting";
  if (run.checked) return "Blueprint ready below";
  if (typed === 0) return "Type your website to start the drawing";
  return progress < 1 ? "Keep typing" : "Ready to draft";
}

export default function HeroBlueprint({ children }: { children: React.ReactNode }) {
  const run = useBlueprintRun();
  const today = useSyncExternalStore(noSubscribe, todayIso, () => "");

  const typed = run.url.trim().length;
  const progress =
    run.busy || run.checked ? 1 : Math.max(RESTING_INK, Math.min(1, typed / CHARS_TO_FULL_INK));

  return (
    <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
      <div className="pointer-events-auto min-w-0 space-y-7">
        {children}
        <div className="animate-fade-up" style={{ animationDelay: "0.4s" }}>
          {run.busy ? (
            <RunConsole run={run} />
          ) : (
            <>
              <UrlForm run={run} />
              {run.error ? (
                <RunError run={run} />
              ) : (
                <p id="blueprint-help" className="mt-3 max-w-xl text-sm text-slate-200/55">
                  {run.statusLine ?? RUN_PROMISE}
                </p>
              )}
              <ExampleLinks run={run} />
            </>
          )}
          <p className="mt-7 max-w-xl text-sm text-slate-200/55">
            Rather talk it through?{" "}
            <a className="font-semibold text-teal-300 hover:text-teal-200" href={BOOKING_URL} target="_blank" rel="noreferrer">
              Book a free 15-minute assessment
            </a>{" "}
            or{" "}
            <a className="font-semibold text-teal-300 hover:text-teal-200" href={EMAIL_URL}>
              email Davin
            </a>
            .
          </p>
        </div>
      </div>
      <div
        className={`animate-fade-up pointer-events-auto min-w-0 ${run.busy ? "hidden sm:block" : ""}`}
        style={{ animationDelay: "0.5s" }}
      >
        <div className="rounded-2xl border border-white/[0.06] bg-background/60 p-4 backdrop-blur-sm sm:p-6">
          <BlueprintDrawing run={run} progress={progress} today={today} />
        </div>
        <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-slate-200/45" aria-hidden="true">
          {drawingCaption(run, typed, progress)}
        </p>
      </div>
    </div>
  );
}
