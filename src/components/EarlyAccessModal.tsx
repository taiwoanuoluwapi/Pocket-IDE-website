import { useEffect, useState, type FormEvent } from 'react';
import { X, Cloud, Laptop, CheckCircle2, Copy, Check } from 'lucide-react';

interface EarlyAccessModalProps {
  open: boolean;
  defaultMode: 'cloud' | 'local';
  onClose: () => void;
}

export function EarlyAccessModal({ open, defaultMode, onClose }: EarlyAccessModalProps) {
  const [mode, setMode] = useState<'cloud' | 'local'>(defaultMode);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setMode(defaultMode);
    }
  }, [open, defaultMode]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const bridgeCommand = 'npx pocket-ide pair --antigravity';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bridgeCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pocket-modal-title"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#0b1120] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
          Pocket IDE Access
        </span>
        <h3 id="pocket-modal-title" className="mt-3 font-display text-2xl font-bold text-white">
          Start building from your phone
        </h3>
        <p className="mt-1.5 text-sm text-slate-300">
          Pick how you want to run your first workspace and get your mobile quick-start link.
        </p>

        {/* Mode selector */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-black/30 p-1.5">
          <button
            type="button"
            onClick={() => setMode('cloud')}
            className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
              mode === 'cloud'
                ? 'bg-violet-500/20 text-violet-200 ring-1 ring-violet-400/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cloud className="h-3.5 w-3.5" />
            Cloud Server
          </button>
          <button
            type="button"
            onClick={() => setMode('local')}
            className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
              mode === 'local'
                ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Laptop className="h-3.5 w-3.5" />
            Local Computer
          </button>
        </div>

        {mode === 'local' && (
          <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-3.5">
            <p className="text-xs font-medium text-cyan-200">
              Run this once on your home/office computer to pair with your phone:
            </p>
            <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-black/50 px-3 py-2 font-mono text-xs text-cyan-300">
              <span className="truncate">{bridgeCommand}</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-[11px] text-white hover:bg-white/20"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        )}

        {submitted ? (
          <div className="mt-5 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />
            <p className="mt-2 font-display text-base font-bold text-white">You&apos;re on the list!</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              We reserved your <span className="font-semibold text-white">{mode === 'cloud' ? 'Cloud Server' : 'Local Computer Bridge'}</span>{' '}
              onboarding invite for <span className="font-mono text-emerald-300">{email}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setEmail('');
                onClose();
              }}
              className="mt-4 w-full rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <div>
              <label htmlFor="waitlist-email" className="block text-xs font-medium text-slate-300">
                Email or GitHub handle
              </label>
              <input
                id="waitlist-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:brightness-110"
            >
              {mode === 'cloud' ? 'Reserve Cloud Server Access' : 'Get Mobile Pairing Invite'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
