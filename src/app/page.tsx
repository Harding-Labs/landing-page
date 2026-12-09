import Link from "next/link";
import ArrowUpRight from "@/components/ArrowUpRight";
import CircuitTraces from "@/components/CircuitTraces";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import CallLink from "@/components/CallLink";
import ExampleLinks from "@/components/demo/ExampleLinks";
import Reveal from "@/components/Reveal";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { ctaPrimary, ctaSecondary, EMAIL_URL } from "@/lib/site";

const stats = [
  {
    value: "8 yrs",
    label: "Shipping production software",
    detail: "Enterprise SaaS, Fortune 500 consulting, and startups",
  },
  {
    value: "34",
    label: "Tools in a live ERP agent platform",
    detail: "Architected by Davin across sales, inventory, finance, and product",
  },
  {
    value: "03",
    label: "AI products shipped",
    detail: "StageSnap, Vibecation, and the free agent blueprint",
  },
  {
    value: "Yours",
    label: "You own what we build",
    detail: "Code, prompts, and accounts stay with your business",
  },
];

const lab = [
  {
    name: "Agent Blueprint",
    status: "Free tool",
    body: "Draws the AI agents your business should hire, in about 30 seconds.",
    href: "/blueprint",
    external: false,
  },
  {
    name: "StageSnap",
    status: "Live",
    body: "Virtual staging for real estate listings. A room in 30 seconds, not 3 hours.",
    href: "https://stagesnap.xyz",
    external: true,
  },
  {
    name: "Vibecation",
    status: "Live",
    body: "Reads your Instagram grid and plans the trip, with a built-in trip agent.",
    href: "https://vibecation.xyz",
    external: true,
  },
];

const offers = [
  {
    number: "01",
    title: "Free assessment",
    price: "Free",
    priceNote: "15 minutes",
    body: "A short call to find the one process costing your team the most time, and whether AI is the right fix for it.",
    items: [
      "One pain point, named and sized",
      "A plain answer, even when the answer is no",
      "No pitch deck, no obligation",
    ],
  },
  {
    number: "02",
    title: "AI audit",
    price: "Fixed fee",
    priceNote: "Quoted on the call",
    body: "We sit in on how the work actually gets done, over screen-share, then hand you a written plan.",
    items: [
      "Every AI opportunity we find, ranked",
      "Expected hours and dollars saved for each",
      "An implementation plan you can build with us or anyone else",
    ],
  },
  {
    number: "03",
    title: "Agent build",
    price: "Fixed scope",
    priceNote: "Quoted up front",
    body: "Custom AI agents wired into the tools your team already uses, with a person in the loop.",
    items: [
      "Approval gates on anything that sends, spends, or edits",
      "Connected to your real systems and data",
      "Tested on real work, launched, and handed over",
    ],
  },
];

const agentJobs = [
  {
    area: "Sales",
    body: "Drafts follow-ups, quotes, and reorder reminders from your CRM and inbox. Your rep reads it and hits send.",
  },
  {
    area: "Operations",
    body: "Watches orders, stock, and backorders overnight, then leaves a short list of what needs a decision by 9am.",
  },
  {
    area: "Finance",
    body: "Chases overdue invoices, flags the exceptions, and sums up margin by customer before the month closes.",
  },
  {
    area: "Customer service",
    body: "Answers the routine questions from your own docs and policies, and hands the rest to a person with the context attached.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Assess",
    body: "A free 15-minute call. You tell us where the hours go, and we point at the one process where an agent would pay off first.",
    doneWhen: "You know whether AI fits that process and what the next step costs.",
  },
  {
    number: "02",
    title: "Audit",
    body: "A screen-share walkthrough of how the work gets done today, followed by a written report of opportunities, ROI, and an implementation plan.",
    doneWhen: "You have a prioritized plan you could hand to us or to anyone else.",
  },
  {
    number: "03",
    title: "Build",
    body: "We build the agent against your real tools and data, with approval gates wherever a person should sign off. The code and accounts are yours.",
    doneWhen: "The agent is handling real work in your workflow and your team has signed off on it.",
  },
  {
    number: "04",
    title: "Support",
    body: "After launch we monitor the agent, fix what breaks, tune it as your process changes, and add the next automation when you're ready.",
    doneWhen: "You decide. Support runs month to month, and the system stays yours either way.",
  },
];

function SectionHeading({ kicker, children }: { kicker: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <p className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-teal-300/90">
        <span className="h-px w-8 bg-teal-300/60" />
        {kicker}
      </p>
      <h2 className="max-w-3xl text-balance text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
        {children}
      </h2>
    </div>
  );
}

function ClientNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-1.5 border-l-2 border-teal-300/60 pl-4">
      <p className="text-xs uppercase tracking-[0.2em] text-teal-300/90">For your business</p>
      <p className="text-pretty text-sm leading-relaxed text-slate-100/85">{children}</p>
    </div>
  );
}

