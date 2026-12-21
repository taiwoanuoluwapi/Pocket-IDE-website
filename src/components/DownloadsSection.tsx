import { useState } from 'react';
import {
  Download,
  Sparkles,
  ExternalLink,
  Laptop,
  Smartphone,
  Copy,
  Check,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Globe,
} from 'lucide-react';
import {
  CONNECTOR_COMMANDS,
  CONNECTOR_FRIENDLY_STEPS,
  REPO_LINKS,
  WEB_APP_URL,
} from '../data/landingData';

export function DownloadsSection() {
  const [showCli, setShowCli] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const copyCmd = async (cmd: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      setCopiedIdx(null);
    }
  };

  return (
    <section
      id="downloads"
      className="scroll-mt-20 border-t border-[#33363d] bg-[#121317] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
            Get Pocket IDE on your phone—and connect your desktop if you want
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">
            Start building right on your phone with the mobile app, or add the lightweight Desktop
            Connector to link your computer at home.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Mobile App Download Card */}
          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#a8c7fa]/35 bg-[#1b1c21] p-5 sm:p-7 lg:col-span-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-[#a8c7fa]/30 bg-[#1f3155] px-3 py-1 text-xs font-semibold text-[#a8c7fa]">
                  <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Mobile app
                </span>
                <span className="text-xs font-medium text-[#6dd58c]">Latest release</span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-[#e6e7eb]">
                Pocket IDE for Android &amp; iOS
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">
                Download the latest Android app right from our releases—no laptop setup needed to
                get started.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={REPO_LINKS.latestApk}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#a8c7fa] px-4 py-3.5 text-center text-sm font-bold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1b1c21]"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download for Android</span>
                </a>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href="/#pricing"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#33363d] bg-[#26282e] px-3 py-2.5 text-xs font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
                    Free &amp; Premium plans
                  </a>
                  <a
                    href={REPO_LINKS.allReleases}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#33363d] bg-[#26282e] px-3 py-2.5 text-xs font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                  >
                    All releases
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#9ba0a9]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#33363d] bg-[#121317] p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#e6e7eb]">
                <Globe className="h-4 w-4 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
                On an iPhone or iPad?
              </p>
              <p className="mt-1 break-words text-xs leading-relaxed text-[#9ba0a9]">
                Use the web app in Safari. It works like the Android app, with nothing to install.
              </p>
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#33363d] bg-[#26282e] px-4 py-2.5 text-xs font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
              >
                Open the web app
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#9ba0a9]" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Desktop Antigravity Connector Card */}
          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 sm:p-7 lg:col-span-7">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-[#6dd58c]/35 bg-[#173823] px-3 py-1 text-xs font-semibold text-[#6dd58c]">
                  <Laptop className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Desktop Antigravity Connector
                </span>
                <span className="text-xs text-[#9ba0a9]">Optional • Mac, Windows &amp; Linux</span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-[#e6e7eb]">
                Use your home or work computer from your phone
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">
                If you already have projects on a desktop, install the Connector once so your phone
                can continue working on them while you are away.
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={REPO_LINKS.connectorPage}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#a8c7fa] px-4 py-2.5 text-xs font-bold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Download Desktop Connector
                </a>
                <a
                  href={REPO_LINKS.connectorPage}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#33363d] bg-[#26282e] px-4 py-2.5 text-xs font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] sm:w-auto"
                >
                  Connector guide
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#9ba0a9]" aria-hidden="true" />
                </a>
              </div>

              {/* Plain-English 3 Steps */}
              <div className="mt-6 space-y-2.5">
                {CONNECTOR_FRIENDLY_STEPS.map((step, idx) => (
                  <div
                    key={step.title}
                    className="flex items-start gap-3 rounded-xl border border-[#33363d] bg-[#121317] p-3.5"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1f3155] text-xs font-bold text-[#a8c7fa] tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#e6e7eb]">{step.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#9ba0a9]">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Optional Developer Commands Toggle */}
              <div className="mt-4">
                <button
                  type="button"
                  aria-expanded={showCli}
                  onClick={() => setShowCli((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#33363d] bg-[#121317] px-3 py-2 text-xs font-medium text-[#a8c7fa] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                >
                  {showCli ? 'Hide setup commands' : 'Show quick terminal commands'}
                  {showCli ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                {showCli && (
                  <div className="mt-3 space-y-2">
                    {CONNECTOR_COMMANDS.map((item, idx) => {
                      const isCopied = copiedIdx === idx;
                      return (
                        <div
                          key={item.title}
                          className="min-w-0 overflow-hidden rounded-xl border border-[#33363d] bg-[#0c0d10] p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="min-w-0 text-xs font-medium text-[#e6e7eb]">
                              {item.title}
                            </p>
                            <button
                              type="button"
                              onClick={() => copyCmd(item.command, idx)}
                              aria-label={
                                isCopied ? 'Command copied' : `Copy ${item.title} command`
                              }
                              className="inline-flex shrink-0 items-center gap-1 rounded border border-[#33363d] bg-[#1b1c21] px-2 py-1 text-[11px] font-medium text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                            >
                              {isCopied ? (
                                <Check className="h-3 w-3 text-[#6dd58c]" aria-hidden="true" />
                              ) : (
                                <Copy className="h-3 w-3 text-[#a8c7fa]" aria-hidden="true" />
                              )}
                              {isCopied ? 'Copied' : 'Copy'}
                            </button>
                          </div>
                          <pre
                            translate="no"
                            className="thin-scroll mt-2 max-w-full overflow-x-auto whitespace-pre-wrap break-all font-mono text-[11px] leading-relaxed text-[#c9d1d9] sm:whitespace-pre sm:break-normal"
                          >
                            <code>{item.command}</code>
                          </pre>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#6dd58c]/25 bg-[#173823]/60 px-4 py-3 text-xs leading-relaxed text-[#e6e7eb]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6dd58c]" aria-hidden="true" />
              <span className="min-w-0 break-words">
                Private by design: your sign-in stays on your own computer, and Pocket IDE only ever
                touches the specific folder you choose to share.
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
