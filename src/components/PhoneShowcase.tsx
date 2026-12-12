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

  const task = DEMO_TASKS[taskIdx];

  useEffect(() => {
    setVisibleSteps(1);
    const timers = [1, 2, 3].map((step) =>
      setTimeout(() => {
        setVisibleSteps(step + 1);
      }, step * 420),
    );
    return () => timers.forEach(clearTimeout);
  }, [taskIdx]);

  const replayBuild = () => {
    setActiveTab('agent');
    setVisibleSteps(1);
    [1, 2, 3].forEach((step) => {
      setTimeout(() => setVisibleSteps(step + 1), step * 420);
    });
  };

  return (
    <div className="mx-auto w-full max-w-[400px]">
      {/* Scenario Selector Strip */}
      <div className="mb-3 flex items-center justify-between gap-1 rounded-xl border border-zinc-800 bg-[#111216] p-1">
        {DEMO_TASKS.map((item, index) => {
          const active = index === taskIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTaskIdx(index)}
              className={`flex-1 rounded-lg px-2 py-2 font-mono text-[11px] font-medium transition ${
                active
                  ? 'bg-[#F4F3EE] text-[#09090B] shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tactile Hardware Frame */}
      <div className="relative rounded-[2.4rem] border border-zinc-700/80 bg-[#14151A] p-2.5 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]">
        {/* Hardware side accent key */}
        <div className="absolute top-28 -right-1 h-12 w-1 rounded-r bg-[#FF4D1C]" />
        <div className="absolute top-24 -left-1 h-8 w-1 rounded-l bg-zinc-600" />
        <div className="absolute top-36 -left-1 h-8 w-1 rounded-l bg-zinc-600" />

        {/* Screen Canvas */}
        <div className="overflow-hidden rounded-[1.95rem] border border-zinc-800 bg-[#09090B]">
          {/* Minimal Status Strip */}
          <div className="flex items-center justify-between border-b border-zinc-800/80 px-5 py-2.5 font-mono text-[10px] text-zinc-400">
            <span>09:41</span>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10D98D]" />
              <span className="text-zinc-300">POCKET.IDE</span>
            </div>
            <span>5G</span>
          </div>

          {/* Target Host Telemetry Bar */}
          <div className="flex items-center justify-between border-b border-zinc-800/80 bg-[#0E0F13] px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-lg border ${
                  task.target === 'cloud'
                    ? 'border-[#FF4D1C]/40 bg-[#FF4D1C]/10 text-[#FF4D1C]'
                    : 'border-[#10D98D]/40 bg-[#10D98D]/10 text-[#10D98D]'
                }`}
              >
                {task.target === 'cloud' ? (
                  <Cloud className="h-3.5 w-3.5" />
                ) : (
                  <Laptop className="h-3.5 w-3.5" />
                )}
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold text-white">{task.hostLabel}</p>
                <p className="font-mono text-[10px] text-zinc-500">{task.hostSpec}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={replayBuild}
              title="Replay build sequence"
              className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1 font-mono text-[10px] text-zinc-400 transition hover:border-zinc-600 hover:text-white"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              Run
            </button>
          </div>

          {/* Screen View Switcher (Agent / Diff / Preview) */}
          <div className="grid grid-cols-3 border-b border-zinc-800/80 bg-[#0B0C10] font-mono text-[11px]">
            {(
              [
                { id: 'agent', label: 'Agent', Icon: Terminal },
                { id: 'diff', label: 'Diff', Icon: FileDiff },
                { id: 'preview', label: 'Preview', Icon: Globe },
              ] as const
            ).map(({ id, label, Icon }) => {
              const isSelected = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center justify-center gap-1.5 border-b-2 py-2.5 transition ${
                    isSelected
                      ? 'border-[#FF4D1C] bg-white/[0.02] font-semibold text-white'
                      : 'border-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  {label}
                </button>
              );
            })}
          </div>

          {/* Screen Body */}
          <div className="thin-scroll h-[380px] overflow-y-auto p-4">
            {activeTab === 'agent' && (
              <div className="space-y-3">
                {/* User Spec */}
                <div className="rounded-xl border border-zinc-800 bg-[#121318] p-3">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                    <span>PROMPT • PHONE</span>
                    <span>NOW</span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-100">{task.prompt}</p>
                  {task.attachment && (
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-900 px-2 py-1 font-mono text-[10px] text-zinc-300">
                      <Paperclip className="h-3 w-3 text-[#FF4D1C]" />
                      {task.attachment}
                    </div>
                  )}
                </div>

                {/* Live Antigravity Pipeline */}
                <div className="rounded-xl border border-zinc-800/90 bg-[#0D0E12] p-3">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[10px]">
                    <span className="text-zinc-400">ANTIGRAVITY EXECUTION</span>
                    <span className="text-[#10D98D]">
                      {Math.min(visibleSteps, task.steps.length)}/{task.steps.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {task.steps.map((step, idx) => {
                      const done = idx < visibleSteps;
                      return (
                        <div
                          key={step.title}
                          className={`flex items-start gap-2.5 rounded-lg border px-2.5 py-2 transition-all duration-300 ${
                            done
                              ? 'border-zinc-800 bg-[#13151B] opacity-100'
                              : 'border-zinc-900 bg-transparent opacity-35'
                          }`}
                        >
                          <div
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              done ? 'bg-[#10D98D] text-[#09090B]' : 'border border-zinc-700'
                            }`}
                          >
                            {done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-medium text-zinc-100">{step.title}</p>
                            <p className="font-mono text-[10px] text-zinc-500">{step.meta}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Switch to Preview Prompt */}
                <button
                  type="button"
                  onClick={() => setActiveTab('preview')}
                  className="flex w-full items-center justify-between rounded-xl border border-[#10D98D]/30 bg-[#10D98D]/10 px-3.5 py-2.5 text-left transition hover:bg-[#10D98D]/15"
                >
                  <div>
                    <p className="font-mono text-[10px] font-semibold text-[#10D98D]">
                      BUILD READY
                    </p>
                    <p className="text-xs font-semibold text-white">{task.previewUrl}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-white">
                    Inspect
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </button>
              </div>
            )}

            {activeTab === 'diff' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#121318] px-3 py-2 font-mono text-[11px]">
                  <span className="truncate text-zinc-200">{task.diffFile}</span>
                  <span className="text-[#10D98D]">+3 -1</span>
                </div>
                <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#0D0E12] p-3 font-mono text-[11px] leading-relaxed">
                  {task.diffLines.map((line, i) => (
                    <div
                      key={`${line.text}-${i}`}
                      className={`rounded px-1.5 py-0.5 ${
                        line.type === 'add'
                          ? 'bg-[#10D98D]/12 text-[#10D98D]'
                          : line.type === 'del'
                            ? 'bg-[#FF4D1C]/12 text-[#FF6B42]'
                            : 'text-zinc-400'
                      }`}
                    >
                      {line.text}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#121318] px-3.5 py-2.5">
                  <span className="font-mono text-[10px] text-zinc-400">
                    Formatted for portrait review
                  </span>
                  <span className="rounded bg-[#F4F3EE] px-2.5 py-1 font-mono text-[10px] font-bold text-[#09090B]">
                    Commit &amp; Push
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'preview' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#121318] px-3 py-2 font-mono text-[10px]">
                  <span className="truncate text-zinc-300">https://{task.previewUrl}</span>
                  <span className="rounded bg-[#10D98D]/15 px-1.5 py-0.5 text-[#10D98D]">
                    200 OK
                  </span>
                </div>

                {/* Mini Rendered Preview */}
                <div className="rounded-xl border border-zinc-800 bg-[#F4F3EE] p-4 text-[#09090B]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      {task.previewBadge}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#10D98D]" />
                  </div>
                  <h4 className="mt-2 text-lg font-extrabold tracking-tight">
                    {task.previewTitle}
                  </h4>
                  <p className="mt-1 text-xs text-zinc-600">
                    Compiled and verified remotely from Pocket IDE.
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {task.previewMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-zinc-300 bg-white p-2 text-center"
                      >
                        <p className="font-mono text-[9px] uppercase text-zinc-500">
                          {metric.label}
                        </p>
                        <p className="mt-0.5 font-mono text-xs font-bold text-[#09090B]">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121318] p-3 font-mono text-[10px] text-zinc-400">
                  Tip: Tap <span className="text-white">Agent</span> or{' '}
                  <span className="text-white">Diff</span> above to inspect how Antigravity built
                  this release.
                </div>
              </div>
            )}
          </div>

          {/* Bottom Tactile Input */}
          <div className="border-t border-zinc-800/80 bg-[#0E0F13] px-4 py-3">
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#09090B] px-3 py-2">
              <span className="font-mono text-[11px] text-zinc-500">
                Ask Antigravity to build...
              </span>
              <span className="rounded bg-[#FF4D1C] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                EXEC
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
