import Link from "next/link";

export function ReelMark({ size = 28 }: { size?: number }) {
  // Spool film-reel mark — a circle with three smaller circular cutouts.
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      aria-hidden
      className="block"
    >
      <circle cx="16" cy="16" r="15" fill="var(--ink)" />
      <circle cx="16" cy="16" r="3" fill="var(--paper)" />
      <circle cx="16" cy="6.5" r="2.4" fill="var(--paper)" />
      <circle cx="24" cy="20" r="2.4" fill="var(--paper)" />
      <circle cx="8"  cy="20" r="2.4" fill="var(--paper)" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <ReelMark />
      <span className="font-display text-2xl font-extrabold tracking-tight" style={{ fontStretch: "80%" }}>
        SPOOL
      </span>
    </Link>
  );
}

export function SmallWordmark() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <ReelMark size={22} />
      <span className="font-display text-lg font-extrabold tracking-tight" style={{ fontStretch: "80%" }}>
        SPOOL
      </span>
    </Link>
  );
}
