import { useState } from 'react';
import {
  Sparkles,
  Laptop,
  Cloud,
  CheckCircle2,
  Loader2,
  Paperclip,
  ExternalLink,
  Wifi,
  BatteryCharging,
  ShieldCheck,
} from 'lucide-react';
import { PHONE_SIMULATIONS, type EngineMode } from '../data/landingData';

const MODE_META: Record<
  EngineMode,
  {
    icon: typeof Sparkles;
    pillActive: string;
    badge: string;
    glow: string;
    stepIcon: string;
  }
> = {
  antigravity: {
    icon: Sparkles,
    pillActive:
      'bg-emerald-400/15 text-emerald-300 border-emerald-400/40 shadow-sm shadow-emerald-500/20',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    glow: 'from-emerald-500/25 via-cyan-500/15 to-transparent',
    stepIcon: 'text-emerald-400',
  },
  local: {
    icon: Laptop,
    pillActive:
      'bg-cyan-400/15 text-cyan-300 border-cyan-400/40 shadow-sm shadow-cyan-500/20',
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    glow: 'from-cyan-500/25 via-sky-500/15 to-transparent',
    stepIcon: 'text-cyan-400',
  },
  cloud: {
    icon: Cloud,
    pillActive:
      'bg-violet-400/15 text-violet-300 border-violet-400/40 shadow-sm shadow-violet-500/20',
    badge: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
    glow: 'from-violet-500/25 via-fuchsia-500/15 to-transparent',
    stepIcon: 'text-violet-400',
  },
};

export function PhoneShowcase() {
  const [activeMode, setActiveMode] = useState<EngineMode>('antigravity');
  const sim = PHONE_SIMULATIONS[activeMode];
  const meta = MODE_META[activeMode];

  return (
    <div className="relative mx-auto w-full max-w-[390px]">
      {/* Ambient backdrop glow */}
      <div
        className={`pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-b ${meta.glow} blur-3xl transition-all duration-500`}
      />

      {/* Interactive mode switcher above phone */}
      <div className="relative mb-3.5 grid grid-cols-3 gap-1.5 rounded-2xl border border-white/10 bg-[#0b1120]/90 p-1.5 backdrop-blur-xl">
        {(Object.keys(PHONE_SIMULATIONS) as EngineMode[]).map((modeKey) => {
          const item = PHONE_SIMULATIONS[modeKey];
          const Icon = MODE_META[modeKey].icon;
          const isActive = activeMode === modeKey;

          return (
            <button
              key={modeKey}
              type="button"
              onClick={() => setActiveMode(modeKey)}
              className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                isActive
                  ? MODE_META[modeKey].pillActive
                  : 'border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{item.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Phone Chassis */}
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-[#0a0f1c] p-2.5 shadow-[0_24px_80px_-15px_rgba(0,0,0,0.85)]">
        <div className="relative flex flex-col overflow-hidden rounded-[2rem] border border-white/[0.07] bg-[#060a14]">
          {/* Phone Top Status Bar + Dynamic Island */}
          <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[11px] font-medium text-slate-300">
            <span className="font-mono">9:41</span>
            <div className="h-5 w-24 rounded-full bg-black ring-1 ring-white/10" />
            <div className="flex items-center gap-1.5 text-slate-300">
              <Wifi className="h-3.5 w-3.5" />
              <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
            </div>
          </div>

          {/* App Header */}
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <p className="font-display text-xs font-bold text-white">{sim.targetName}</p>
              </div>
              <p className="mt-0.5 font-mono text-[10px] text-slate-400">{sim.targetSubtitle}</p>
            </div>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${meta.badge}`}
            >
              <ShieldCheck className="h-3 w-3" />
              {sim.badgeText}
            </span>
          </div>

          {/* Interactive Stream Content */}
          <div className="thin-scroll flex max-h-[430px] flex-col gap-3 overflow-y-auto p-3.5">
            {/* User Prompt Bubble */}
            <div className="ml-4 rounded-2xl rounded-tr-sm border border-white/10 bg-slate-800/80 p-3">
              <p className="text-[11px] leading-relaxed text-slate-100">{sim.prompt}</p>
              {sim.attachment && (
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2 py-1 font-mono text-[10px] text-emerald-300">
                  <Paperclip className="h-3 w-3" />
                  {sim.attachment}
                </div>
              )}
            </div>

            {/* Antigravity Live Execution Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-slate-900/85 p-3">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  Build Checklist
                </span>
                <span className="font-mono text-[10px] text-emerald-400">Live Sync</span>
              </div>
              <div className="space-y-2">
                {sim.steps.map((step) => (
                  <div
                    key={step.label}
                    className="flex items-start gap-2 rounded-xl bg-white/[0.03] px-2.5 py-2"
                  >
                    {step.status === 'done' ? (
                      <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${meta.stepIcon}`} />
                    ) : (
                      <Loader2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 animate-spin ${meta.stepIcon}`} />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-slate-100">{step.label}</p>
                      <p className="font-mono text-[10px] text-slate-400">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Compact Terminal Output */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#04070e] p-3 font-mono text-[10px] leading-relaxed">
              {sim.terminalLines.map((line) => (
                <div
                  key={line}
                  className={
                    line.startsWith('$')
                      ? 'text-cyan-300'
                      : line.startsWith('→')
                        ? 'text-emerald-300 font-semibold'
                        : 'text-slate-400'
                  }
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Shipped Result Card */}
            <div className="flex items-center justify-between rounded-2xl border border-emerald-400/25 bg-gradient-to-r from-emerald-500/15 to-cyan-500/10 px-3 py-2.5">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-white">{sim.resultTitle}</p>
                <p className="truncate font-mono text-[10px] text-emerald-300">{sim.resultUrl}</p>
              </div>
              <span className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-400 px-2.5 py-1 text-[10px] font-bold text-slate-950">
                Open
                <ExternalLink className="h-3 w-3" />
              </span>
            </div>
          </div>

          {/* Bottom Pocket Input Bar */}
          <div className="border-t border-white/[0.07] bg-[#090e1a] px-3.5 py-2.5">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
              <span className="text-[11px] text-slate-400">
                Tell Antigravity what to build next...
              </span>
              <span className="rounded-lg bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                Send
              </span>
            </div>
            <div className="mx-auto mt-2.5 h-1 w-24 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </div>
  );
}
