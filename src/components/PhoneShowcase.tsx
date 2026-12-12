import { useEffect, useState } from 'react';
import {
  Cloud,
  Laptop,
  Check,
  Paperclip,
  RotateCcw,
  Terminal,
  FileDiff,
  Globe,
  ExternalLink,
} from 'lucide-react';
import { DEMO_TASKS, type PhoneTab } from '../data/landingData';

export function PhoneShowcase() {
  const [taskIdx, setTaskIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<PhoneTab>('agent');
  const [visibleSteps, setVisibleSteps] = useState(4);
  const [runNonce, setRunNonce] = useState(0);

  const task = DEMO_TASKS[taskIdx];

  useEffect(() => {
    setVisibleSteps(1);
    const timers = [1, 2, 3].map((step) =>
      setTimeout(() => {
        setVisibleSteps(step + 1);
      }, step * 380),
    );
    return () => timers.forEach(clearTimeout);
  }, [taskIdx, runNonce]);

  const replayBuild = () => {
    setActiveTab('agent');
    setRunNonce((n) => n + 1);
  };

  return (
    <div className="mx-auto w-full max-w-[404px]">
      <div
        role="tablist"
        aria-label="Choose example workflow"
        className="mb-3 grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
      >
        {DEMO_TASKS.map((item, index) => {
          const active = index === taskIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTaskIdx(index)}
              className={`rounded-lg px-2 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] ${
                active
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Pocket IDE Handheld Device Frame (intentionally dark OLED screen for crisp code readability) */}
      <div className="rounded-[2.4rem] border border-slate-300 bg-[#1E293B] p-2.5 shadow-[0_28px_64px_-20px_rgba(15,23,42,0.35)]">
        <div className="overflow-hidden rounded-[1.9rem] border border-slate-700/80 bg-[#0B1120] text-slate-100">
          {/* Status bar */}
          <div className="flex items-center justify-between border-b border-slate-800 px-5 py-2.5 font-mono text-[11px] text-slate-400 tabular-nums">
            <span>09:41</span>
            <span translate="no" className="flex items-center gap-1.5 font-medium text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
              Pocket IDE
            </span>
            <span>5G</span>
          </div>

          {/* Connected Target Host */}
          <div className="flex items-center justify-between border-b border-slate-800 bg-[#0F172A] px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                  task.target === 'cloud'
                    ? 'border-[#0B5FFF]/40 bg-[#0B5FFF]/15 text-[#60A5FA]'
                    : 'border-[#0D9488]/40 bg-[#0D9488]/15 text-[#2DD4BF]'
                }`}
              >
                {task.target === 'cloud' ? (
                  <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0">
                <p translate="no" className="truncate font-mono text-xs font-semibold text-white">
                  {task.hostLabel}
                </p>
                <p className="truncate font-mono text-[10px] text-slate-400 tabular-nums">
                  {task.hostSpec}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={replayBuild}
              aria-label="Replay build steps"
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Replay
            </button>
          </div>

          {/* Screen Tabs */}
          <div
            role="tablist"
            aria-label="Device view"
            className="grid grid-cols-3 border-b border-slate-800 bg-[#0B1120] text-xs"
          >
            {(
              [
                { id: 'agent', label: 'Agent', Icon: Terminal },
                { id: 'diff', label: 'Diff', Icon: FileDiff },
                { id: 'preview', label: 'Preview', Icon: Globe },
              ] as const
            ).map(({ id, label, Icon }) => {
              const selected = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center justify-center gap-1.5 border-b-2 py-2.5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#60A5FA] ${
                    selected
                      ? 'border-[#3B82F6] bg-slate-900/60 text-white'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {label}
                </button>
              );
            })}
          </div>

          {/* Screen Viewport */}
          <div className="thin-scroll h-[380px] overflow-y-auto p-4">
            {activeTab === 'agent' && (
              <div className="space-y-3">
                <div className="rounded-xl border border-slate-800 bg-[#111827] p-3">
                  <p className="text-[11px] font-medium text-slate-400">Your request</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-100">{task.prompt}</p>
                  {task.attachment && (
                    <div
                      translate="no"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px] text-slate-300"
                    >
                      <Paperclip className="h-3 w-3 text-[#60A5FA]" aria-hidden="true" />
                      {task.attachment}
                    </div>
                  )}
                </div>

                <div
                  aria-live="polite"
                  className="rounded-xl border border-slate-800 bg-[#0F172A] p-3"
                >
                  <div className="mb-2.5 flex items-center justify-between text-[11px]">
                    <span translate="no" className="font-medium text-slate-300">
                      Antigravity progress
                    </span>
                    <span className="font-mono text-[#34D399] tabular-nums">
                      {Math.min(visibleSteps, task.steps.length)} / {task.steps.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {task.steps.map((step, idx) => {
                      const done = idx < visibleSteps;
                      return (
                        <div
                          key={step.title}
                          className={`flex items-start gap-2.5 rounded-lg border px-2.5 py-2 transition-opacity duration-300 ${
                            done
                              ? 'border-slate-800 bg-[#162033] opacity-100'
                              : 'border-slate-900 bg-transparent opacity-35'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              done ? 'bg-[#10B981] text-[#06281E]' : 'border border-slate-700'
                            }`}
                          >
                            {done && <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-medium text-slate-100">{step.title}</p>
                            <p className="font-mono text-[10px] text-slate-400 tabular-nums">
                              {step.meta}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('preview')}
                  className="flex w-full items-center justify-between rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 px-3.5 py-2.5 text-left transition-colors hover:bg-[#10B981]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#34D399]">Build ready</p>
                    <p translate="no" className="truncate font-mono text-xs font-semibold text-white">
                      {task.previewUrl}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-white">
                    Open preview
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              </div>
            )}

            {activeTab === 'diff' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#111827] px-3 py-2 font-mono text-[11px]">
                  <span translate="no" className="truncate text-slate-200">
                    {task.diffFile}
                  </span>
                  <span className="text-[#34D399] tabular-nums">+3 -1</span>
                </div>
                <div
                  translate="no"
                  className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0F172A] p-3 font-mono text-[11px] leading-relaxed"
                >
                  {task.diffLines.map((line, i) => (
                    <div
                      key={`${line.text}-${i}`}
                      className={`rounded px-1.5 py-0.5 ${
                        line.type === 'add'
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : line.type === 'del'
                            ? 'bg-rose-500/15 text-rose-300'
                            : 'text-slate-400'
                      }`}
                    >
                      {line.text}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#111827] px-3.5 py-2.5">
                  <span className="text-[11px] text-slate-400">Formatted for mobile review</span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('preview')}
                    className="rounded-md bg-[#0B5FFF] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                  >
                    Commit and deploy
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'preview' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#111827] px-3 py-2 font-mono text-[11px]">
                  <span translate="no" className="truncate text-slate-300">
                    https://{task.previewUrl}
                  </span>
                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300 tabular-nums">
                    200 OK
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-500">
                      {task.previewStatus}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-slate-900">
                    {task.previewTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Built and verified remotely from your phone.
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-2 tabular-nums">
                    {task.previewMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-center"
                      >
                        <p className="text-[10px] text-slate-500">{metric.label}</p>
                        <p className="mt-0.5 font-mono text-xs font-semibold text-slate-900">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="rounded-xl border border-slate-800 bg-[#111827] p-3 text-[11px] text-slate-400">
                  Switch to Agent or Diff above to inspect the exact edits behind this preview.
                </p>
              </div>
            )}
          </div>

          {/* Prompt Bar */}
          <div className="border-t border-slate-800 bg-[#0F172A] px-4 py-3">
            <div className="flex items-center justify-between rounded-lg border border-slate-700/80 bg-[#0B1120] px-3 py-2">
              <span className="text-[11px] text-slate-400">Ask Antigravity to build…</span>
              <span className="rounded bg-[#0B5FFF] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                Run
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
