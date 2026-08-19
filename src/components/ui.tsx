import type { ReactNode } from "react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="7.25" stroke="#4fd6ff" strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="5.5" stroke="#f2a63c" strokeWidth="1.6" />
        <path d="M16 6.5V9M16 23V25.5M6.5 16H9M23 16H25.5" stroke="#4fd6ff" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
      </svg>
      <span className="font-display text-[17px] font-medium tracking-tight text-bone">
        Linear
      </span>
    </span>
  );
}

export function Avatar({ initials }: { initials: string }) {
  return (
    <div
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface2 font-mono text-[9px] text-mute ring-1 ring-line2"
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

export function Eyebrow({ children, index = "01" }: { children: ReactNode; index?: string }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line2 bg-surface/60 px-3 py-1">
      <span className="font-mono text-[10px] text-signal">{index}</span>
      <span className="h-3 w-px bg-line2" aria-hidden="true" />
      <span className="tick-label text-mute">{children}</span>
    </div>
  );
}

export function SheetLabel({ sheet, title }: { sheet: string; title: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
        {sheet}
      </span>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute2">
        {title}
      </span>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <p className="mb-3 font-mono text-[12px] uppercase tracking-[0.16em] text-signal">
          {eyebrow}
        </p>
      )}
      <h2 className="text-balance font-display text-[32px] font-medium leading-[1.15] tracking-tight text-bone sm:text-[40px]">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[16px] leading-relaxed text-mute ${
            align === "center" ? "mx-auto max-w-[520px]" : "max-w-[520px]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/** A rotated stamp mark — the one decorative flourish, echoing an approval stamp on a drawing sheet. Honest copy only, never a fabricated metric. */
export function Stamp({ children }: { children: ReactNode }) {
  return (
    <div
      className="animate-stampIn inline-flex -rotate-[8deg] items-center gap-1.5 rounded-md border-2 border-signal/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-signal"
      style={{ opacity: 0 }}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      {children}
    </div>
  );
}
