import { useState } from 'react';
import { Download, Laptop, ExternalLink } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PhoneShowcase } from './components/PhoneShowcase';
import { ArchitectureFlow } from './components/ArchitectureFlow';
import { BentoCapabilities } from './components/BentoCapabilities';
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
        <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <a
                href={REPO_LINKS.latestRelease}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#a8c7fa]/30 bg-[#1f3155] px-3.5 py-1.5 text-xs font-medium text-[#a8c7fa] transition-colors hover:border-[#a8c7fa]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
              >
                <span className="h-2 w-2 rounded-full bg-[#6dd58c]" aria-hidden="true" />
                <span>Release build-2 available on GitHub</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>

              <h1 className="mt-5 text-4xl leading-[1.06] font-extrabold tracking-[-0.03em] text-[#e6e7eb] sm:text-5xl lg:text-[3.5rem]">
                Build with Antigravity from your phone, without a laptop
              </h1>

              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#9ba0a9] sm:text-lg">
                Pocket IDE pairs your Android or iOS phone with{' '}
                <span translate="no" className="font-semibold text-[#e6e7eb]">
                  Antigravity
                </span>
                —either in the cloud via your own GitHub Actions runner when you have no laptop, or
                on your computer through the desktop Connector.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={REPO_LINKS.latestApk}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#a8c7fa] px-6 py-3.5 text-sm font-bold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121317]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Android APK
                </a>
                <button
                  type="button"
                  onClick={() => openModal('local')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#33363d] bg-[#1b1c21] px-6 py-3.5 text-sm font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 hover:bg-[#26282e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                >
                  <Laptop className="h-4 w-4 text-[#a8c7fa]" aria-hidden="true" />
                  Desktop Connector
                </button>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#33363d] pt-6 tabular-nums">
                <div>
                  <dt className="text-xs text-[#9ba0a9]">Cloud Mode</dt>
                  <dd className="mt-1 text-base font-bold text-[#a8c7fa]">GitHub Actions</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#9ba0a9]">Connector</dt>
                  <dd translate="no" className="mt-1 text-base font-bold text-[#6dd58c]">
                    v0.2.9 (ACP)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#9ba0a9]">Encryption</dt>
                  <dd className="mt-1 text-base font-bold text-[#e6e7eb]">NaCl E2EE</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <PhoneShowcase />
            </div>
          </div>
        </section>

        <ArchitectureFlow onOpenModal={openModal} />
        <BentoCapabilities />
        <ComputeModes onOpenModal={openModal} />
        <DownloadsSection />
        <WorkflowScenarios />
        <FaqSection />

        <section className="border-t border-[#33363d] bg-[#1b1c21] py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[#a8c7fa]/30 bg-[#1f3155] p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
                  Ready to build without carrying a laptop?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#e6e7eb]/85 sm:text-base">
                  Download the latest release APK for your phone and pair the desktop Antigravity
                  Connector whenever you want your workstation at hand.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={REPO_LINKS.latestApk}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#a8c7fa] px-6 py-3.5 text-sm font-bold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Android APK
                </a>
                <a
                  href={REPO_LINKS.connectorArchive}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#a8c7fa]/40 bg-[#121317] px-6 py-3.5 text-sm font-semibold text-[#e6e7eb] transition-colors hover:bg-[#1b1c21] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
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
