export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#F7F8FA] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <span translate="no" className="text-sm font-bold text-slate-900">
            Pocket IDE
          </span>
          <span className="text-xs text-slate-500">Software builds from your phone</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-6 text-xs text-slate-600">
          <a
            href="#architecture"
            className="rounded transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
          >
            How it connects
          </a>
          <a
            href="#antigravity"
            className="rounded transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
          >
            Antigravity
          </a>
          <a
            href="#compare"
            className="rounded transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
          >
            Cloud &amp; local
          </a>
          <a
            href="#scenarios"
            className="rounded transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
          >
            Scenarios
          </a>
          <a
            href="#faq"
            className="rounded transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
          >
            FAQ
          </a>
        </nav>

        <p className="text-xs text-slate-500 tabular-nums">
          © {new Date().getFullYear()} Pocket IDE
        </p>
      </div>
    </footer>
  );
}
