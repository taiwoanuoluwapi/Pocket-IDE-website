import { useState } from 'react';
import { ArrowUpRight, Laptop, Cloud } from 'lucide-react';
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
    <div className="architectural-grid relative min-h-screen overflow-x-hidden bg-[#09090B] text-[#F4F3EE]">
      <Navbar onOpenModal={openModal} />

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 border-l-2 border-[#FF4D1C] pl-3 font-mono text-xs text-zinc-300">
                <span>PHONE-FIRST ENGINEERING</span>
                <span className="text-zinc-600">/</span>
                <span className="text-[#10D98D]">ANTIGRAVITY READY</span>
              </div>

              <h1 className="mt-6 text-4xl leading-[1.03] font-extrabold tracking-[-0.03em] text-[#F4F3EE] sm:text-6xl">
                Full-power builds,{' '}
                <span className="font-serif-editorial text-5xl font-normal italic text-zinc-300 sm:text-[4.25rem]">
                  without a laptop.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
                Pocket IDE puts <span className="font-semibold text-white">Antigravity</span> in
                your hand. Connect securely to your{' '}
                <span className="font-semibold text-white">local computer</span> when you&apos;re
                away from your desk, or launch a{' '}
                <span className="font-semibold text-white">cloud-based server</span> in seconds to
                start and ship brand-new projects from your phone.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => openModal('cloud')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF4D1C] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#ff6238] active:scale-[0.99]"
                >
                  <Cloud className="h-4 w-4" />
                  Launch Cloud Server
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openModal('local')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-[#121318] px-6 py-3.5 text-sm font-semibold text-[#F4F3EE] transition hover:border-zinc-500"
                >
                  <Laptop className="h-4 w-4 text-[#10D98D]" />
                  Connect Local Computer
                </button>
              </div>

              {/* Crisp Telemetry Spec Strip */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-800/90 pt-6 font-mono">
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase">Cloud Boot</p>
                  <p className="mt-1 text-base font-bold text-white">~3.8 sec</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase">Local Tunnel</p>
                  <p className="mt-1 text-base font-bold text-[#10D98D]">E2E WireGuard</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 uppercase">Agent Engine</p>
                  <p className="mt-1 text-base font-bold text-white">Antigravity</p>
                </div>
              </div>
            </div>

            {/* Interactive Hardware Device Column */}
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

        {/* FINAL CTA BAND */}
        <section className="border-t border-zinc-800/80 py-20 sm:py-28">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-8 rounded-2xl border border-zinc-800 bg-[#0E0F13] p-8 sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold tracking-widest text-[#FF4D1C] uppercase">
                  Ready When You Are
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Leave the laptop behind. Keep shipping your best builds.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Run Antigravity against your local workstation or an instant cloud server—built
                  specifically for life away from a desk.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={() => openModal('cloud')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF4D1C] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#ff6238]"
                >
                  Start Cloud Project
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openModal('local')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-[#14151B] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-zinc-500"
                >
                  Pair Local Computer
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
