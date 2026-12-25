import { Cloud, MessageSquare, Rocket } from 'lucide-react';

const STEPS = [
  {
    Icon: MessageSquare,
    title: 'Say what you want',
    detail: 'Type it, record a voice note, or circle what looks wrong on a screenshot. Plain words are enough.',
    note: 'From your phone or browser',
  },
  {
    Icon: Cloud,
    title: 'Your AI builds it in the cloud',
    detail: 'The work happens in your own GitHub codespace, not on your phone. It pauses itself when things go quiet.',
    note: 'Nothing to install on a computer',
  },
  {
    Icon: Rocket,
    title: 'Check it, then ship it',
    detail: 'Open a live preview, look over every change, and save to GitHub when you are happy with it.',
    note: 'You decide what goes out',
  },
];

export function ArchitectureFlow() {
  return (
    <section id="architecture" className="scroll-mt-20 border-t border-[#2f313b] bg-[#17181e] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">From a message to a working app</h2>
          <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">
            If you can send a text, you can start a project. Pocket IDE takes care of the setup in between.
          </p>
        </div>

        <ol className="mt-12 ml-5 grid gap-10 md:ml-0 md:grid-cols-3 md:gap-8">
          {STEPS.map(({ Icon, title, detail, note }, i) => (
            <li key={title} className="relative min-w-0 border-l border-[#2f313b] pl-6 md:border-t md:border-l-0 md:pt-8 md:pl-0">
              <span className="absolute top-0 -left-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#cdbdff]/40 bg-[#2b2450] text-[#cdbdff] md:-top-5 md:left-0">
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <h3 className="pl-2 text-xl font-bold text-[#e6e7eb] md:mt-2 md:pl-0">
                <span className="sr-only">Step {i + 1}: </span>
                {title}
              </h3>
              <p className="mt-2 max-w-[44ch] pl-2 text-sm leading-relaxed text-[#9ba0a9] sm:text-base md:pl-0">{detail}</p>
              <p className="mt-3 pl-2 text-sm font-medium text-[#6dd58c] md:pl-0">{note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
