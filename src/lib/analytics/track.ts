import type { PostHog } from "posthog-js";
import { track as vercelTrack } from "@vercel/analytics";

export type TrackProps = Record<string, string | number | boolean | null>;

const MAX_PENDING = 20;
let posthog: PostHog | null = null;
const pending: Array<[string, TrackProps | undefined]> = [];

export function setPostHog(instance: PostHog): void {
  posthog = instance;
  for (const [name, props] of pending.splice(0)) capture(name, props);
}

function capture(name: string, props?: TrackProps): void {
  try {
    posthog?.capture(name, props);
  } catch {}
}

export function track(name: string, props?: TrackProps): void {
  if (posthog) capture(name, props);
  else if (pending.length < MAX_PENDING) pending.push([name, props]);
  try {
    vercelTrack(name, props);
  } catch {}
}

export function analyticsIds(): { ph_id?: string; ph_session?: string } {
  if (!posthog) return {};
  try {
    return { ph_id: posthog.get_distinct_id(), ph_session: posthog.get_session_id() };
  } catch {
    return {};
  }
}

export type CallCtaSource = "blueprint" | "error" | "header" | "hero" | "home" | "tool" | "services" | "contact";

export function trackCallCta(from: CallCtaSource): void {
  track("blueprint_cta_call", { from });
}
