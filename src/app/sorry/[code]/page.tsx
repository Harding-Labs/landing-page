import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArrowUpRight from "@/components/ArrowUpRight";
import CallLink from "@/components/CallLink";
import SitePage from "@/components/SitePage";
import BlueprintProvider from "@/components/demo/BlueprintProvider";
import BlueprintStage from "@/components/demo/BlueprintStage";
import { ERROR_CODES, ERRORS, codeFromSorryParam, errorMessage, sorryParam } from "@/lib/thirty/errors";
import { ctaPrimary } from "@/lib/site";

type Params = Promise<{ code: string }>;

// Where the no-JavaScript form lands when a run fails. With JavaScript the
// same errors show inline on /blueprint instead.
export const dynamicParams = false;

export function generateStaticParams() {
  return ERROR_CODES.map((code) => ({ code: sorryParam(code) }));
}

export const metadata: Metadata = {
  title: "That did not work | Harding Labs",
  robots: { index: false, follow: false },
};

export default async function SorryPage({ params }: { params: Params }) {
  const { code: param } = await params;
  const code = codeFromSorryParam(param);
  if (!code) notFound();

  return (
    <SitePage
      stage={
        <BlueprintProvider>
          <BlueprintStage>
            <h1 id="blueprint-title" className="text-balance text-4xl font-medium sm:text-5xl">
              That did not work.
            </h1>
            <p role="alert" className="max-w-xl text-pretty text-base leading-relaxed text-slate-100/85 sm:text-lg">
              {errorMessage(code)}
            </p>
            {ERRORS[code].next.includes("book_call") ? (
              <CallLink className={ctaPrimary} from="error">
                Book a free 15-minute assessment
                <ArrowUpRight />
              </CallLink>
            ) : null}
          </BlueprintStage>
        </BlueprintProvider>
      }
    />
  );
}
