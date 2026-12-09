import type { Metadata } from "next";
import ArrowUpRight from "@/components/ArrowUpRight";
import CallLink from "@/components/CallLink";
import SitePage from "@/components/SitePage";
import BlueprintProvider from "@/components/demo/BlueprintProvider";
import BlueprintStage from "@/components/demo/BlueprintStage";
import { ctaPrimary } from "@/lib/site";

const title = "Free AI agent blueprint for your business | Harding Labs";
const description =
  "Enter your website. In about 30 seconds you get the AI agents we would build for your business, what each one does, and which to build first.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blueprint" },
  openGraph: { title, description, url: "/blueprint" },
  twitter: { title, description },
};

const contents = [
  {
    number: "01",
    title: "Your agent team",
    body: "One to five agents drawn as an org chart, with you at the top approving anything that sends, spends, or edits.",
  },
  {
    number: "02",
    title: "What each one does",
    body: "The work it takes off your team, who it helps, what gets done today by hand, and how to size the payoff.",
  },
  {
    number: "03",
    title: "Where to start",
    body: "Which agent to build first and why, so the first build pays for itself before you commit to the rest.",
  },
];

export default function BlueprintPage() {
  return (
    <SitePage
      stage={
        <BlueprintProvider>
          <BlueprintStage>
            <p className="animate-fade-up text-xs uppercase tracking-[0.25em] text-teal-300/90" style={{ animationDelay: "0.05s" }}>
              Free agent blueprint
            </p>
            <h1
              id="blueprint-title"
              className="thirty-hero animate-fade-up text-balance text-[2.6rem] font-medium leading-[1.04] sm:text-6xl"
              style={{ animationDelay: "0.1s" }}
            >
              Your next hire is an <em className="font-serif italic text-teal-300">AI agent</em>.
            </h1>
            <p
              className="animate-fade-up max-w-xl text-pretty text-base leading-relaxed text-slate-200/75 sm:text-lg"
              style={{ animationDelay: "0.2s" }}
            >
              Enter your website. In about 30 seconds you get a blueprint of the agents we&apos;d build for your
              business, and which one to build first.
            </p>
          </BlueprintStage>
        </BlueprintProvider>
      }
    >
      <section aria-labelledby="blueprint-contents" className="border-t border-white/[0.06] py-20 sm:py-24">
        <h2 id="blueprint-contents" className="text-xs uppercase tracking-[0.25em] text-teal-300/90">
          What&apos;s in a blueprint
        </h2>
        <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {contents.map((item) => (
            <div key={item.number} className="flex flex-col gap-3 bg-[#0a0e0d] p-8">
              <span className="font-serif text-2xl text-teal-300/70">{item.number}</span>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-200/65">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-pretty text-sm leading-relaxed text-slate-200/60">
            The blueprint reads your public website and nothing else, so it&apos;s a starting point, not a plan. The free
            15-minute call is where we check it against how your team actually works.
          </p>
          <CallLink className={`${ctaPrimary} shrink-0`} from="tool">
            Book the free assessment
            <ArrowUpRight />
          </CallLink>
        </div>
      </section>
    </SitePage>
  );
}
