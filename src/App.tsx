import { useState } from 'react';
import {
  Sparkles,
  Cloud,
  Laptop,
  ArrowRight,
  Smartphone,
  ShieldCheck,
  Terminal,
  GitBranch,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PhoneShowcase } from './components/PhoneShowcase';
import { ComputeModes } from './components/ComputeModes';
import { AntigravitySection } from './components/AntigravitySection';
import { WorkflowScenarios } from './components/WorkflowScenarios';
import { HowItWorks } from './components/HowItWorks';
import { FaqSection } from './components/FaqSection';
import { EarlyAccessModal } from './components/EarlyAccessModal';
import { Footer } from './components/Footer';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'cloud' | 'local'>('cloud');

  const openModal = (defaultMode: 'cloud' | 'local' = 'cloud') => {
    setModalMode(defaultMode);
    setModalOpen(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060911] text-slate-100">
      {/* Subtle tactical background texture */}
      <div className="bg-grid-pattern pointer-events-none fixed inset-0 opacity-60" />

      <Navbar onOpenModal={openModal} />

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20">
          {/* Ambient radial highlights */}
          <div className="pointer-events-none absolute top-0 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/12 via-cyan-500/10 to-violet-500/12 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Antigravity on Your Phone • Zero Laptop Required</span>
              </div>

              <h1 className="mt-6 font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                The best of builds,{' '}
                <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
                  right from your pocket.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                No laptop with you—or don&apos;t own one at all? Pocket IDE lets you do more with{' '}
                <span className="font-semibold text-white">Antigravity</span> on your phone.
                Connect securely to your{' '}
                <span className="font-semibold text-cyan-300">local computer</span> or spin up a{' '}
                <span className="font-semibold text-violet-300">cloud-based server</span> anytime
                you&apos;re away to start and ship real projects.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => openModal('cloud')}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/20 transition hover:brightness-110 active:scale-[0.99]"
                >
                  Start a Cloud Project
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openModal('local')}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-cyan-500/10"
                >
                  <Laptop className="h-4 w-4 text-cyan-300" />
                  Connect Local Computer
                </button>
              </div>

              {/* Trust / Core Highlights Strip */}
              <div className="mt-9 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-7 sm:grid-cols-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                    <Smartphone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Phone-First UX</p>
                    <p className="text-[11px] text-slate-400">Built for portrait screens</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Local PC Bridge</p>
                    <p className="text-[11px] text-slate-400">Encrypted home access</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <Cloud className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">4s Cloud Server</p>
                    <p className="text-[11px] text-slate-400">Instant fresh builds</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Phone Column */}
            <div className="lg:col-span-6">
              <PhoneShowcase />
            </div>
          </div>
        </section>

        {/* VALUE BANNER STRIP */}
        <section className="border-y border-white/[0.06] bg-[#080d18]/80 py-6">
          <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-3 sm:px-6">
            <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
              <Terminal className="h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="text-sm font-semibold text-white">Real Builds, Not Toys</p>
                <p className="text-xs text-slate-400">Full Node, Python, Docker &amp; test runners</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
              <Laptop className="h-5 w-5 shrink-0 text-cyan-400" />
              <div>
                <p className="text-sm font-semibold text-white">Pair Your Workstation</p>
                <p className="text-xs text-slate-400">Access local files when away from home</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
              <GitBranch className="h-5 w-5 shrink-0 text-violet-400" />
              <div>
                <p className="text-sm font-semibold text-white">Ship Anywhere</p>
                <p className="text-xs text-slate-400">GitHub push &amp; Vercel deploys from phone</p>
              </div>
            </div>
          </div>
        </section>

        <ComputeModes onOpenModal={openModal} />
        <AntigravitySection />
        <WorkflowScenarios />
        <HowItWorks />
        <FaqSection />

        {/* FINAL CALL TO ACTION */}
        <section className="relative border-t border-white/[0.06] py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-emerald-400/25 bg-gradient-to-br from-emerald-500/15 via-slate-900/95 to-violet-500/15 p-8 text-center shadow-2xl sm:p-12">
              <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 font-mono text-xs font-medium text-emerald-300">
                  Leave the Laptop Bag Behind
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Ready to build your next project from your phone?
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Unlock the full power of Antigravity—connected to your local computer or running on
                  an instant cloud server—wherever you are.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openModal('cloud')}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/20 transition hover:brightness-110"
                  >
                    Launch on Cloud Server
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal('local')}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-cyan-500/10"
                  >
                    Pair Local Computer
                  </button>
                </div>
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
