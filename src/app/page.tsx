import CircuitTraces from "@/components/CircuitTraces";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import BlueprintDemo from "@/components/demo/BlueprintDemo";
import HardingMark from "@/components/HardingMark";
import Reveal from "@/components/Reveal";
import { BOOKING_URL, ctaPrimary, ctaSecondary, EMAIL_URL } from "@/lib/site";

const stats = [
  {
    value: "02",
    label: "AI products in production",
    detail: "Both live with paying users today",
  },
  {
    value: "E2E",
    label: "One team, start to finish",
    detail: "Scoping, build, launch, and support",
  },
  {
    value: "Yours",
    label: "You own what we build",
    detail: "Code, prompts, and accounts stay with your business",
  },
];

const offers = [
  {
    number: "01",
    title: "Free assessment",
    price: "Free",
    priceNote: "15 minutes",
    body: "A short call to find one process that is costing your team time, and the AI fix for it.",
    items: [
      "One pain point, named and sized",
      "A plain answer on whether AI is the right fix",
      "No pitch deck, no obligation",
    ],
  },
  {
    number: "02",
    title: "AI audit",
    price: "$999",
    priceNote: "Fixed price",
    body: "We walk through your manual processes over screen-share, then hand you a written plan.",
    items: [
      "Report of every AI opportunity we find",
      "Expected ROI for each one",
      "Implementation plan you can build with us or anyone else",
    ],
  },
  {
    number: "03",
    title: "Agent build",
    price: "From $5k",
    priceNote: "Scoped up front",
    body: "Custom AI agents built into the tools your team already uses, with a person in the loop.",
    items: [
      "Human approval gates on anything that sends, spends, or edits",
      "Connected to your real systems and data",
      "Launched, tested on real work, and handed over",
    ],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Assess",
    body: "A free 15-minute call. You tell us where the hours go, and we point at the one process where an agent would pay off first.",
    doneWhen:
      "You know whether AI fits that process and what the next step costs.",
  },
  {
    number: "02",
    title: "Audit",
    body: "A screen-share walkthrough of how the work gets done today, followed by a written report of opportunities, ROI, and an implementation plan.",
    doneWhen:
      "You have a prioritized plan you could hand to us or to anyone else.",
  },
  {
    number: "03",
    title: "Build",
    body: "We build the agent against your real tools and data, with approval gates wherever a person should sign off. The code and accounts are yours.",
    doneWhen:
      "The agent is handling real work in your workflow and your team has signed off on it.",
  },
  {
    number: "04",
    title: "Support",
    body: "After launch we monitor the agent, fix what breaks, tune it as your process changes, and add the next automation when you are ready.",
    doneWhen:
      "You decide. Support runs month to month, and the system stays yours either way.",
  },
];

const navLinks = [
  { href: "#demo", label: "Blueprint" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

function ArrowUpRight() {
  return (
    <svg
      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 12L12 4M12 4H5.5M12 4v6.5" />
    </svg>
  );
}

function SectionHeading({
  kicker,
  children,
}: {
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <p className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-teal-300/90">
        <span className="h-px w-8 bg-teal-300/60" />
        {kicker}
      </p>
      <h2 className="max-w-2xl text-balance text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
        {children}
      </h2>
    </div>
  );
}

function ClientNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-1.5 border-l-2 border-teal-300/60 pl-4">
      <p className="text-xs uppercase tracking-[0.2em] text-teal-300/90">
        For your business
      </p>
      <p className="text-pretty text-sm leading-relaxed text-slate-100/85">
        {children}
      </p>
    </div>
  );
}

function LiveBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-slate-100/85">
      <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
      {name}
    </span>
  );
}