function LabCard() {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-background/70 p-6 backdrop-blur-sm sm:p-7">
      <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-200/55">
        <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Running in production
      </p>
      <ul className="mt-5 divide-y divide-white/[0.06]">
        {lab.map((item) => {
          const body = (
            <>
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-semibold text-white">{item.name}</span>
                <span className="text-xs uppercase tracking-[0.18em] text-teal-300/80">{item.status}</span>
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-slate-200/60">{item.body}</span>
            </>
          );
          const className = "group block py-4 transition hover:text-white";
          return (
            <li key={item.name}>
              {item.external ? (
                <a className={className} href={item.href} target="_blank" rel="noreferrer">
                  {body}
                </a>
              ) : (
                <Link className={className} href={item.href}>
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Home() {
  return (
    <div className="dot-grid relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteHeader />

      <section id="top" className="relative scroll-mt-24 overflow-hidden">
        <div className="absolute inset-0 opacity-90">
          <CircuitTraces />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="pointer-events-none relative mx-auto grid min-h-[calc(100dvh-4.5rem)] w-full max-w-6xl items-center gap-12 px-6 py-14 sm:px-10 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
          <div className="pointer-events-auto space-y-7">
            <p
              className="animate-fade-up flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-teal-300/90"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="h-px w-8 bg-teal-300/60" />
              AI consulting &amp; agent builds
            </p>
            <h1
              className="animate-fade-up text-balance text-[2.4rem] font-medium leading-[1.05] sm:text-5xl xl:text-6xl"
              style={{ animationDelay: "0.2s" }}
            >
              We find the work <em className="font-serif italic text-teal-300">AI should be doing</em> in your
              business. Then we build it.
            </h1>
            <p
              className="animate-fade-up max-w-xl text-pretty text-base leading-relaxed text-slate-200/75 sm:text-lg"
              style={{ animationDelay: "0.3s" }}
            >
              Harding Labs maps where your team&apos;s hours go, then builds custom AI agents that take the repetitive
              part, with a person approving anything that matters. We run AI products of our own in production, so
              your business is never our first experiment.
            </p>
            <div
              className="animate-fade-up flex flex-col gap-3 pt-1 sm:flex-row"
              style={{ animationDelay: "0.4s" }}
            >
              <CallLink className={ctaPrimary} from="home">
                Book a free 15-minute assessment
                <ArrowUpRight />
              </CallLink>
              <Link className={ctaSecondary} href="/blueprint">
                Get a free agent blueprint
              </Link>
            </div>
          </div>
          <div className="animate-fade-up pointer-events-auto" style={{ animationDelay: "0.5s" }}>
            <LabCard />
          </div>
        </div>
      </section>

      <section className="relative border-y border-white/[0.06]">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 divide-white/[0.06] max-sm:divide-y sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <div className="space-y-1.5 px-6 py-8 sm:px-8 sm:py-10">
                <p className="font-serif text-4xl text-teal-300 sm:text-5xl">{stat.value}</p>
                <p className="text-sm font-semibold">{stat.label}</p>
                <p className="text-xs leading-relaxed text-slate-200/55">{stat.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <main className="relative mx-auto w-full max-w-6xl px-6 sm:px-10">
        <section id="services" className="mt-24 scroll-mt-20 border-t border-white/[0.06] pt-24 sm:mt-32 sm:pt-32">
          <Reveal>
            <SectionHeading kicker="AI consulting">
              Start with a free call. Leave with a plan.{" "}
              <em className="font-serif italic text-teal-300">Then we build it</em>.
            </SectionHeading>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] lg:grid-cols-3">
            {offers.map((offer, index) => (
              <Reveal key={offer.number} delay={index * 100} className="h-full">
                <div className="flex h-full flex-col gap-5 bg-[#0a0e0d] p-8 transition-colors hover:bg-[#0d1211] sm:p-10">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-3xl text-teal-300/70">{offer.number}</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-200/50">{offer.priceNote}</span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">{offer.title}</h3>
                    <p className="font-serif text-4xl text-teal-300">{offer.price}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200/65">{offer.body}</p>
                  <ul className="space-y-2.5 border-t border-white/[0.06] pt-5 text-sm text-slate-200/75">
                    {offer.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-pretty text-sm leading-relaxed text-slate-200/60">
                Pricing depends on the process and the systems involved, so we quote it on the call, in writing, before
                any work starts. Once an agent is live, we can stay on for monthly support: monitoring, fixes, tuning,
                and the next automation when you&apos;re ready for it.
              </p>
              <CallLink className={`${ctaPrimary} shrink-0`} from="services">
                Book the free assessment
                <ArrowUpRight />
              </CallLink>
            </div>
          </Reveal>
        </section>

        <section id="agents" className="mt-24 scroll-mt-20 border-t border-white/[0.06] pt-24 sm:mt-32 sm:pt-32">
          <Reveal>
            <SectionHeading kicker="What we build">
              Agents that do the work.{" "}
              <em className="font-serif italic text-teal-300">A person signs off</em>.
            </SectionHeading>
          </Reveal>
          <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div className="grid gap-px self-start overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {agentJobs.map((job, index) => (
                <Reveal key={job.area} delay={index * 80} className="h-full">
                  <div className="flex h-full flex-col gap-3 bg-[#0a0e0d] p-7 sm:p-8">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-teal-300/90">{job.area}</h3>
                    <p className="text-pretty text-sm leading-relaxed text-slate-100/80">{job.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-teal-300/20 bg-gradient-to-br from-teal-400/[0.10] via-transparent to-transparent p-8 sm:p-10">
                <p className="text-xs uppercase tracking-[0.2em] text-teal-300/90">Free agent blueprint</p>
                <h3 className="mt-3 text-balance text-2xl font-medium leading-snug">
                  See the agents we&apos;d build for your business.
                </h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-200/70">
                  Enter your website and get your agent team drawn up in about 30 seconds: what each agent does, who
                  it helps, and which one to build first.
                </p>
                <Link className={`${ctaPrimary} mt-6`} href="/blueprint">
                  Draw my agent team
                  <ArrowUpRight />
                </Link>
                <ExampleLinks className="mt-7" />
              </div>
            </Reveal>
          </div>
        </section>

        <section id="work" className="mt-24 scroll-mt-20 border-t border-white/[0.06] pt-24 sm:mt-32 sm:pt-32">
          <Reveal>
            <SectionHeading kicker="The lab">
              We build AI products of our own.{" "}
              <em className="font-serif italic text-teal-300">People use them</em>.
            </SectionHeading>
          </Reveal>
          <Reveal>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-200/70">
              Every client technique gets tried on our own products first: model pipelines, billing, agents that take
              plain-language requests. If it breaks, it breaks on us.
            </p>
          </Reveal>

          <div id="stagesnap" className="mt-16 scroll-mt-20 sm:mt-20">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                <div className="space-y-6">
                  <p className="flex items-baseline gap-4">
                    <span className="font-serif text-2xl text-white/25">01</span>
                    <span className="text-xs uppercase tracking-[0.25em] text-teal-300/90">
                      StageSnap · stagesnap.xyz
                    </span>
                  </p>
                  <h3 className="text-balance text-2xl font-medium leading-snug sm:text-3xl">
                    Real staging takes hours. StageSnap takes 30 seconds.
                  </h3>
                  <p className="text-pretty text-base leading-relaxed text-slate-200/70">
                    Bad listing photos usually are not anyone&apos;s fault. Sellers
                    and FSBO hosts shoot their own rooms, and high-volume
                    agents and brokerages rarely have hours to spare getting
                    every photo pixel-perfect before a listing goes live.
                    StageSnap closes that gap: declutter a lived-in room,
                    empty it out, or furnish it with generative AI in about 30
                    seconds, versus the 2 to 4 hours a real staging job takes.
                  </p>
                  <ClientNote>
                    Run a real estate business? This is the kind of image
                    pipeline we can wire into your listing workflow, built with
                    the same process and stack we use for every client agent.
                  </ClientNote>
                  <p className="text-sm text-slate-200/50">
                    Drag the sliders. Those are real outputs, not mockups.
                  </p>
                  <a
                    className={ctaPrimary}
                    href="https://stagesnap.xyz"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Try StageSnap
                    <ArrowUpRight />
                  </a>
                </div>
                <div className="grid gap-5">
                  <BeforeAfterSlider
                    beforeImage="/images/stagesnap/before-1.png"
                    afterImage="/images/stagesnap/after-1.png"
                    beforeLabel="Original"
                    afterLabel="StageSnap"
                  />
                  <BeforeAfterSlider
                    beforeImage="/images/stagesnap/before-2.png"
                    afterImage="/images/stagesnap/after-2.png"
                    beforeLabel="Original"
                    afterLabel="StageSnap"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          <div
            id="vibecation"
            className="mt-24 border-t border-white/[0.06] pt-24 sm:mt-32 sm:pt-32"
          >
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                <div className="space-y-6">
                  <p className="flex items-baseline gap-4">
                    <span className="font-serif text-2xl text-white/25">02</span>
                    <span className="text-xs uppercase tracking-[0.25em] text-teal-300/90">
                      Vibecation · vibecation.xyz
                    </span>
                  </p>
                  <h3 className="text-balance text-2xl font-medium leading-snug sm:text-3xl">
                    Your Instagram already knows your next trip.
                  </h3>
                  <p className="text-pretty text-base leading-relaxed text-slate-200/70">
                    Drop your handle and Vibecation reads your grid: the
                    colors, the places, the pace. Thirty seconds later you get
                    a Travel DNA profile, three destinations that match it, and
                    a $7 day-by-day plan you can refine with Polo, the built-in
                    trip agent.
                  </p>
                  <ClientNote>
                    Polo takes a plain-language request and turns it into
                    changes to a real plan. That is the pattern behind the
                    agents we build for your team, with a person approving the
                    steps that matter.
                  </ClientNote>
                  <p className="text-sm text-slate-200/50">
                    That is the actual product, not a mockup.
                  </p>
                  <a
                    className={ctaPrimary}
                    href="https://vibecation.xyz"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Try Vibecation
                    <ArrowUpRight />
                  </a>
                </div>
                <div className="self-start overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src="/images/vibecation/landing.png"
                    alt="Vibecation Travel DNA share card with matched destinations"
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="mt-24 flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-[#0a0e0d] p-8 sm:mt-32 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div className="max-w-2xl space-y-2">
                <h3 className="text-lg font-semibold">Have an AI product idea of your own?</h3>
                <p className="text-pretty text-sm leading-relaxed text-slate-200/65">
                  We take products from idea to paying users: the AI pipeline, accounts, billing, and the landing page
                  that sells it. Same stack, same process as StageSnap and Vibecation.
                </p>
              </div>
              <CallLink className={`${ctaSecondary} shrink-0`} from="services">
                Talk it through
              </CallLink>
            </div>
          </Reveal>
        </section>

        <section id="process" className="mt-24 scroll-mt-20 border-t border-white/[0.06] pt-24 sm:mt-32 sm:pt-32">
          <Reveal>
            <SectionHeading kicker="The process">
              How we <em className="font-serif italic text-teal-300">work</em> together.
            </SectionHeading>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 100} className="h-full">
                <div className="flex h-full flex-col gap-5 bg-[#0a0e0d] p-8 transition-colors hover:bg-[#0d1211] sm:p-10">
                  <span className="font-serif text-3xl text-teal-300/70">{step.number}</span>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-200/65">{step.body}</p>
                  <p className="mt-auto border-t border-white/[0.06] pt-5 text-sm leading-relaxed text-slate-100/85">
                    <span className="mr-2 text-xs uppercase tracking-[0.2em] text-teal-300/90">Done when</span>
                    {step.doneWhen}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-white/[0.06] pt-24 sm:mt-32 sm:pt-32">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <SectionHeading kicker="Who builds it">
                You work with the <em className="font-serif italic text-teal-300">builder</em>.
              </SectionHeading>
              <div className="space-y-6 text-pretty text-base leading-relaxed text-slate-200/75 sm:text-lg">
                <p>
                  Harding Labs is led by Davin Harding, a senior full-stack AI engineer in South Florida with 8 years
                  shipping production software. The person on your first call is the person who scopes, builds,
                  and supports your system.
                </p>
                <p>
                  Davin architected the AI agent platform inside ApparelMagic&apos;s ERP: 34 tools and 19 scheduled
                  workflow jobs across sales, inventory, finance, and product development, with approval controls in
                  front of every action that writes back. Before that, consulting on Fortune 500 client projects.
                </p>
                <p>
                  We work with small and medium businesses across North America, and in person if you&apos;re in
                  South Florida.
                </p>
                <div className="flex items-center gap-4 pt-2">
                  <div>
                    <p className="font-serif text-xl italic text-white">Davin Harding</p>
                    <p className="text-sm text-slate-200/55">Founder, Harding Labs</p>
                  </div>
                  <a
                    className="group ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 transition hover:text-teal-200"
                    href="https://davin.io"
                    target="_blank"
                    rel="noreferrer"
                  >
                    davin.io
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="contact" className="pb-8 pt-24 sm:pt-32">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-teal-400/[0.12] via-transparent to-transparent px-8 py-14 sm:px-14 sm:py-20">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-400/15 blur-3xl" />
              <div className="relative max-w-2xl space-y-6">
                <h2 className="text-balance text-3xl font-medium leading-tight sm:text-5xl">
                  Have a process eating your <em className="font-serif italic text-teal-300">team&apos;s time</em>?
                </h2>
                <p className="text-pretty text-base leading-relaxed text-slate-200/75 sm:text-lg">
                  Book a free 15-minute assessment. We&apos;ll find one pain point and the AI fix for it. If it&apos;s
                  not a fit for an agent, we&apos;ll tell you that too.
                </p>
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <CallLink className={ctaPrimary} from="contact">
                    Book a free 15-minute assessment
                    <ArrowUpRight />
                  </CallLink>
                  <a className={ctaSecondary} href={EMAIL_URL}>
                    Prefer email? Write to Davin
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <SiteFooter />
      </main>
    </div>
  );
}
