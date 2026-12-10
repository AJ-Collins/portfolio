/**
 * The mark: three stacked layers. Frontend, backend and the model underneath,
 * which is the whole stack this portfolio is about.
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M32 5 58 19 32 33 6 19Z" className="fill-gold" />
      <path d="M8 31.5 32 44.5 56 31.5" fill="none" strokeWidth="6" className="stroke-primary" />
      <path d="M8 44 32 57 56 44" fill="none" strokeWidth="6" className="stroke-ink" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-heading text-lg font-extrabold leading-none tracking-tight text-ink">
        Collins Kiprotich
      </span>
    </span>
  );
}
