"use client";

import { useEffect, useRef, useState } from "react";
import { ctaSecondary } from "@/lib/site";

export default function CopyLinkButton({ fallbackUrl }: { fallbackUrl: string }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const [url, setUrl] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state === "manual") inputRef.current?.select();
    if (state !== "copied") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  const copy = async () => {
    const here = new URL(window.location.href);
    const href = here.pathname.startsWith("/b/") ? `${here.origin}${here.pathname}` : fallbackUrl;
    setUrl(href);
    try {
      await navigator.clipboard.writeText(href);
      setState("copied");
    } catch {
      setState("manual");
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <button type="button" onClick={copy} className={ctaSecondary}>
        {state === "copied" ? "Link copied" : "Copy link to this blueprint"}
      </button>
      {state === "manual" ? (
        <label className="text-xs text-slate-200/55">
          Copy this link:
          <input
            ref={inputRef}
            readOnly
            value={url}
            onFocus={(event) => event.currentTarget.select()}
            className="mt-1 block w-full rounded-lg border border-white/15 bg-background px-2 py-1.5 text-sm text-white"
          />
        </label>
      ) : null}
      <span className="sr-only" role="status">
        {state === "copied" ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