export default function Home() {
  return (
    <div className="dot-grid relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <a href="#top" className="flex items-center gap-2.5">
            <HardingMark className="h-7 w-7" data-splash-target="mark" />
            <span
              className="text-sm font-semibold tracking-[0.18em] uppercase"
              data-splash-target="name"
            >
              Harding Labs
            </span>
          </a>
          <div className="flex items-center gap-6 text-sm text-slate-200/70">
            <div className="hidden items-center gap-6 sm:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  className="transition hover:text-white"
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              className="group inline-flex items-center gap-1.5 rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-1.5 text-xs font-semibold text-teal-200 transition hover:border-teal-300/60 hover:bg-teal-300/20"
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
            >
              Book a call
              <ArrowUpRight />
            </a>
          </div>
        </nav>
      </header>

      <section id="top" className="relative scroll-mt-24 overflow-hidden">
        <div className="absolute inset-0 opacity-90">
          <CircuitTraces />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="pointer-events-none relative mx-auto flex min-h-[88dvh] w-full max-w-6xl flex-col justify-center px-6 py-24 sm:px-10">
          <div className="pointer-events-auto max-w-4xl space-y-8">
            <div
              className="animate-fade-up flex flex-wrap items-center gap-3"
              style={{ animationDelay: "0.1s" }}
            >
              <LiveBadge name="StageSnap · live" />
              <LiveBadge name="Vibecation · live" />
            </div>

            <h1
              className="animate-fade-up text-balance text-[2.6rem] font-medium leading-[1.05] sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.2s" }}
            >
              We build AI agents that take{" "}
              <em className="font-serif italic text-teal-300">
                repetitive work
              </em>{" "}
              off your team.
            </h1>

            <p
              className="animate-fade-up max-w-xl text-pretty text-base leading-relaxed text-slate-200/75 sm:text-lg"
              style={{ animationDelay: "0.3s" }}
            >
              Harding Labs ships production AI. Two of our own products are
              live and taking payments today. Now we build custom agents for
              businesses, from the first scoping call through launch and
              support.
            </p>

            <div
              className="animate-fade-up flex flex-col gap-3 pt-2 sm:flex-row"
              style={{ animationDelay: "0.4s" }}
            >
              <a
                className={ctaPrimary}
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
              >
                Book a free 15-minute assessment
                <ArrowUpRight />
              </a>
              <a className={ctaSecondary} href={EMAIL_URL}>
                Email Davin
              </a>
            </div>
            <a
              className="animate-fade-up inline-flex text-sm font-semibold text-teal-300 transition hover:text-teal-200"
              style={{ animationDelay: "0.5s" }}
              href="#demo"
            >
              See what we&apos;d build for you
            </a>
          </div>
        </div>
      </section>

      <section className="relative border-y border-white/[0.06]">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 divide-white/[0.06] max-sm:divide-y sm:grid-cols-3 sm:divide-x">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <div className="space-y-1.5 px-6 py-8 sm:px-8 sm:py-10">
                <p className="font-serif text-4xl text-teal-300 sm:text-5xl">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold">{stat.label}</p>
                <p className="text-xs leading-relaxed text-slate-200/55">
                  {stat.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <main className="relative mx-auto w-full max-w-6xl px-6 sm:px-10">
        <section id="demo" className="scroll-mt-20 pt-24 sm:pt-32">
          <Reveal>
            <SectionHeading kicker="Try it">
              See what we&apos;d{" "}
              <em className="font-serif italic text-teal-300">build for you</em>.
            </SectionHeading>
          </Reveal>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-200/70 sm:text-lg">
            Enter your company website. In about 30 seconds you get a blueprint
            of agents for the business: which one to build first, who each one
            helps, the manual work it replaces, a formula to size the payoff,
            and where a person approves the result.
          </p>
          <BlueprintDemo />
        </section>

        <section
          id="services"
          className="mt-24 scroll-mt-20 border-t border-white/[0.06] pt-24 sm:mt-32 sm:pt-32"
        >
          <Reveal>
            <SectionHeading kicker="How to work with us">
              Start free. Pay for a plan.{" "}
              <em className="font-serif italic text-teal-300">
                Then we build it
              </em>
              .
            </SectionHeading>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] lg:grid-cols-3">
            {offers.map((offer, index) => (
              <Reveal key={offer.number} delay={index * 100} className="h-full">
                <div className="flex h-full flex-col gap-5 bg-[#0a0e0d] p-8 transition-colors hover:bg-[#0d1211] sm:p-10">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-3xl text-teal-300/70">
                      {offer.number}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-200/50">
                      {offer.priceNote}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">{offer.title}</h3>
                    <p className="font-serif text-4xl text-teal-300">
                      {offer.price}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200/65">
                    {offer.body}
                  </p>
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
                Once an agent is live, we can stay on for ongoing support on a
                monthly retainer: monitoring, fixes, tuning, and the next
                automation when you are ready for it.
              </p>
              <a
                className={`${ctaPrimary} shrink-0`}
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
              >
                Book the free assessment
                <ArrowUpRight />
              </a>
            </div>
          </Reveal>
        </section>

        <section
          id="work"
          className="mt-24 scroll-mt-20 border-t border-white/[0.06] pt-24 sm:mt-32 sm:pt-32"
        >
          <Reveal>
            <SectionHeading kicker="Proof">
              We ship our own AI first.{" "}
              <em className="font-serif italic text-teal-300">
                Both are live
              </em>
              .
            </SectionHeading>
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
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="process"
          className="mt-24 scroll-mt-20 border-t border-white/[0.06] pt-24 sm:mt-32 sm:pt-32"
        >
          <Reveal>
            <SectionHeading kicker="The process">
              How we{" "}
              <em className="font-serif italic text-teal-300">work</em>{" "}
              together.
            </SectionHeading>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 100} className="h-full">
                <div className="flex h-full flex-col gap-5 bg-[#0a0e0d] p-8 transition-colors hover:bg-[#0d1211] sm:p-10">
                  <span className="font-serif text-3xl text-teal-300/70">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-200/65">
                    {step.body}
                  </p>
                  <p className="mt-auto border-t border-white/[0.06] pt-5 text-sm leading-relaxed text-slate-100/85">
                    <span className="mr-2 text-xs uppercase tracking-[0.2em] text-teal-300/90">
                      Done when
                    </span>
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
                You work with the{" "}
                <em className="font-serif italic text-teal-300">builder</em>.
              </SectionHeading>
              <div className="space-y-6 text-pretty text-base leading-relaxed text-slate-200/75 sm:text-lg">
                <p>
                  Harding Labs is led by Davin Harding, a senior full-stack AI
                  engineer based in the Fort Lauderdale and West Palm Beach
                  area. The person on your first call is the person who scopes,
                  builds, and supports your system.
                </p>
                <p>
                  We work with small and medium businesses across North
                  America, and in person if you are in South Florida.
                </p>
                <div className="flex items-center gap-4 pt-2">
                  <div>
                    <p className="font-serif text-xl italic text-white">
                      Davin Harding
                    </p>
                    <p className="text-sm text-slate-200/55">
                      Founder, Harding Labs
                    </p>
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
                  Have a process eating your{" "}
                  <em className="font-serif italic text-teal-300">
                    team&apos;s time
                  </em>
                  ?
                </h2>
                <p className="text-pretty text-base leading-relaxed text-slate-200/75 sm:text-lg">
                  Book a free 15-minute assessment. We will find one pain point
                  and the AI fix for it. If it is not a fit for an agent, we
                  will tell you that too.
                </p>
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <a
                    className={ctaPrimary}
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Book a free 15-minute assessment
                    <ArrowUpRight />
                  </a>
                  <a className={ctaSecondary} href={EMAIL_URL}>
                    Prefer email? Write to Davin
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <footer className="border-t border-white/[0.06] pb-10 pt-12">
          <div className="flex flex-col items-start justify-between gap-4 text-xs text-slate-200/55 sm:flex-row sm:items-center">
            <span>© 2026 Harding Labs. All rights reserved.</span>
            <div className="flex items-center gap-5">
              <a
                className="transition hover:text-white"
                href="https://stagesnap.xyz"
                target="_blank"
                rel="noreferrer"
              >
                StageSnap
              </a>
              <a
                className="transition hover:text-white"
                href="https://vibecation.xyz"
                target="_blank"
                rel="noreferrer"
              >
                Vibecation
              </a>
              <a
                className="transition hover:text-white"
                href="https://davin.io"
                target="_blank"
                rel="noreferrer"
              >
                davin.io
              </a>
            </div>
          </div>
          <div className="@container -mx-6 overflow-hidden sm:-mx-10">
            <p
              aria-hidden
              className="text-outline mt-10 select-none whitespace-nowrap text-center text-[calc(100cqw/7.8)] font-semibold leading-none tracking-tight"
            >
              HARDING LABS
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
