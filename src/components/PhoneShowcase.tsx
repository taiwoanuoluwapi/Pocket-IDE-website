import { useEffect, useState } from 'react';
import {
  Cloud,
  Laptop,
  Check,
  Paperclip,
  RotateCcw,
  MessageSquare,
  Layers,
  Globe,
  ExternalLink,
} from 'lucide-react';
import { DEMO_TASKS, type PhoneTab } from '../data/landingData';

export function PhoneShowcase() {
  const [taskIdx, setTaskIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<PhoneTab>('chat');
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
    setActiveTab('chat');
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

      {/* Welcoming Pocket IDE Mobile Frame */}
      <div className="rounded-[2.4rem] border border-[#33363d] bg-[#26282e] p-2.5 shadow-[0_28px_72px_-20px_rgba(0,0,0,0.65)]">
        <div className="overflow-hidden rounded-[1.9rem] border border-[#33363d] bg-[#121317] text-[#e6e7eb]">
          {/* Phone status bar */}
          <div className="flex items-center justify-between border-b border-[#33363d] px-5 py-2.5 text-[11px] text-[#9ba0a9] tabular-nums">
            <span>9:41</span>
            <span translate="no" className="flex items-center gap-1.5 font-semibold text-[#e6e7eb]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6dd58c]" aria-hidden="true" />
              Pocket IDE
            </span>
            <span>5G</span>
          </div>

          {/* Active Mode Header */}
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
                <p className="truncate text-xs font-semibold text-[#e6e7eb]">{task.modeTitle}</p>
                <p className="truncate text-[10px] text-[#9ba0a9]">{task.modeSubtitle}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={replayBuild}
              aria-label="Replay example"
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#33363d] bg-[#26282e] px-2.5 py-1 text-[11px] font-medium text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Replay
            </button>
          </div>

          {/* Friendly Screen Tabs */}
          <div
            role="tablist"
            aria-label="Device view"
            className="grid grid-cols-3 border-b border-[#33363d] bg-[#121317] text-xs"
          >
            {(
              [
                { id: 'chat', label: 'Chat', Icon: MessageSquare },
                { id: 'pages', label: 'Results', Icon: Layers },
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
            {activeTab === 'chat' && (
              <div className="space-y-3">
                <div className="rounded-2xl border border-[#33363d] bg-[#1b1c21] p-3.5">
                  <p className="text-[11px] font-medium text-[#9ba0a9]">What you asked for</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#e6e7eb]">{task.prompt}</p>
                  {task.attachment && (
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[#a8c7fa]/30 bg-[#1f3155] px-2.5 py-1 text-[10px] font-medium text-[#a8c7fa]">
                      <Paperclip className="h-3 w-3" aria-hidden="true" />
                      {task.attachment}
                    </div>
                  )}
                </div>

                <div
                  aria-live="polite"
                  className="rounded-2xl border border-[#33363d] bg-[#1b1c21] p-3.5"
                >
                  <div className="mb-2.5 flex items-center justify-between text-[11px]">
                    <span translate="no" className="font-semibold text-[#e6e7eb]">
                      Antigravity progress
                    </span>
                    <span className="text-[#6dd58c] tabular-nums">
                      {Math.min(visibleSteps, task.steps.length)} of {task.steps.length} done
                    </span>
                  </div>
                  <div className="space-y-2">
                    {task.steps.map((step, idx) => {
                      const done = idx < visibleSteps;
                      return (
                        <div
                          key={step.title}
                          className={`flex items-start gap-2.5 rounded-xl border px-3 py-2 transition-opacity duration-300 ${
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
                            <p className="text-[10px] text-[#9ba0a9]">{step.meta}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('preview')}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#6dd58c]/35 bg-[#173823] px-3.5 py-2.5 text-left transition-colors hover:bg-[#1e462d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6dd58c]"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#6dd58c]">Your project is ready</p>
                    <p translate="no" className="truncate text-xs font-semibold text-[#e6e7eb]">
                      {task.previewUrl}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#6dd58c]">
                    See preview
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              </div>
            )}

            {activeTab === 'pages' && (
              <div className="space-y-3">
                <p className="text-xs text-[#9ba0a9]">
                  What Pocket IDE created and updated for you:
                </p>
                <div className="space-y-2.5">
                  {task.createdItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#33363d] bg-[#1b1c21] p-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#e6e7eb]">{item.name}</p>
                        <p className="mt-0.5 truncate text-[11px] text-[#9ba0a9]">{item.role}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#6dd58c]/30 bg-[#173823] px-2.5 py-0.5 text-[10px] font-semibold text-[#6dd58c]">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#33363d] bg-[#1b1c21] px-3.5 py-2.5">
                  <span className="text-[11px] text-[#9ba0a9]">Happy with the changes?</span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('preview')}
                    className="rounded-lg bg-[#a8c7fa] px-3 py-1.5 text-[11px] font-semibold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                  >
                    Open live preview
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'preview' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-[#33363d] bg-[#1b1c21] px-3.5 py-2 text-[11px]">
                  <span translate="no" className="truncate text-[#e6e7eb]">
                    https://{task.previewUrl}
                  </span>
                  <span className="rounded-full bg-[#173823] px-2 py-0.5 text-[10px] font-semibold text-[#6dd58c]">
                    Online
                  </span>
                </div>

                <div className="rounded-2xl border border-[#33363d] bg-white p-4 text-[#121317]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#475569]">
                      {task.previewStatus}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#121317]">
                    {task.previewTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#475569]">
                    Test your site on phone and desktop right before sharing it.
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-2 tabular-nums">
                    {task.previewMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-center"
                      >
                        <p className="text-[10px] text-slate-500">{metric.label}</p>
                        <p className="mt-0.5 text-xs font-bold text-[#121317]">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="rounded-xl border border-[#33363d] bg-[#1b1c21] p-3 text-[11px] text-[#9ba0a9]">
                  Switch to Chat or Results above to see how Antigravity built this step by step.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-[#33363d] bg-[#1b1c21] px-4 py-3">
            <div className="flex items-center justify-between rounded-xl border border-[#33363d] bg-[#121317] px-3 py-2">
              <span className="text-[11px] text-[#9ba0a9]">Describe what you want to build…</span>
              <span className="rounded-lg bg-[#a8c7fa] px-2.5 py-0.5 text-[10px] font-semibold text-[#062e6f]">
                Send
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
