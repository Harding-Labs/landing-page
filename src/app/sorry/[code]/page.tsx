import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArrowUpRight from "@/components/ArrowUpRight";
import CallLink from "@/components/CallLink";
import SitePage from "@/components/SitePage";
import BlueprintProvider from "@/components/demo/BlueprintProvider";
import HeroBlueprint from "@/components/demo/HeroBlueprint";
import { ERROR_CODES, ERRORS, codeFromSorryParam, errorMessage, sorryParam } from "@/lib/thirty/errors";
import { ctaPrimary } from "@/lib/site";

type Params = Promise<{ code: string }>;

// Where the no-JavaScript form lands when a run fails. With JavaScript the
// same errors show inline in the hero instead.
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
    <SitePage>
      <BlueprintProvider>
        <div className="flex min-h-[80dvh] items-center py-16">
          <HeroBlueprint>
            <h1 className="text-balance text-4xl font-medium sm:text-5xl">That did not work.</h1>
            <p role="alert" className="max-w-xl text-pretty text-base leading-relaxed text-slate-100/85 sm:text-lg">
              {errorMessage(code)}
            </p>
            {ERRORS[code].next.includes("book_call") ? (
              <CallLink className={ctaPrimary} from="error">
                Book a free 15-minute assessment
                <ArrowUpRight />
              </CallLink>
            ) : null}
          </HeroBlueprint>
        </div>
      </BlueprintProvider>
    </SitePage>
  );
}
