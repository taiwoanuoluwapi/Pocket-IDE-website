import { useState } from 'react';
import { Camera, Code2, Check, GitCommitHorizontal, FolderGit2 } from 'lucide-react';

export function BentoCapabilities() {
  const [pushed, setPushed] = useState(false);

  return (
    <section
      id="antigravity"
      className="scroll-mt-20 border-t border-[#33363d] bg-[#121317] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
            Everything inside the Pocket IDE phone app
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">
            Built with Expo for Android and iOS: chat-driven edits, multi-file attachments, a full
            CodeMirror 6 editor, Source Control, and mobile/desktop HTML previews.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 sm:p-6 lg:col-span-7">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#a8c7fa]">Multi-file attachments</span>
                <Camera className="h-4 w-4 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#e6e7eb]">
                Attach images, PDFs, Office docs, audio, video, or zips
              </h3>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#9ba0a9]">
                Snap a wireframe or select several files at once. Word, Excel, PowerPoint, and zip
                contents are extracted automatically, and any asset can be saved directly into your
                project.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2.5 rounded-xl border border-[#33363d] bg-[#0c0d10] p-4 font-mono text-xs sm:grid-cols-3 sm:items-center">
              <div className="min-w-0 rounded-lg border border-[#33363d] bg-[#1b1c21] p-3">
                <p className="text-[11px] text-[#9ba0a9]">Phone upload</p>
                <p translate="no" className="mt-1 truncate font-semibold text-[#e6e7eb]">
                  wireframe.png
                </p>
              </div>
              <div className="text-center font-sans text-xs font-medium text-[#a8c7fa]">
                Saved into workspace
              </div>
              <div className="min-w-0 rounded-lg border border-[#6dd58c]/35 bg-[#173823] p-3">
                <p className="text-[11px] text-[#6dd58c]">Ready in repo</p>
                <p translate="no" className="mt-1 truncate font-semibold text-[#e6e7eb]">
                  public/hero.png
                </p>
              </div>
            </div>
          </article>

          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 sm:p-6 lg:col-span-5">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#a8c7fa]">CodeMirror 6 editor</span>
                <Code2 className="h-4 w-4 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#e6e7eb]">
                Browse files and edit with syntax highlighting
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">
                Open your project tree, search files, undo/redo with symbol keys, and inspect images
                or HTML previews with a live console.
              </p>
            </div>

            <div className="mt-6 space-y-2.5 rounded-xl border border-[#33363d] bg-[#0c0d10] p-4 font-mono text-[11px] text-[#c9d1d9] tabular-nums">
              {[
                { name: 'src/app/index.tsx', state: 'TSX • Ready', width: 'w-full' },
                { name: 'src/theme.ts', state: '#a8c7fa palette', width: 'w-full' },
                { name: 'preview.html', state: 'Mobile + Desktop', width: 'w-5/6' },
              ].map((row) => (
                <div key={row.name} className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span translate="no" className="min-w-0 truncate">
                      {row.name}
                    </span>
                    <span className="shrink-0 text-[#a8c7fa]">{row.state}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#26282e]">
                    <div className={`h-full rounded-full bg-[#a8c7fa] ${row.width}`} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 sm:p-6 lg:col-span-5">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#6dd58c]">Projects drawer</span>
                <FolderGit2 className="h-4 w-4 shrink-0 text-[#6dd58c]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#e6e7eb]">
                Every GitHub project and chat organized in one place
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">
                Switch repositories, jump between nested agent chats, or start a brand-new project
                without touching a computer.
              </p>
            </div>

            <div className="mt-6 min-w-0 rounded-xl border border-[#33363d] bg-[#0c0d10] p-4">
              <div className="flex items-center justify-between gap-2 text-xs text-[#9ba0a9]">
                <span
                  translate="no"
                  className="flex min-w-0 items-center gap-1.5 font-semibold text-[#e6e7eb]"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#6dd58c]" aria-hidden="true" />
                  <span className="truncate">taiwoanuoluwapi/pocket-ide</span>
                </span>
                <span className="shrink-0">main</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#e6e7eb]">
                Cloud runner &amp; local connector ready
              </p>
              <p translate="no" className="mt-0.5 font-mono text-xs text-[#a8c7fa]">
                Branch, pull, commit, and open PRs
              </p>
            </div>
          </article>

          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 sm:p-6 lg:col-span-7">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#a8c7fa]">Source control</span>
                <GitCommitHorizontal className="h-4 w-4 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#e6e7eb]">
                Review changed files, commit binary assets, and open pull requests
              </h3>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#9ba0a9]">
                Inspect diffs cleanly on a phone screen, push everything in one commit, or commit to
                a new branch with a pull request and browse commit history.
              </p>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-[#33363d] bg-[#0c0d10] p-4 sm:flex-row sm:items-center">
              <div className="min-w-0 font-mono text-xs tabular-nums">
                <p className="font-semibold text-[#e6e7eb]">
                  <span className="text-[#6dd58c]">+142</span>{' '}
                  <span className="text-[#f2b8b5]">-18</span> across 4 files
                </p>
                <p translate="no" className="mt-0.5 truncate text-[11px] text-[#9ba0a9]">
                  feat/mobile-ui • ready for GitHub
                </p>
              </div>
              <button
                type="button"
                aria-live="polite"
                onClick={() => setPushed((v) => !v)}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] sm:w-auto ${
                  pushed
                    ? 'border border-[#6dd58c]/40 bg-[#173823] text-[#6dd58c]'
                    : 'bg-[#a8c7fa] text-[#062e6f] hover:bg-[#bdd6fc]'
                }`}
              >
                {pushed ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Pushed to GitHub
                  </>
                ) : (
                  'Commit & push'
                )}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
