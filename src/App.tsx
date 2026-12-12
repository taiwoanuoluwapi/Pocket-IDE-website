import { useState } from 'react';
import { Download, Laptop, ExternalLink } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PhoneShowcase } from './components/PhoneShowcase';
import { ArchitectureFlow } from './components/ArchitectureFlow';
import { BentoCapabilities } from './components/BentoCapabilities';
import { CompanionIntegrations } from './components/CompanionIntegrations';
import { ComputeModes } from './components/ComputeModes';
import { DownloadsSection } from './components/DownloadsSection';
import { WorkflowScenarios } from './components/WorkflowScenarios';
import { FaqSection } from './components/FaqSection';
import { EarlyAccessModal } from './components/EarlyAccessModal';
import { Footer } from './components/Footer';
import { REPO_LINKS, type ComputeTarget } from './data/landingData';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ComputeTarget>('cloud');

  const openModal = (defaultMode: ComputeTarget = 'cloud') => {
    setModalMode(defaultMode);
    setModalOpen(true);
  };

  return (
    <div className="blueprint-grid relative min-h-screen overflow-x-hidden bg-[#121317] text-[#e6e7eb]">
      <Navbar onOpenModal={openModal} />

      <main id="main-content">
        <section className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-6">
              <a
                href={REPO_LINKS.latestRelease}
                target="_blank"
                rel="noreferrer"
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#a8c7fa]/30 bg-[#1f3155] px-3.5 py-1.5 text-xs font-medium text-[#a8c7fa] transition-colors hover:border-[#a8c7fa]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#6dd58c]" aria-hidden="true" />
                <span className="truncate">Release build-2 available on GitHub</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>

              <h1 className="mt-5 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#e6e7eb] sm:text-5xl lg:text-[3.5rem]">
                Do more with your phone. Build and ship from anywhere.
              </h1>

              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#9ba0a9] sm:text-lg">
                Don&apos;t have a laptop, or want to move freely without carrying your workstation
                around? Pocket IDE brings your workstation to you—anytime, anywhere—bringing the
                power of{' '}
                <span translate="no" className="font-semibold text-[#e6e7eb]">
                  Antigravity
                </span>{' '}
                to your mobile space with cloud servers, GitHub Codespaces, and your favourite MCP
                tools.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={REPO_LINKS.latestApk}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#a8c7fa] px-6 py-3.5 text-sm font-bold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121317] sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Download Android APK
                </a>
                <button
                  type="button"
                  onClick={() => openModal('local')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#33363d] bg-[#1b1c21] px-6 py-3.5 text-sm font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 hover:bg-[#26282e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] sm:w-auto"
                >
                  <Laptop className="h-4 w-4 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
                  Desktop Connector
                </button>
              </div>

              <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[#33363d] pt-6 tabular-nums sm:grid-cols-3">
                <div className="min-w-0">
                  <dt className="text-xs text-[#9ba0a9]">Cloud &amp; Codespaces</dt>
                  <dd className="mt-1 text-base font-bold text-[#a8c7fa]">Run anywhere</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-[#9ba0a9]">Antigravity + MCPs</dt>
                  <dd className="mt-1 text-base font-bold text-[#6dd58c]">Full connectivity</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-[#9ba0a9]">Desktop Link</dt>
                  <dd translate="no" className="mt-1 text-base font-bold text-[#e6e7eb]">
                    v0.2.9 (ACP)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <PhoneShowcase />
            </div>
          </div>
        </section>

        <ArchitectureFlow onOpenModal={openModal} />
        <BentoCapabilities />
        <CompanionIntegrations />
        <ComputeModes onOpenModal={openModal} />
        <DownloadsSection />
        <WorkflowScenarios />
        <FaqSection />

        <section className="border-t border-[#33363d] bg-[#1b1c21] py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[#a8c7fa]/30 bg-[#1f3155] p-6 sm:p-12 lg:flex-row lg:items-center">
              <div className="min-w-0 max-w-xl">
                <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
                  Never pause a working session. Keep building on the go.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#e6e7eb]/85 sm:text-base">
                  Build and ship products from anywhere in the world using just your phone—bringing
                  the power of Antigravity, cloud servers, GitHub Codespaces, and your favourite MCP
                  tools into your mobile space.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={REPO_LINKS.latestApk}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#a8c7fa] px-6 py-3.5 text-sm font-bold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Download Android APK
                </a>
                <a
                  href={REPO_LINKS.connectorArchive}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#a8c7fa]/40 bg-[#121317] px-6 py-3.5 text-sm font-semibold text-[#e6e7eb] transition-colors hover:bg-[#1b1c21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] sm:w-auto"
                >
                  Download Desktop Connector
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <EarlyAccessModal
        open={modalOpen}
        defaultMode={modalMode}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
