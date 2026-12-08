"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ERRORS, errorMessage, isErrorCode, type ErrorCode, type NextStep } from "@/lib/thirty/errors";
import type { RunEvent } from "@/lib/thirty/events";
import { isValidSlug } from "@/lib/thirty/slug";
import type { StoredBlueprint } from "@/lib/thirty/schema";
import {
  applyRunEvent,
  displayHost,
  initialSteps,
  looksLikeWebsite,
  SLOW_RUN_MS,
  type ConsoleStep,
} from "./runModel";

export type RunPhase = "idle" | "submitting" | "running" | "loading" | "ready" | "error";

type ClientErrorCode = ErrorCode | "lost" | "offline";

export type RunError = { code: ClientErrorCode; message: string; retryAfterSec?: number };

const CLIENT_ERRORS: Record<"lost" | "offline", { message: string; next: readonly NextStep[] }> = {
  lost: { message: "Lost the connection. The blueprint may still be finishing. Check again in a moment.", next: [] },
  offline: { message: "You appear to be offline.", next: ["retry"] },
};

const WATCHDOG_MS = 75_000;

function formatRetry(code: ClientErrorCode, seconds?: number): string | null {
  if (!seconds) return null;
  if (code === "too_fast") return `Try again in ${seconds} second${seconds === 1 ? "" : "s"}.`;
  if (code === "rate_limited") {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.max(1, Math.round((seconds % 3600) / 60));
    return hours > 0 ? `That resets in about ${hours} h ${minutes} min.` : `That resets in about ${minutes} min.`;
  }
  return null;
}

function isStoredBlueprint(value: unknown): value is StoredBlueprint {
  if (!value || typeof value !== "object") return false;
  const record = value as { slug?: unknown; company?: { name?: unknown }; blueprint?: { agents?: unknown } };
  return typeof record.slug === "string" && typeof record.company?.name === "string" && Array.isArray(record.blueprint?.agents);
}

function remember(slug: string | null) {
  const url = new URL(window.location.href);
  url.searchParams.delete("demo_error");
  if (slug) {
    url.searchParams.set("demo", slug);
    url.hash = "demo";
  } else {
    url.searchParams.delete("demo");
    if (url.hash === "#demo") url.hash = "";
  }
  window.history.replaceState(null, "", url);
}

async function fetchBlueprint(slug: string): Promise<StoredBlueprint> {
  const response = await fetch(`/api/blueprint/${slug}`, { headers: { Accept: "application/json" } });
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok || !isStoredBlueprint(data)) {
    throw new Error("blueprint missing");
  }
  return data;
}

