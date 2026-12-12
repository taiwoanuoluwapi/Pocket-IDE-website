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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pocket-modal-heading"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-zinc-700 bg-[#0E0F13] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-[#14151B] text-zinc-400 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="font-mono text-[11px] font-semibold tracking-wider text-[#FF4D1C] uppercase">
          Pocket IDE Access
        </p>
        <h3 id="pocket-modal-heading" className="mt-2 text-2xl font-extrabold text-white">
          Launch from your phone
        </h3>
        <p className="mt-1.5 text-sm text-zinc-400">
          Select your preferred compute target to reserve instant onboarding.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl border border-zinc-800 bg-[#09090B] p-1">
          <button
            type="button"
            onClick={() => setMode('cloud')}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 font-mono text-xs font-semibold transition ${
              mode === 'cloud' ? 'bg-[#FF4D1C] text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Cloud className="h-3.5 w-3.5" />
            Cloud Server
          </button>
          <button
            type="button"
            onClick={() => setMode('local')}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 font-mono text-xs font-semibold transition ${
              mode === 'local'
                ? 'bg-[#10D98D] text-[#09090B]'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Laptop className="h-3.5 w-3.5" />
            Local PC
          </button>
        </div>

        {mode === 'local' && (
          <div className="mt-4 rounded-xl border border-zinc-800 bg-[#09090B] p-3.5">
            <p className="font-mono text-[10px] text-zinc-400">PAIRING DAEMON COMMAND</p>
            <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-[#14151B] px-3 py-2 font-mono text-xs text-[#10D98D]">
              <span className="truncate">{command}</span>
              <button
                type="button"
                onClick={copyCommand}
                className="inline-flex shrink-0 items-center gap-1 rounded bg-zinc-800 px-2 py-1 text-[10px] text-zinc-200 hover:bg-zinc-700"
              >
                {copied ? <Check className="h-3 w-3 text-[#10D98D]" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        )}

        {submitted ? (
          <div className="mt-5 rounded-xl border border-[#10D98D]/30 bg-[#10D98D]/10 p-5 text-center">
            <p className="font-mono text-xs font-bold text-[#10D98D]">INVITE QUEUED</p>
            <p className="mt-1.5 text-sm text-white">
              Reserved <span className="font-semibold">{mode === 'cloud' ? 'Cloud Server' : 'Local Computer Bridge'}</span>{' '}
              onboarding for <span className="font-mono text-[#10D98D]">{email}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setEmail('');
                onClose();
              }}
              className="mt-4 w-full rounded-lg bg-[#F4F3EE] py-2.5 text-xs font-bold text-[#09090B]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <div>
              <label htmlFor="pocket-email" className="block font-mono text-[11px] text-zinc-400">
                EMAIL ADDRESS
              </label>
              <input
                id="pocket-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="builder@domain.com"
                className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none focus:border-[#FF4D1C]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#FF4D1C] py-3 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#ff6238]"
            >
              {mode === 'cloud' ? 'Reserve Cloud Sandbox' : 'Get Mobile Pairing Link'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
