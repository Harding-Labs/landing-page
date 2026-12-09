import Link from "next/link";
import ArrowUpRight from "@/components/ArrowUpRight";
import CallLink from "@/components/CallLink";
import HardingMark from "@/components/HardingMark";

// "/#section" scrolls in place on the home page and navigates home from
// every other page.
const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/blueprint", label: "Free blueprint" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <HardingMark className="h-7 w-7" data-splash-target="mark" />
          <span className="text-sm font-semibold tracking-[0.18em] uppercase" data-splash-target="name">
            Harding Labs
          </span>
        </Link>
        <div className="flex items-center gap-6 text-sm text-slate-200/70">
          <div className="hidden items-center gap-6 sm:flex">
            {navLinks.map((link) => (
              <Link key={link.href} className="transition hover:text-white" href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <CallLink
            from="header"
            className="group inline-flex items-center gap-1.5 rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-1.5 text-xs font-semibold text-teal-200 transition hover:border-teal-300/60 hover:bg-teal-300/20"
          >
            Book a call
            <ArrowUpRight />
          </CallLink>
        </div>
      </nav>
    </header>
  );
}
