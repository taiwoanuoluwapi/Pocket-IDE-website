export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#070709] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#10D98D]" />
          <span className="text-sm font-bold text-[#F4F3EE]">Pocket IDE</span>
          <span className="font-mono text-xs text-zinc-500">Build without a laptop.</span>
        </div>

        <div className="flex flex-wrap justify-center gap-6 font-mono text-xs text-zinc-500">
          <a href="#architecture" className="hover:text-white">
            Architecture
          </a>
          <a href="#antigravity" className="hover:text-white">
            Antigravity
          </a>
          <a href="#compare" className="hover:text-white">
            Cloud vs Local
          </a>
          <a href="#scenarios" className="hover:text-white">
            Scenarios
          </a>
          <a href="#faq" className="hover:text-white">
            FAQ
          </a>
        </div>

        <p className="font-mono text-xs text-zinc-600">© {new Date().getFullYear()} Pocket IDE</p>
      </div>
    </footer>
  );
}