export function useBlueprintDemo() {
  const [phase, setPhase] = useState<RunPhase>("idle");
  const [url, setUrl] = useState("");
  const [host, setHost] = useState("");
  const [steps, setSteps] = useState<ConsoleStep[]>([]);
  const [blueprint, setBlueprint] = useState<StoredBlueprint | null>(null);
  const [error, setError] = useState<RunError | null>(null);
  const [statusLine, setStatusLine] = useState<string | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const cancelledRef = useRef(false);
  const busyRef = useRef(false);
  const mountedRef = useRef(true);
  const startRef = useRef(0);

  useEffect(() => {
    mountedRef.current = true;
    setHydrated(true);
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, []);

  const showError = useCallback((err: RunError) => {
    if (!mountedRef.current) return;
    busyRef.current = false;
    setError(err);
    setPhase("error");
    setStatusLine(null);
  }, []);

  const openSlug = useCallback(
    async (slug: string) => {
      if (busyRef.current || !isValidSlug(slug)) return;
      busyRef.current = true;
      cancelledRef.current = false;
      setError(null);
      setSteps([]);
      setPhase("loading");
      setStatusLine(slug.startsWith("example-") ? "Opening the example." : "Opening the blueprint.");
      try {
        const next = await fetchBlueprint(slug);
        if (!mountedRef.current || cancelledRef.current) return;
        busyRef.current = false;
        setBlueprint(next);
        setPhase("ready");
        setStatusLine(null);
        remember(slug);
      } catch {
        if (!mountedRef.current || cancelledRef.current) return;
        showError({ code: "internal", message: errorMessage("internal") });
      }
    },
    [showError],
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("demo");
    const demoError = params.get("demo_error");
    if (slug && isValidSlug(slug)) {
      void openSlug(slug);
      return;
    }
    if (!demoError) return;
    const code = demoError.replace(/-/g, "_");
    if (isErrorCode(code)) showError({ code, message: errorMessage(code) });
  }, [openSlug, showError]);

  useEffect(() => {
    if (phase !== "running" && phase !== "submitting") return;
    const tick = () => setElapsedMs(Date.now() - startRef.current);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [phase]);

  const applyEvent = useCallback((event: RunEvent) => {
    setSteps((prev) => applyRunEvent(prev, event));
  }, []);

  const start = useCallback(
    async (rawUrl: string, honeypot = "") => {
      if (busyRef.current) return;
      if (!looksLikeWebsite(rawUrl)) {
        showError({ code: "invalid_url", message: errorMessage("invalid_url") });
        return;
      }
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        showError({ code: "offline", message: CLIENT_ERRORS.offline.message });
        return;
      }

      busyRef.current = true;
      cancelledRef.current = false;
      const guess = displayHost(rawUrl);
      setHost(guess);
      setSteps(initialSteps(guess));
      setBlueprint(null);
      setError(null);
      setStatusLine(null);
      startRef.current = Date.now();
      setElapsedMs(0);
      setPhase("submitting");

      const controller = new AbortController();
      abortRef.current = controller;
      let lostByWatchdog = false;
      const watchdog = setTimeout(() => {
        lostByWatchdog = true;
        controller.abort();
      }, WATCHDOG_MS);

      let response: Response;
      try {
        response = await fetch("/api/blueprint", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/x-ndjson" },
          body: JSON.stringify({ url: rawUrl, website_confirm: honeypot }),
          signal: controller.signal,
        });
      } catch {
        clearTimeout(watchdog);
        if (cancelledRef.current || !mountedRef.current) return;
        showError(
          lostByWatchdog
            ? { code: "lost", message: CLIENT_ERRORS.lost.message }
            : { code: "offline", message: CLIENT_ERRORS.offline.message },
        );
        return;
      }

      const type = response.headers.get("content-type") ?? "";
      if (!response.ok || !type.includes("ndjson") || !response.body) {
        clearTimeout(watchdog);
        let err: RunError = { code: "internal", message: errorMessage("internal") };
        try {
          const data = (await response.json()) as {
            error?: { code?: unknown; message?: unknown; retryAfterSec?: unknown };
          };
          const code = data.error?.code;
          if (isErrorCode(code)) {
            err = {
              code,
              message: typeof data.error?.message === "string" ? data.error.message : errorMessage(code),
              retryAfterSec: typeof data.error?.retryAfterSec === "number" ? data.error.retryAfterSec : undefined,
            };
          }
        } catch {
          err = { code: "internal", message: errorMessage("internal") };
        }
        if (!cancelledRef.current) showError(err);
        return;
      }

      if (!mountedRef.current) return;
      setPhase("running");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let terminal: RunEvent | null = null;
      let cached = false;
      try {
        while (!terminal) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let newline = buffer.indexOf("\n");
          while (newline !== -1) {
            const line = buffer.slice(0, newline).trim();
            buffer = buffer.slice(newline + 1);
            newline = buffer.indexOf("\n");
            if (!line) continue;
            let event: RunEvent;
            try {
              event = JSON.parse(line) as RunEvent;
            } catch {
              continue;
            }
            if (!event || typeof event !== "object" || !("t" in event)) continue;
            if (!mountedRef.current || cancelledRef.current) return;
            if (event.t === "cached") cached = true;
            if (event.t === "done" || event.t === "error") {
              terminal = event;
              break;
            }
            applyEvent(event);
          }
        }
      } catch {
        terminal = null;
      } finally {
        clearTimeout(watchdog);
        reader.cancel().catch(() => undefined);
      }

      if (cancelledRef.current || !mountedRef.current) return;
      if (terminal?.t === "done") {
        setPhase("loading");
        setStatusLine(cached ? "Already drafted that one. Opening it." : "Blueprint ready.");
        try {
          const next = await fetchBlueprint(terminal.slug);
          if (!mountedRef.current || cancelledRef.current) return;
          busyRef.current = false;
          setBlueprint(next);
          setPhase("ready");
          setStatusLine(null);
          remember(terminal.slug);
        } catch {
          if (!mountedRef.current || cancelledRef.current) return;
          showError({ code: "lost", message: CLIENT_ERRORS.lost.message });
        }
        return;
      }
      if (terminal?.t === "error") {
        setSteps((prev) => prev.map((step) => (step.status === "active" ? { ...step, status: "failed" } : step)));
        showError({ code: terminal.code, message: terminal.message, retryAfterSec: terminal.retryAfterSec });
        return;
      }
      showError({ code: "lost", message: CLIENT_ERRORS.lost.message });
    },
    [applyEvent, showError],
  );

  const reset = useCallback(() => {
    cancelledRef.current = true;
    abortRef.current?.abort();
    abortRef.current = null;
    busyRef.current = false;
    setPhase("idle");
    setSteps([]);
    setBlueprint(null);
    setError(null);
    setStatusLine(null);
    remember(null);
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (phase !== "idle" && phase !== "error" && phase !== "ready") return;
    const honeypot = String(new FormData(event.currentTarget).get("website_confirm") ?? "");
    void start(url, honeypot);
  };

  const busy = phase === "submitting" || phase === "running" || phase === "loading";
  const next: readonly NextStep[] = error
    ? error.code === "lost" || error.code === "offline"
      ? CLIENT_ERRORS[error.code].next
      : ERRORS[error.code].next
    : [];

  return {
    phase,
    busy,
    url,
    setUrl,
    host,
    steps,
    blueprint,
    error,
    next,
    offersExamples: next.includes("examples"),
    retryNote: error ? formatRetry(error.code, error.retryAfterSec) : null,
    statusLine,
    elapsedMs,
    slow: elapsedMs >= SLOW_RUN_MS,
    hydrated,
    onSubmit,
    openSlug,
    retry: () => void start(url),
    reset: phase === "loading" ? undefined : reset,
  };
}

export type BlueprintDemoState = ReturnType<typeof useBlueprintDemo>;
