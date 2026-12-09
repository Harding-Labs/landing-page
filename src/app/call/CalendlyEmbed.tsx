"use client";

import { useEffect, useState } from "react";
import { InlineWidget } from "react-calendly";
import { track } from "@/lib/analytics/track";
import {
  blueprintSlugFromSearch,
  CALENDLY_URL,
  calendlyLink,
  calendlyUtm,
  callEventProps,
  createCallTracker,
  type CalendlyUtm,
} from "@/lib/thirty/callFunnel";

const EMBED_HEIGHT = "950px";

function Spinner() {
  return (
    <div className="flex justify-center py-20" role="status" aria-label="Loading the calendar">
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-teal-300/20 border-t-teal-300" />
    </div>
  );
}

export default function CalendlyEmbed() {
  const [context, setContext] = useState<{ slug?: string; utm: CalendlyUtm } | null>(null);

  useEffect(() => {
    const slug = blueprintSlugFromSearch(window.location.search);
    // The slug only exists in the browser's URL, so it is read after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setContext({ slug, utm: calendlyUtm(slug) });

    const handle = createCallTracker((event, props) => track(event, props), slug);
    const onMessage = (e: MessageEvent) => handle(e.origin, e.data);
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="mx-auto max-w-2xl pb-20 pt-8">
      <div
        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0e0d]"
        style={{ minHeight: EMBED_HEIGHT }}
      >
        {context ? (
          <InlineWidget
            LoadingSpinner={Spinner}
            url={CALENDLY_URL}
            utm={context.utm}
            pageSettings={{
              hideGdprBanner: true,
              backgroundColor: "0a0e0d",
              textColor: "f2f5f4",
              primaryColor: "2dd4bf",
            }}
            styles={{ height: EMBED_HEIGHT }}
          />
        ) : (
          <Spinner />
        )}
      </div>
      <p className="mt-4 text-center text-sm text-slate-200/55">
        Calendar not loading?{" "}
        <a
          href={calendlyLink(context?.utm ?? calendlyUtm())}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("call_link_opened", callEventProps(context?.slug))}
          className="font-semibold text-teal-300 underline-offset-4 hover:underline"
        >
          Open the booking page in a new tab
        </a>
        .
      </p>
    </div>
  );
}
