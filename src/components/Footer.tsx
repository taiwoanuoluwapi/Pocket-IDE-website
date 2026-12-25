import { REPO_LINKS, WEB_APP_URL } from '../data/landingData';

export function Footer() {
  return (
    <footer className="border-t border-[#2f313b] bg-[#0e0f13] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 sm:px-6">

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-[#9ba0a9]">
          <a
            href="/#architecture"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]"
          >
            How it works
          </a>
          <a
            href="/#ais"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]"
          >
            Mix AIs
          </a>
          <a
            href="/#integrations"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]"
          >
            MCP &amp; apps
          </a>
          <a
            href="/#downloads"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]"
          >
            Downloads
          </a>
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]"
          >
            Web app
          </a>
          <a
            href={REPO_LINKS.allReleases}
            target="_blank"
            rel="noreferrer"
            className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]"
          >
            GitHub Releases
          </a>
          <a href="/#pricing" className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]">
            Plans
          </a>
          <a href="/account" className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]">
            Account
          </a>
          <a href="/terms" className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]">
            Terms
          </a>
          <a href="/privacy" className="rounded transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]">
            Privacy
          </a>
        </nav>

        <div className="flex w-full flex-col items-center justify-between gap-3 border-t border-[#2f313b] pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#9ba0a9]">
            <span translate="no" className="mr-2 text-sm font-bold whitespace-nowrap text-[#e6e7eb]">
              Pocket IDE
            </span>
            Not affiliated with or endorsed by Google, OpenAI or Anthropic.
          </p>
          <p className="text-xs whitespace-nowrap text-[#9ba0a9] tabular-nums">© {new Date().getFullYear()} Pocket IDE</p>
        </div>
      </div>
    </footer>
  );
}
