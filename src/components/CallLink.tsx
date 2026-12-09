"use client";

import Link from "next/link";
import { trackCallCta, type CallCtaSource } from "@/lib/analytics/track";
import { callPath } from "@/lib/thirty/callFunnel";

type CallLinkProps = {
  from: CallCtaSource;
  slug?: string;
  className?: string;
  children: React.ReactNode;
};

// Every "book a call" button goes through /call, so the Calendly funnel is
// tracked in one place and tied to the blueprint that led there.
export default function CallLink({ from, slug, className, children }: CallLinkProps) {
  return (
    <Link href={callPath(slug)} onClick={() => trackCallCta(from)} className={className}>
      {children}
    </Link>
  );
}
