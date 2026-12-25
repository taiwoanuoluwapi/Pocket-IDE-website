import { Download, ExternalLink, Globe, Smartphone } from 'lucide-react';
import { REPO_LINKS, WEB_APP_URL } from '../data/landingData';

export function DownloadsSection() {
  return (
    <section id="downloads" className="scroll-mt-20 border-t border-[#2f313b] bg-[#17181e] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">Get Pocket IDE</h2>
          <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">Install it on Android, or open it in a browser on anything else.</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="flex min-w-0 flex-col rounded-2xl border border-[#cdbdff]/40 bg-[#2b2450]/50 p-6 sm:p-8">
            <Smartphone className="h-6 w-6 text-[#cdbdff]" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-bold text-[#e6e7eb]">Android</h3>
            <p className="mt-2 mb-7 text-sm leading-relaxed text-[#9ba0a9] sm:text-base">
              Download the app file and open it to install. Your phone may ask you to allow installs from your browser first.
            </p>
            <a
              href={REPO_LINKS.latestApk}
              className="mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#cdbdff] px-5 py-3 text-sm font-bold text-[#2a1a66] transition-colors hover:bg-[#ddd2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17181e]"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              Download Android APK
            </a>
          </article>

          <article className="flex min-w-0 flex-col rounded-2xl border border-[#2f313b] bg-[#0e0f13] p-6 sm:p-8">
            <Globe className="h-6 w-6 text-[#cdbdff]" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-bold text-[#e6e7eb]">iPhone, iPad and computers</h3>
            <p className="mt-2 mb-7 text-sm leading-relaxed text-[#9ba0a9] sm:text-base">
              Use the web app with nothing to install. On iPhone, add it to your Home Screen from Safari and it opens like an app.
            </p>
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#2f313b] bg-[#22232b] px-5 py-3 text-sm font-semibold text-[#e6e7eb] transition-colors hover:border-[#cdbdff]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]"
            >
              Open web app
              <ExternalLink className="h-4 w-4 shrink-0 text-[#9ba0a9]" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
