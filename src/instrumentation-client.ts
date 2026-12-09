import { analyticsEnvironment, POSTHOG_PROXY_PATH, POSTHOG_UI_HOST, posthogKey } from "@/lib/analytics/config";
import { readCookie } from "@/lib/analytics/cookies";
import { setPostHog } from "@/lib/analytics/track";

// Visiting any page with ?internal=1 marks this browser as ours, so our own
// test runs can be filtered out of PostHog. ?internal=0 clears it.
const INTERNAL_COOKIE = "hl_internal";
const INTERNAL_PARAM = "internal";
const YEAR_SEC = 31_536_000;

function readInternalFlag(): boolean {
  const url = new URL(window.location.href);
  const requested = url.searchParams.get(INTERNAL_PARAM);
  if (requested === "1" || requested === "0") {
    const secure = url.protocol === "https:" ? "; secure" : "";
    document.cookie =
      requested === "1"
        ? `${INTERNAL_COOKIE}=1; path=/; max-age=${YEAR_SEC}; samesite=lax${secure}`
        : `${INTERNAL_COOKIE}=; path=/; max-age=0; samesite=lax${secure}`;
    url.searchParams.delete(INTERNAL_PARAM);
    window.history.replaceState(window.history.state, "", url);
  }
  return readCookie(document.cookie, INTERNAL_COOKIE) === "1";
}

const key = posthogKey();
if (key) {
  import("posthog-js")
    .then(({ default: posthog }) => {
      const internal = readInternalFlag();
      posthog.init(key, {
        api_host: POSTHOG_PROXY_PATH,
        ui_host: POSTHOG_UI_HOST,
        defaults: "2026-08-30",
        person_profiles: "always",
        capture_pageleave: true,
        session_recording: { maskAllInputs: true },
      });
      posthog.register({ environment: analyticsEnvironment(), site: "hardinglabs.io" });
      if (internal) posthog.setInternalOrTestUser();
      setPostHog(posthog);
    })
    .catch(() => {});
}
