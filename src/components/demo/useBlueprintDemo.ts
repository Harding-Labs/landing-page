"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { analyticsIds, track } from "@/lib/analytics/track";
import { ERRORS, errorMessage, isErrorCode, type ErrorCode, type NextStep } from "@/lib/thirty/errors";
import type { RunEvent } from "@/lib/thirty/events";
import { isValidSlug } from "@/lib/thirty/slug";
import {
  applyRunEvent,
  displayHost,
  initialSteps,
  looksLikeWebsite,
  SLOW_RUN_MS,
  type ConsoleStep,
} from "./runModel";

export type RunPhase = "idle" | "submitting" | "running" | "navigating" | "error";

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

function secondsBucket(ms: number): string {
  const s = ms / 1000;
  if (s < 15) return "<15";
  if (s < 30) return "15-30";
  if (s < 45) return "30-45";
  return "45+";
}

export function useBlueprintDemo() {
  const router = useRouter();
  const [phase, setPhase] = useState<RunPhase>("idle");
  const [url, setUrl] = useState("");
  const [host, setHost] = useState("");
  const [steps, setSteps] = useState<ConsoleStep[]>([]);
  const [error, setError] = useState<RunError | null>(null);
  const [statusLine, setStatusLine] = useState<string | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const cancelledRef = useRef(false);
  const busyRef = useRef(false);
  const mountedRef = useRef(true);
  const startRef = useRef(0);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    setHydrated(true);
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const showError = useCallback((err: RunError) => {
    if (!mountedRef.current) return;
    busyRef.current = false;
    setError(err);
    setPhase("error");
    setStatusLine(null);
    if (err.code !== "lost") track("blueprint_failed", { code: err.code });
  }, []);

  const reset = useCallback(() => {
    cancelledRef.current = true;
    abortRef.current?.abort();
    abortRef.current = null;
    busyRef.current = false;
    if (navTimerRef.current) clearTimeout(navTimerRef.current);
    setPhase("idle");
    setSteps([]);
    setError(null);
    setStatusLine(null);
  }, []);

  // Coming Back from a blueprint page can restore this page from the
  // back/forward cache mid-navigation. Start over instead of showing a
  // finished run that leads nowhere.
  useEffect(() => {
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) reset();
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, [reset]);

  // Links shared before blueprints had their own pages used ?demo=<slug>.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("demo");
    if (slug && isValidSlug(slug)) {
      router.replace(`/b/${slug}`);
      return;
    }
    const demoError = params.get("demo_error");
    if (!demoError) return;
    const code = demoError.replace(/-/g, "_");
    if (isErrorCode(code)) showError({ code, message: errorMessage(code) });
  }, [router, showError]);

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
      setError(null);
      setStatusLine(null);
      startRef.current = Date.now();
      setElapsedMs(0);
      setPhase("submitting");
      track("blueprint_started", { input_host: guess });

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
          body: JSON.stringify({ url: rawUrl, website_confirm: honeypot, ...analyticsIds() }),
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
        const slug = terminal.slug;
        setPhase("navigating");
        setStatusLine(cached ? "Already drafted that one. Opening it." : "Blueprint ready. Opening it.");
        if (!cached) {
          setSteps((prev) =>
            prev.map((step) => (step.status === "active" || step.status === "pending" ? { ...step, status: "done" } : step)),
          );
        }
        track("blueprint_done", { cached, slug, seconds: secondsBucket(Date.now() - startRef.current) });
        navTimerRef.current = setTimeout(() => router.push(`/b/${slug}`), cached ? 500 : 700);
        return;
      }
      if (terminal?.t === "error") {
        setSteps((prev) => prev.map((step) => (step.status === "active" ? { ...step, status: "failed" } : step)));
        showError({ code: terminal.code, message: terminal.message, retryAfterSec: terminal.retryAfterSec });
        return;
      }
      showError({ code: "lost", message: CLIENT_ERRORS.lost.message });
    },
    [applyEvent, router, showError],
  );

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (phase !== "idle" && phase !== "error") return;
    const honeypot = String(new FormData(event.currentTarget).get("website_confirm") ?? "");
    void start(url, honeypot);
  };

  const busy = phase === "submitting" || phase === "running" || phase === "navigating";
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
    error,
    next,
    offersExamples: next.includes("examples"),
    retryNote: error ? formatRetry(error.code, error.retryAfterSec) : null,
    statusLine,
    elapsedMs,
    slow: elapsedMs >= SLOW_RUN_MS,
    hydrated,
    onSubmit,
    retry: () => void start(url),
    reset: phase === "navigating" ? undefined : reset,
  };
}

export type BlueprintDemoState = ReturnType<typeof useBlueprintDemo>;
