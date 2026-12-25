import { ArrowUpRight, Check, Download } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroPhones } from './components/HeroPhones';
import { ProjectManagerSection } from './components/ProjectManagerSection';
import { ArchitectureFlow } from './components/ArchitectureFlow';
import { BentoCapabilities } from './components/BentoCapabilities';
import { CompanionIntegrations } from './components/CompanionIntegrations';
import { MixAis } from './components/MixAis';
import { WorkTogether } from './components/WorkTogether';
import { DownloadsSection } from './components/DownloadsSection';
import { WorkflowScenarios } from './components/WorkflowScenarios';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { REPO_LINKS, WEB_APP_URL } from './data/landingData';

export function App() {
  return (
    <div className="soft-ambient-bg relative min-h-screen overflow-x-hidden bg-[#08080c] text-[#f6f6fa]">
      <Navbar />

      <main id="main-content">
        <section className="relative pt-4 pb-16 sm:pt-14 sm:pb-24 lg:pt-16">
          <div aria-hidden="true" className="hero-grid-overlay pointer-events-none absolute inset-0" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-5 sm:gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#c8b6ff]/25 bg-[#c8b6ff]/[0.09] px-3.5 py-1.5 text-xs font-medium text-[#e4dbff] sm:text-[13px]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#6ee7b7] shadow-[0_0_12px_#6ee7b7]" aria-hidden="true" />
                <span className="truncate">Android · Web · Cloud<span className="hidden sm:inline"> workspaces</span></span>
              </div>

              <h1 className="mt-4 sm:mt-6 bg-gradient-to-b from-white via-[#f5f3ff] to-[#d2c8f5] bg-clip-text text-[clamp(2rem,10vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.042em] text-transparent sm:text-6xl lg:text-[4.25rem]">
                Run your whole product from your phone.
              </h1>

              <p className="mt-3 sm:mt-6 max-w-[54ch] text-base leading-snug sm:leading-relaxed text-[#a1a1b5] sm:text-lg lg:text-[1.2rem]">
                Build, review, and ship real GitHub projects with{' '}
                <strong className="font-medium text-[#f6f6fa]">Antigravity, Codex, or Claude</strong>—no laptop required.
              </p>

              <div className="mt-5 sm:mt-8 flex flex-col gap-2 sm:gap-3 sm:flex-row">
                <a
                  href={REPO_LINKS.latestApk}
                  className="inline-flex h-12 sm:h-[54px] w-full items-center justify-center gap-2.5 rounded-[14px] bg-[#c8b6ff] px-6 text-[15px] font-semibold text-[#140f24] shadow-[0_10px_30px_rgba(200,182,255,0.22)] transition-colors hover:bg-[#ddd2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080c] sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Download Android APK
                </a>
                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 sm:h-[54px] w-full items-center justify-center gap-2 rounded-[14px] border border-white/[0.09] bg-white/[0.04] px-6 text-[15px] font-semibold text-[#f6f6fa] transition-colors hover:border-[#c8b6ff]/50 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff] sm:w-auto"
                >
                  Open web app
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <ul className="mt-4 flex flex-wrap justify-between max-[360px]:justify-center gap-x-2 gap-y-2 text-xs sm:mt-9 sm:justify-start sm:gap-x-6 sm:border-t sm:border-white/[0.07] sm:pt-6 sm:text-sm text-[#a1a1b5]">
                {['Your own AIs', 'Auto-pauses', 'Encrypted sync'].map((t) => (
                  <li key={t} className="flex items-center gap-1 sm:gap-2">
                    <span className="flex sm:h-4.5 sm:w-4.5 shrink-0 items-center justify-center rounded-full sm:bg-[#6ee7b7]/15 text-[#6ee7b7]">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <HeroPhones />
            </div>
          </div>
        </section>

        <ProjectManagerSection />
        <ArchitectureFlow />
        <MixAis />
        <WorkflowScenarios />
        <BentoCapabilities />
        <CompanionIntegrations />
        <WorkTogether />
        <DownloadsSection />
        <PricingSection />
        <FaqSection />

        <section className="border-t border-white/[0.07] bg-[#0d0d14] py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-8 rounded-3xl border border-[#c8b6ff]/30 bg-gradient-to-br from-[#c8b6ff]/[0.12] via-[#141320] to-[#111119] p-7 sm:p-12 lg:flex-row lg:items-center">
              <div className="min-w-0 max-w-xl">
                <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#f6f6fa] sm:text-4xl">
                  Your next idea doesn&apos;t need a laptop.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#c4c4d4] sm:text-base">
                  Send your first message from your phone or browser and see it working in minutes. Free to start.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={REPO_LINKS.latestApk}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#c8b6ff] px-6 text-sm font-bold text-[#140f24] transition-colors hover:bg-[#ddd2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff] sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Download Android APK
                </a>
                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/35 px-6 text-sm font-semibold text-[#f6f6fa] transition-colors hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff] sm:w-auto"
                >
                  Open web app
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
