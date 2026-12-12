import { useState } from 'react';
import {
  Download,
  ExternalLink,
  Laptop,
  Smartphone,
  Copy,
  Check,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { CONNECTOR_STEPS, REPO_LINKS } from '../data/landingData';

export function DownloadsSection() {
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
            Download Pocket IDE and Desktop Antigravity Connector
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">
            Grab the signed Android release directly from the repository, or install Pocket IDE
            Connector on Windows, macOS, or Linux to pair your desktop Antigravity CLI.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Mobile Release Card */}
          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#a8c7fa]/35 bg-[#1b1c21] p-5 sm:p-7 lg:col-span-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-[#a8c7fa]/30 bg-[#1f3155] px-3 py-1 text-xs font-semibold text-[#a8c7fa]">
                  <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Android release
                </span>
                <span translate="no" className="font-mono text-xs text-[#6dd58c]">
                  build-2
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-[#e6e7eb]">
                Pocket IDE mobile app
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">
                Built with Expo and signed with the project’s EAS key so new builds install cleanly
                right over previous versions.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={REPO_LINKS.latestApk}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#a8c7fa] px-4 py-3.5 text-center text-sm font-bold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1b1c21]"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download pocket-ide.apk</span>
                </a>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={REPO_LINKS.build2Apk}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#33363d] bg-[#26282e] px-3 py-2.5 text-xs font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
                    Direct build-2 APK
                  </a>
                  <a
                    href={REPO_LINKS.allReleases}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#33363d] bg-[#26282e] px-3 py-2.5 text-xs font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                  >
                    All GitHub releases
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#9ba0a9]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#33363d] bg-[#121317] p-4 text-xs leading-relaxed text-[#9ba0a9]">
              <p className="font-semibold text-[#e6e7eb]">iOS &amp; source builds</p>
              <p className="mt-1 break-words">
                For iPhone/iPad, build directly from{' '}
                <a
                  href={REPO_LINKS.repo}
                  target="_blank"
                  rel="noreferrer"
                  translate="no"
                  className="break-all font-medium text-[#a8c7fa] underline decoration-[#a8c7fa]/40 underline-offset-2 hover:text-[#bdd6fc]"
                >
                  taiwoanuoluwapi/pocket-ide
                </a>{' '}
                using <code translate="no" className="break-all">eas build -p ios --profile production</code>.
              </p>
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
                <span translate="no" className="font-mono text-xs text-[#9ba0a9]">
                  pocket-connector v0.2.9 • Node.js 22+
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold text-[#e6e7eb]">
                Connect your Windows, macOS, or Linux desktop
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">
                Runs locally next to the official <code translate="no">agy</code> CLI over ACP,
                pairs with a 3-pair QR code, and isolates credentials with{' '}
                <code translate="no">guard.mjs</code>.
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={REPO_LINKS.connectorArchive}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#a8c7fa] px-4 py-2.5 text-xs font-bold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Download Connector &amp; Repo (.zip)
                </a>
                <a
                  href={REPO_LINKS.connectorDir}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#33363d] bg-[#26282e] px-4 py-2.5 text-xs font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] sm:w-auto"
                >
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
                  Open connector/ on GitHub
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#9ba0a9]" aria-hidden="true" />
                </a>
              </div>

              {/* 4 Copyable Setup Steps */}
              <div className="mt-6 space-y-2.5">
                {CONNECTOR_STEPS.map((step, idx) => {
                  const isCopied = copiedIdx === idx;
                  return (
                    <div
                      key={step.title}
                      className="min-w-0 overflow-hidden rounded-xl border border-[#33363d] bg-[#0c0d10] p-3"
                    >
                      <div className="flex items-start justify-between gap-2 sm:items-center">
                        <p className="min-w-0 text-xs font-medium text-[#e6e7eb]">
                          <span className="mr-1.5 font-mono text-[#a8c7fa] tabular-nums">
                            {idx + 1}.
                          </span>
                          {step.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => copyCmd(step.command, idx)}
                          aria-label={
                            isCopied ? `Copied step ${idx + 1}` : `Copy step ${idx + 1} command`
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
                        <code>{step.command}</code>
                      </pre>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#6dd58c]/25 bg-[#173823]/60 px-4 py-3 text-xs leading-relaxed text-[#e6e7eb]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6dd58c]" aria-hidden="true" />
              <span className="min-w-0 break-words">
                Your Antigravity sign-in stays strictly inside the official{' '}
                <code translate="no">agy</code> CLI on your machine. The relay only forwards
                end-to-end encrypted payloads.
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
