/** A small Santa hat that sits tilted on the corner of the logo tile. */
export function SantaHat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 34" className={`pointer-events-none ${className}`} aria-hidden="true">
      <path d="M5 26 C8 14 16 5 27 5 C31 5 34 8 35 13 C33 11 30 10.5 28 12 C25 15 26 21 30 26 Z" fill="#D93A3A" />
      <path d="M22 7 C25 6 28 6.5 30 8.5 C27 8.5 24 9.5 22 12 Z" fill="#F26B6B" opacity="0.55" />
      <rect x="2" y="24" width="31" height="8" rx="4" fill="#F7F7F7" />
      <circle cx="35.5" cy="14" r="4" fill="#F7F7F7" />
    </svg>
  );
}
