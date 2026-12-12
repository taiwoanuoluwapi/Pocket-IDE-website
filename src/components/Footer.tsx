import { REPO_LINKS } from '../data/landingData';

export function Footer() {
  return (
    <footer className="border-t border-[#33363d] bg-[#121317] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <span translate="no" className="text-sm font-bold text-[#e6e7eb]">
            Pocket IDE
          </span>
          <span className="text-xs text-[#9ba0a9]">Not affiliated with or endorsed by Google.</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-6 text-xs text-[#9ba0a9]">
          <a
            href="#architecture"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
          >
            How it connects
          </a>
          <a
            href="#integrations"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
          >
            MCP &amp; apps
          </a>
          <a
            href="#downloads"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
          >
            Downloads
          </a>
          <a
            href={REPO_LINKS.allReleases}
            target="_blank"
            rel="noreferrer"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
          >
            GitHub Releases
          </a>
          <a
            href={REPO_LINKS.connectorDir}
            target="_blank"
            rel="noreferrer"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
          >
            Desktop Connector
          </a>
        </nav>

        <p className="text-xs text-[#9ba0a9] tabular-nums">
          © {new Date().getFullYear()} Pocket IDE
        </p>
      </div>
    </footer>
  );
}
