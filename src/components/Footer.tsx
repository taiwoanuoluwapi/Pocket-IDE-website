import { Terminal } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#04070e] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/10">
            <Terminal className="h-4 w-4 text-emerald-400" />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-white">Pocket IDE</p>
            <p className="text-xs text-slate-400">
              Best-in-class builds from your phone — local bridge or cloud server.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <a href="#modes" className="transition hover:text-white">
            Compute Modes
          </a>
          <a href="#antigravity" className="transition hover:text-white">
            Antigravity
          </a>
          <a href="#scenarios" className="transition hover:text-white">
            Use Cases
          </a>
          <a href="#faq" className="transition hover:text-white">
            FAQ
          </a>
        </div>

        <p className="font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} Pocket IDE
        </p>
      </div>
    </footer>
  );
}
