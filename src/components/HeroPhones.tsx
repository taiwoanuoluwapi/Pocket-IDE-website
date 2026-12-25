export function HeroPhones() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none">
      {/* Desktop / tablet overlapping tilted frames */}
      <div className="relative hidden min-h-[600px] items-center justify-center sm:flex">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-16 bottom-12 rounded-full bg-[#a78bfa]/15 blur-3xl"
        />

        {/* Back phone: Tasks board */}
        <div className="absolute top-24 right-2 z-10 w-[248px] rotate-[4.2deg] rounded-[2.2rem] bg-gradient-to-br from-[#2d2c3a] via-[#15151e] to-[#242330] p-2 shadow-[0_38px_90px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.12)] opacity-95">
          <img
            src="/images/app-tasks.jpg"
            alt="Pocket IDE Tasks board showing ready, working, queued, and needs-input items"
            className="block h-auto w-full rounded-[1.75rem]"
          />
        </div>

        {/* Main phone: Omni chat */}
        <div className="relative z-20 -translate-x-16 -rotate-[1.4deg] w-[286px] rounded-[2.3rem] bg-gradient-to-br from-[#2d2c3a] via-[#15151e] to-[#242330] p-2.5 shadow-[0_40px_96px_rgba(0,0,0,0.72),0_0_0_1px_rgba(255,255,255,0.14)]">
          <img
            src="/images/app-omni-chat.jpg"
            alt="Pocket IDE Project Manager Omni chat steering and queuing tasks"
            className="block h-auto w-full rounded-[1.75rem]"
          />
        </div>

        {/* Floating pill top right */}
        <div className="absolute top-6 right-0 z-30 flex items-center gap-3 rounded-2xl border border-white/12 bg-[#12121a]/95 px-4 py-3 shadow-[0_18px_48px_rgba(0,0,0,0.52)] backdrop-blur-md">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#c8b6ff]/15 text-sm font-bold text-[#c8b6ff]">
            ✦
          </div>
          <div>
            <p className="text-xs font-semibold text-[#f6f6fa]">3 AIs, one repo</p>
            <div className="mt-1 flex flex-wrap gap-1">
              <span className="rounded-full border border-[#c8b6ff]/35 bg-[#c8b6ff]/10 px-2 py-0.5 text-[10px] font-semibold text-[#e4dbff]">
                Antigravity
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-[#a1a1b5]">
                Codex
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-[#a1a1b5]">
                Claude
              </span>
            </div>
          </div>
        </div>

        {/* Floating pill bottom left */}
        <div className="absolute bottom-10 left-0 z-30 flex items-center gap-3 rounded-2xl border border-white/12 bg-[#12121a]/95 px-4 py-3 shadow-[0_18px_48px_rgba(0,0,0,0.52)] backdrop-blur-md">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#6ee7b7]/15 text-xs text-[#6ee7b7]">
            ●
          </div>
          <div>
            <p className="text-xs font-semibold text-[#f6f6fa]">Auto-paused after 10 min</p>
            <p className="text-[11px] text-[#a1a1b5]">Saves your free GitHub hours</p>
          </div>
        </div>
      </div>

      {/* Mobile view: single clean centered phone frame matching Preview Slide 4 */}
      <div className="relative mx-auto w-full max-w-[300px] sm:hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full bg-[#a78bfa]/20 blur-3xl"
        />
        <div className="relative rounded-[2.1rem] bg-gradient-to-br from-[#2d2c3a] via-[#15151e] to-[#242330] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.12)]">
          <img
            src="/images/app-omni-chat.jpg"
            alt="Pocket IDE Omni chat on a phone"
            className="block h-auto w-full rounded-[1.6rem]"
          />
        </div>
      </div>
    </div>
  );
}
