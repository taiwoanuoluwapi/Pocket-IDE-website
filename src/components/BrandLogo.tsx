import { BRANDS, type BrandId } from '../data/brands';

/** A brand mark on a white app-icon tile, in the brand's own colour. */
export function BrandLogo({ id, size = 32, className = '' }: { id: BrandId; size?: number; className?: string }) {
  const brand = BRANDS[id];
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[28%] bg-white shadow-[0_1px_0_rgba(255,255,255,0.4)_inset,0_4px_14px_rgba(0,0,0,0.35)] ${className}`}
      style={{ width: size, height: size }}
      title={brand.name}
    >
      <svg viewBox="0 0 24 24" width={size * 0.56} height={size * 0.56} role="img" aria-label={brand.name}>
        <path d={brand.path} fill={brand.hex} />
      </svg>
    </span>
  );
}
