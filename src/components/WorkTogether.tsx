import { FileCode2, Globe, Lock, MonitorSmartphone, Users } from 'lucide-react';

const POINTS = [
  {
    Icon: MonitorSmartphone,
    title: 'Start on your phone, finish on a big screen',
    detail: 'The web app puts your chats, files, changes and live preview side by side.',
  },
  {
    Icon: Users,
    title: 'Bring your team in',
    detail: 'Invite people to a project or work from a GitHub organization. Everyone keeps their own codespace and AI sign-in.',
  },
  {
    Icon: Lock,
    title: 'Chats that follow you, privately',
    detail: 'Turn on chat sync and your conversations are locked with your key, then kept in your own private GitHub repo.',
  },
];

export function WorkTogether() {
  return (
    <section id="anywhere" className="scroll-mt-20 border-t border-[#2f313b] bg-[#0e0f13] py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">Pick up where you left off, on any screen</h2>
          <ul className="mt-8 space-y-7">
            {POINTS.map(({ Icon, title, detail }) => (
              <li key={title} className="flex gap-4">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-[#cdbdff]" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-[#e6e7eb]">{title}</h3>
                  <p className="mt-1 max-w-[52ch] text-sm leading-relaxed text-[#9ba0a9] sm:text-base">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* A sketch of the wide-screen workspace. */}
        <div role="img" aria-label="The web app on a wide screen: chats, a conversation and a live preview side by side" className="min-w-0">
          <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-[#2f313b] bg-[#17181e] shadow-[0_28px_72px_-20px_rgba(0,0,0,0.65)]">
            <div className="flex items-center gap-2 border-b border-[#2f313b] px-4 py-3 text-xs text-[#9ba0a9]">
              <Globe className="h-3.5 w-3.5" />
              app.getpocketide.xyz
            </div>
            <div className="grid h-72 grid-cols-[1fr_1.25fr] sm:h-80 sm:grid-cols-[0.8fr_1.4fr_1.2fr]">
              <div className="hidden space-y-1 border-r border-[#2f313b] p-3 text-xs text-[#9ba0a9] sm:block">
                <p className="rounded-lg bg-[#2b2450] px-2.5 py-2 font-medium text-[#cdbdff]">Booking site</p>
                <p className="px-2.5 py-2">Habit app</p>
                <p className="px-2.5 py-2">Studio shop</p>
              </div>
              <div className="flex min-w-0 flex-col justify-between border-r border-[#2f313b] p-3 text-xs leading-relaxed">
                <div className="space-y-3">
                  <p className="ml-4 rounded-xl bg-[#22232b] px-3 py-2 text-[#e6e7eb]">Make the booking button easier to spot.</p>
                  <p className="text-[#e6e7eb]">Done. It is larger now and stays in view as you scroll.</p>
                  <p className="flex items-center gap-1.5 text-[#6dd58c]">
                    <FileCode2 className="h-3.5 w-3.5 shrink-0" />2 files changed
                  </p>
                </div>
                <p className="rounded-full border border-[#2f313b] px-3 py-2 text-[#9ba0a9]">Message</p>
              </div>
              <div className="flex min-w-0 flex-col bg-[#f6f4fb] p-4 text-[#17181e]">
                <p className="text-xs font-semibold">Atelier</p>
                <p className="mt-5 text-lg leading-tight font-bold">Book your next fitting</p>
                <p className="mt-2 text-xs text-[#4b4a57]">Pick a day and we will hold it for you.</p>
                <p className="mt-auto rounded-lg bg-[#2a1a66] py-2.5 text-center text-xs font-semibold text-white">Book now</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
