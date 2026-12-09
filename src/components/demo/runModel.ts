import { MAX_AGENTS, STEP_ORDER, stepLabel, type RunEvent, type StepId } from "@/lib/thirty/events";

export type ConsoleStepStatus = "pending" | "active" | "done" | "skipped" | "failed";

export type ConsoleStep = {
  id: StepId;
  label: string;
  status: ConsoleStepStatus;
  details: string[];
};

export const SLOW_RUN_MS = 30_000;
export const RUN_PROMISE = "About 30 seconds. We read the public site and nothing else.";

export function looksLikeWebsite(raw: string): boolean {
  const s = raw.trim();
  if (!s || s.length > 2048) return false;
  return s.split(/\s+/).some((token) => /[^.\s]\.[^.\s]/.test(token));
}

export function displayHost(raw: string): string {
  let s = raw.trim().split(/\s+/).find((token) => token.includes(".")) ?? raw.trim();
  s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").replace(/^[^@/]*@/, "");
  s = s.split(/[/?#:]/)[0] ?? s;
  return s.toLowerCase().replace(/^www\./, "").replace(/[.,;:!?)]+$/, "") || "your site";
}

export function initialSteps(host: string): ConsoleStep[] {
  return STEP_ORDER.map((id) => ({ id, label: stepLabel(id, host), status: "pending", details: [] }));
}

export function applyRunEvent(prev: ConsoleStep[], event: RunEvent): ConsoleStep[] {
  const next = prev.map((step) => ({ ...step, details: [...step.details] }));
  const find = (id: StepId) => next.find((step) => step.id === id);
  switch (event.t) {
    case "step": {
      const step = find(event.id);
      if (!step) return prev;
      step.label = event.label;
      switch (event.status) {
        case "start":
          for (const earlier of next) {
            if (STEP_ORDER.indexOf(earlier.id) < STEP_ORDER.indexOf(event.id) && earlier.status === "pending") {
              earlier.status = "done";
            }
          }
          step.status = "active";
          break;
        case "done":
          step.status = "done";
          break;
        case "skip":
          step.status = "skipped";
          break;
        case "fail":
          step.status = "failed";
          break;
        default: {
          const unreachable: never = event.status;
          return unreachable;
        }
      }
      return next;
    }
    case "page": {
      const read = find("read");
      if (read && read.details.length < 4) read.details.push(event.title);
      return next;
    }
    case "company": {
      const research = find("research");
      if (research) research.details.push(event.oneLiner ? `${event.name}: ${event.oneLiner}` : event.name);
      return next;
    }
    case "note": {
      const target = next.find((step) => step.status === "active") ?? find("research");
      if (target) target.details.push(event.text);
      return next;
    }
    case "agent": {
      const design = find("design");
      if (design && !design.details.includes(event.name)) design.details.push(event.name);
      return next;
    }
    case "cached":
    case "done":
    case "error":
    case "ping":
      return prev;
    default: {
      const unreachable: never = event;
      return unreachable;
    }
  }
}

export const DEFAULT_AGENT_SLOTS = 4;

export type AgentSlot = { name?: string; state: "drafted" | "drafting" | "open" | "unused" };

export function agentSlots(
  agents: readonly string[],
  run: { showNames: boolean; designing: boolean; teamComplete: boolean }
): AgentSlot[] {
  const count = Math.min(MAX_AGENTS, Math.max(DEFAULT_AGENT_SLOTS, agents.length));
  return Array.from({ length: count }, (_, i): AgentSlot => {
    const name = run.showNames ? agents[i] : undefined;
    if (name) return { name, state: "drafted" };
    if (run.showNames && run.teamComplete) return { state: "unused" };
    if (run.designing && i === agents.length) return { state: "drafting" };
    return { state: "open" };
  });
}
