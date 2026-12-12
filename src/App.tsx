import { useState } from 'react';
import { Cloud, Laptop } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PhoneShowcase } from './components/PhoneShowcase';
import { ArchitectureFlow } from './components/ArchitectureFlow';
import { BentoCapabilities } from './components/BentoCapabilities';
import { ComputeModes } from './components/ComputeModes';
import { WorkflowScenarios } from './components/WorkflowScenarios';
import { FaqSection } from './components/FaqSection';
import { EarlyAccessModal } from './components/EarlyAccessModal';
import { Footer } from './components/Footer';
import type { ComputeTarget } from './data/landingData';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ComputeTarget>('cloud');

  const openModal = (defaultMode: ComputeTarget = 'cloud') => {
    setModalMode(defaultMode);
    setModalOpen(true);
  };

  return (
    <div className="studio-grid relative min-h-screen overflow-x-hidden bg-[#F7F8FA] text-[#0F172A]">
      <Navbar onOpenModal={openModal} />

      <main id="main-content">
        {/* Hero */}
        <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#0B5FFF]">
                Built for phone-only builders and life away from a desk
              </p>

              <h1 className="mt-4 text-4xl leading-[1.06] font-extrabold tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[3.5rem]">
                Ship real software builds without a laptop
              </h1>

              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-slate-600 sm:text-lg">
                Pocket IDE brings <span translate="no" className="font-semibold text-slate-900">Antigravity</span>{' '}
                to your phone with real build servers behind it. Connect securely to your local
                computer when you are away, or launch a cloud server in seconds to start new
                projects from anywhere.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => openModal('cloud')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B5FFF] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#094ED6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F8FA]"
                >
                  <Cloud className="h-4 w-4" aria-hidden="true" />
                  Start cloud build
                </button>
                <button
                  type="button"
                  onClick={() => openModal('local')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
                >
                  <Laptop className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                  Pair local computer
                </button>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 tabular-nums">
                <div>
                  <dt className="text-xs text-slate-500">Cloud startup</dt>
                  <dd className="mt-1 text-base font-bold text-slate-900">4 seconds</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Local access</dt>
                  <dd className="mt-1 text-base font-bold text-[#0D9488]">Encrypted tunnel</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Build agent</dt>
                  <dd translate="no" className="mt-1 text-base font-bold text-slate-900">
                    Antigravity
                  </dd>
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
        <WorkflowScenarios />
        <FaqSection />

        {/* Closing Call to Action */}
        <section className="border-t border-slate-200 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-8 rounded-2xl border border-slate-200 bg-[#0B1120] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Leave the laptop bag behind and keep shipping
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Run Antigravity on your local computer or on an instant cloud server right from
                  your phone.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={() => openModal('cloud')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B5FFF] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                >
                  Start cloud build
                </button>
                <button
                  type="button"
                  onClick={() => openModal('local')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                >
                  Pair local computer
                </button>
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
