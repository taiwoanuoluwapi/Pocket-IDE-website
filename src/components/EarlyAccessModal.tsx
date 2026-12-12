import { useEffect, useState } from 'react';
import { X, Cloud, Laptop, Check, Copy, Download, ExternalLink } from 'lucide-react';
import { CONNECTOR_STEPS, REPO_LINKS, type ComputeTarget } from '../data/landingData';

interface EarlyAccessModalProps {
  open: boolean;
  defaultMode: ComputeTarget;
  onClose: () => void;
}

export function EarlyAccessModal({ open, defaultMode, onClose }: EarlyAccessModalProps) {
  const [mode, setMode] = useState<ComputeTarget>(defaultMode);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) setMode(defaultMode);
  }, [open, defaultMode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const fullConnectorCmd = CONNECTOR_STEPS.map((s) => s.command).join(' && ');

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(fullConnectorCmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pocket-modal-heading"
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 text-[#e6e7eb] shadow-2xl sm:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg border border-[#33363d] bg-[#26282e] text-[#9ba0a9] transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <h3 id="pocket-modal-heading" className="pr-8 text-2xl font-bold text-[#e6e7eb]">
          Get Pocket IDE &amp; Connector
        </h3>
        <p className="mt-1.5 text-sm text-[#9ba0a9]">
          Install the Android release on your phone, then pick Cloud Mode or Desktop Connector.
        </p>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={REPO_LINKS.latestApk}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#a8c7fa] px-4 py-2.5 text-xs font-bold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            Download APK (latest)
          </a>
          <a
            href={REPO_LINKS.allReleases}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#33363d] bg-[#26282e] px-3.5 py-2.5 text-xs font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
          >
            Releases
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div
          role="tablist"
          aria-label="Select setup guide"
          className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-[#33363d] bg-[#121317] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'cloud'}
            onClick={() => setMode('cloud')}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] ${
              mode === 'cloud'
                ? 'bg-[#a8c7fa] text-[#062e6f]'
                : 'text-[#9ba0a9] hover:text-[#e6e7eb]'
            }`}
          >
            <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Cloud Mode
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'local'}
            onClick={() => setMode('local')}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6dd58c] ${
              mode === 'local'
                ? 'bg-[#6dd58c] text-[#173823]'
                : 'text-[#9ba0a9] hover:text-[#e6e7eb]'
            }`}
          >
            <Laptop className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Desktop Connector
          </button>
        </div>

        {mode === 'cloud' ? (
          <div className="mt-4 space-y-2.5 rounded-xl border border-[#33363d] bg-[#121317] p-4 text-xs leading-relaxed text-[#9ba0a9]">
            <p className="font-semibold text-[#e6e7eb]">Cloud servers &amp; GitHub Codespaces</p>
            <ol className="list-decimal space-y-1.5 pl-4">
              <li>
                Install <code translate="no" className="text-[#a8c7fa]">pocket-ide.apk</code> and
                sign in with GitHub.
              </li>
              <li>
                Pick any repository in <strong className="text-[#e6e7eb]">New Chat</strong>, choose
                a cloud runner or persistent <strong className="text-[#e6e7eb]">Codespace</strong>,
                and connect Notion, Supabase, Vercel, or custom MCPs.
              </li>
              <li>
                Sign in once with <strong className="text-[#e6e7eb]">Sign in with Google</strong>{' '}
                for <code translate="no" className="text-[#a8c7fa]">agy acp --login</code> and build
                from anywhere.
              </li>
            </ol>
          </div>
        ) : (
          <div className="mt-4 space-y-3 rounded-xl border border-[#33363d] bg-[#121317] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#e6e7eb]">
                Desktop Antigravity Connector (Node 22+)
              </p>
              <a
                href={REPO_LINKS.connectorArchive}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#a8c7fa] hover:underline"
              >
                <Download className="h-3 w-3 shrink-0" aria-hidden="true" />
                Download .zip
              </a>
            </div>
            <div className="rounded-lg border border-[#33363d] bg-[#0c0d10] p-3 font-mono text-[11px] text-[#c9d1d9]">
              <pre
                translate="no"
                className="thin-scroll overflow-x-auto whitespace-pre-wrap break-all leading-relaxed sm:whitespace-pre sm:break-normal"
              >
                <code>{CONNECTOR_STEPS.map((s) => s.command).join('\n')}</code>
              </pre>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a
                href={REPO_LINKS.connectorDir}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#9ba0a9] hover:text-[#e6e7eb]"
              >
                View connector/README.md
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={copyCommand}
                aria-live="polite"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#33363d] bg-[#26282e] px-3 py-1.5 text-xs font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#6dd58c]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
                )}
                {copied ? 'Copied setup commands' : 'Copy all commands'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
