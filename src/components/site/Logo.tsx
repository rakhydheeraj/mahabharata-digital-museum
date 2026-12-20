export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="5" />
      <path d="M32 10v17M32 37v17M10 32h17M37 32h17M16.4 16.4l12.1 12.1M35.5 35.5l12.1 12.1M47.6 16.4L35.5 28.5M28.5 35.5L16.4 47.6" />
    </svg>
  );
}

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-gold ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-linear-to-r from-transparent to-gold/70" />
      <span className="size-1.5 rotate-45 bg-gold" />
      <LogoMark className="size-5" />
      <span className="size-1.5 rotate-45 bg-gold" />
      <span className="h-px w-16 bg-linear-to-l from-transparent to-gold/70" />
    </div>
  );
}
