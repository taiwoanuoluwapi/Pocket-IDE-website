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
    <div className="mx-auto w-full max-w-[404px] min-w-0">
      <div
        role="tablist"
        aria-label="Choose example workflow"
        className="mb-3 grid grid-cols-3 gap-1 rounded-xl border border-[#33363d] bg-[#1b1c21] p-1"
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
              className={`rounded-lg px-2 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] ${
                active
                  ? 'bg-[#a8c7fa] font-semibold text-[#062e6f]'
                  : 'text-[#9ba0a9] hover:bg-[#26282e] hover:text-[#e6e7eb]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Pocket IDE Handheld Device Mockup using actual src/theme.ts surfaces */}
      <div className="rounded-[2.4rem] border border-[#33363d] bg-[#26282e] p-2.5 shadow-[0_28px_72px_-20px_rgba(0,0,0,0.75)]">
        <div className="overflow-hidden rounded-[1.9rem] border border-[#33363d] bg-[#121317] text-[#e6e7eb]">
          {/* Phone status bar */}
          <div className="flex items-center justify-between border-b border-[#33363d] px-5 py-2.5 font-mono text-[11px] text-[#9ba0a9] tabular-nums">
            <span>09:41</span>
            <span translate="no" className="flex items-center gap-1.5 font-medium text-[#e6e7eb]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6dd58c]" aria-hidden="true" />
              Pocket IDE
            </span>
            <span>5G</span>
          </div>

          {/* Connected Runner / Connector Bar */}
          <div className="flex items-center justify-between border-b border-[#33363d] bg-[#1b1c21] px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                  task.target === 'cloud'
                    ? 'border-[#a8c7fa]/40 bg-[#1f3155] text-[#a8c7fa]'
                    : 'border-[#6dd58c]/40 bg-[#173823] text-[#6dd58c]'
                }`}
              >
                {task.target === 'cloud' ? (
                  <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0">
                <p translate="no" className="truncate font-mono text-xs font-semibold text-[#e6e7eb]">
                  {task.hostLabel}
                </p>
                <p className="truncate font-mono text-[10px] text-[#9ba0a9] tabular-nums">
                  {task.hostSpec}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={replayBuild}
              aria-label="Replay build steps"
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#33363d] bg-[#26282e] px-2.5 py-1 text-[11px] font-medium text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Replay
            </button>
          </div>

          {/* Screen Tabs */}
          <div
            role="tablist"
            aria-label="Device view"
            className="grid grid-cols-3 border-b border-[#33363d] bg-[#121317] text-xs"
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
                  className={`flex items-center justify-center gap-1.5 border-b-2 py-2.5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#a8c7fa] ${
                    selected
                      ? 'border-[#a8c7fa] bg-[#1f3155]/45 text-[#a8c7fa]'
                      : 'border-transparent text-[#9ba0a9] hover:text-[#e6e7eb]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {label}
                </button>
              );
            })}
          </div>

          {/* Screen Body */}
          <div className="thin-scroll h-[380px] overflow-y-auto p-4">
            {activeTab === 'agent' && (
              <div className="space-y-3">
                <div className="rounded-xl border border-[#33363d] bg-[#1b1c21] p-3">
                  <p className="text-[11px] font-medium text-[#9ba0a9]">Chat prompt</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#e6e7eb]">{task.prompt}</p>
                  {task.attachment && (
                    <div
                      translate="no"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-[#a8c7fa]/30 bg-[#1f3155] px-2 py-1 font-mono text-[10px] text-[#a8c7fa]"
                    >
                      <Paperclip className="h-3 w-3" aria-hidden="true" />
                      {task.attachment}
                    </div>
                  )}
                </div>

                <div
                  aria-live="polite"
                  className="rounded-xl border border-[#33363d] bg-[#1b1c21] p-3"
                >
                  <div className="mb-2.5 flex items-center justify-between text-[11px]">
                    <span translate="no" className="font-medium text-[#e6e7eb]">
                      Antigravity steps
                    </span>
                    <span className="font-mono text-[#6dd58c] tabular-nums">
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
                              ? 'border-[#33363d] bg-[#26282e] opacity-100'
                              : 'border-[#1b1c21] bg-transparent opacity-35'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              done ? 'bg-[#6dd58c] text-[#173823]' : 'border border-[#33363d]'
                            }`}
                          >
                            {done && <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-medium text-[#e6e7eb]">{step.title}</p>
                            <p className="font-mono text-[10px] text-[#9ba0a9] tabular-nums">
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
                  className="flex w-full items-center justify-between rounded-xl border border-[#6dd58c]/35 bg-[#173823] px-3.5 py-2.5 text-left transition-colors hover:bg-[#1e462d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6dd58c]"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#6dd58c]">Ready to review</p>
                    <p translate="no" className="truncate font-mono text-xs font-semibold text-[#e6e7eb]">
                      {task.previewUrl}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#6dd58c]">
                    Open preview
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              </div>
            )}

            {activeTab === 'diff' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg border border-[#33363d] bg-[#1b1c21] px-3 py-2 font-mono text-[11px]">
                  <span translate="no" className="truncate text-[#e6e7eb]">
                    {task.diffFile}
                  </span>
                  <span className="text-[#6dd58c] tabular-nums">+3 -1</span>
                </div>
                <div
                  translate="no"
                  className="overflow-x-auto rounded-xl border border-[#33363d] bg-[#0c0d10] p-3 font-mono text-[11px] leading-relaxed"
                >
                  {task.diffLines.map((line, i) => (
                    <div
                      key={`${line.text}-${i}`}
                      className={`rounded px-1.5 py-0.5 ${
                        line.type === 'add'
                          ? 'bg-[#173823] text-[#6dd58c]'
                          : line.type === 'del'
                            ? 'bg-[#3d2020] text-[#f2b8b5]'
                            : 'text-[#c9d1d9]'
                      }`}
                    >
                      {line.text}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#33363d] bg-[#1b1c21] px-3.5 py-2.5">
                  <span className="text-[11px] text-[#9ba0a9]">Source Control review</span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('preview')}
                    className="rounded-md bg-[#a8c7fa] px-3 py-1 text-[11px] font-semibold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                  >
                    Commit &amp; push
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'preview' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg border border-[#33363d] bg-[#1b1c21] px-3 py-2 font-mono text-[11px]">
                  <span translate="no" className="truncate text-[#c9d1d9]">
                    https://{task.previewUrl}
                  </span>
                  <span className="rounded bg-[#173823] px-1.5 py-0.5 text-[#6dd58c] tabular-nums">
                    200 OK
                  </span>
                </div>

                <div className="rounded-xl border border-[#33363d] bg-white p-4 text-[#121317]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#475569]">
                      {task.previewStatus}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#173823]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#121317]">
                    {task.previewTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#475569]">
                    Phone and desktop preview with live console.
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-2 tabular-nums">
                    {task.previewMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-center"
                      >
                        <p className="text-[10px] text-slate-500">{metric.label}</p>
                        <p className="mt-0.5 font-mono text-xs font-semibold text-[#121317]">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="rounded-xl border border-[#33363d] bg-[#1b1c21] p-3 text-[11px] text-[#9ba0a9]">
                  Switch to Agent or Diff above to inspect the edits behind this build.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-[#33363d] bg-[#1b1c21] px-4 py-3">
            <div className="flex items-center justify-between rounded-lg border border-[#33363d] bg-[#121317] px-3 py-2">
              <span className="text-[11px] text-[#9ba0a9]">Ask Antigravity to build…</span>
              <span className="rounded bg-[#a8c7fa] px-2.5 py-0.5 text-[10px] font-semibold text-[#062e6f]">
                Send
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
