export default function SiteFooter() {
  return (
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
  );
}
