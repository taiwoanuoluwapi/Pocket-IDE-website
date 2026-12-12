import { useEffect, useState, type FormEvent } from 'react';
import { X, Cloud, Laptop, Check, Copy } from 'lucide-react';
import type { ComputeTarget } from '../data/landingData';

interface EarlyAccessModalProps {
  open: boolean;
  defaultMode: ComputeTarget;
  onClose: () => void;
}

export function EarlyAccessModal({ open, defaultMode, onClose }: EarlyAccessModalProps) {
  const [mode, setMode] = useState<ComputeTarget>(defaultMode);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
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

  const command = 'npx pocket-ide pair --antigravity';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-slate-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pocket-modal-heading"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <h3 id="pocket-modal-heading" className="text-2xl font-bold text-slate-900">
          Start from your phone
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">
          Choose how you want to run your first workspace and reserve your onboarding link.
        </p>

        <div
          role="tablist"
          aria-label="Select compute engine"
          className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'cloud'}
            onClick={() => setMode('cloud')}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] ${
              mode === 'cloud'
                ? 'bg-[#0B5FFF] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
            Cloud server
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'local'}
            onClick={() => setMode('local')}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
              mode === 'local'
                ? 'bg-[#0D9488] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
            Local computer
          </button>
        </div>

        {mode === 'local' && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-[#F7F8FA] p-3.5">
            <p className="text-xs font-medium text-slate-700">
              Run once on your computer to pair it with your phone:
            </p>
            <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#0B1120] px-3 py-2 font-mono text-xs text-emerald-300">
              <span translate="no" className="truncate">
                {command}
              </span>
              <button
                type="button"
                onClick={copyCommand}
                aria-label={copied ? 'Command copied' : 'Copy pairing command'}
                className="inline-flex shrink-0 items-center gap-1 rounded bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-100 transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        )}

        {submitted ? (
          <div
            aria-live="polite"
            className="mt-5 rounded-xl border border-[#0D9488]/30 bg-[#0D9488]/10 p-5 text-center"
          >
            <p className="text-sm font-bold text-[#0F766E]">Invite reserved</p>
            <p className="mt-1.5 text-sm text-slate-800">
              Saved your{' '}
              <span className="font-semibold">
                {mode === 'cloud' ? 'Cloud Server' : 'Local Computer Bridge'}
              </span>{' '}
              invite for <span translate="no" className="font-mono font-medium">{email}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setEmail('');
                onClose();
              }}
              className="mt-4 w-full rounded-lg bg-[#0F172A] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <div>
              <label htmlFor="pocket-email" className="block text-xs font-medium text-slate-700">
                Email address
              </label>
              <input
                id="pocket-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                spellCheck={false}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com…"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus-visible:border-[#0B5FFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]/25"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#0B5FFF] py-3 text-xs font-semibold text-white transition-colors hover:bg-[#094ED6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] focus-visible:ring-offset-2"
            >
              {mode === 'cloud' ? 'Reserve cloud workspace' : 'Send pairing instructions'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
