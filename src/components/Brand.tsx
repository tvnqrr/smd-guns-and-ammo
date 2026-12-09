type SvgProps = React.SVGProps<SVGSVGElement>;

/** Bespoke geometric crosshair-in-shield emblem for SMD GUNS & AMMO. */
export function Emblem({ className = "h-9 w-9", ...rest }: SvgProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <path
        d="M24 2.5 42 9.2v14.1c0 11.2-7.3 19.3-18 22.2C13.3 42.6 6 34.5 6 23.3V9.2L24 2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 7.2 37.4 12v11.3c0 8.9-5.6 15.4-13.4 17.8C16.2 38.7 10.6 32.2 10.6 23.3V12L24 7.2Z"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="23" r="8.4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="23" r="2.1" fill="currentColor" />
      <path
        d="M24 9.6v6.6M24 29.9v6.6M10.9 23h6.6M30.5 23h6.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span className="font-display text-[15px] leading-none sm:text-[17px]">
        SMD GUNS &amp; AMMO
      </span>
      {!compact && (
        <span className="font-mono-spec mt-1 text-[9px] uppercase tracking-[0.3em] opacity-55">
          Goodyear, AZ
        </span>
      )}
    </span>
  );
}

/* ---------- Custom line icons (no icon font, no emoji) ---------- */

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

export function IconArrow({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconPhone({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <path d="M6.2 3.5h3.1l1.6 4-2 1.4a12.3 12.3 0 0 0 6.2 6.2l1.4-2 4 1.6v3.1a1.7 1.7 0 0 1-1.9 1.7C10.6 18.8 5.2 13.4 4.5 5.4a1.7 1.7 0 0 1 1.7-1.9Z" />
    </svg>
  );
}

export function IconPin({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function IconClock({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.3V12l3.2 2" />
    </svg>
  );
}

export function IconStar({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...rest}>
      <path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8l5.9-.8L12 3.6Z" />
    </svg>
  );
}

export function IconInstagram({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconTransfer({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <path d="M3.5 8.5h13M13 5l3.5 3.5L13 12" />
      <path d="M20.5 15.5h-13M11 19l-3.5-3.5L11 12" />
    </svg>
  );
}

export function IconTarget({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 1.8v3.4M12 18.8v3.4M1.8 12h3.4M18.8 12h3.4" />
    </svg>
  );
}

export function IconShield({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <path d="M12 2.8 19.5 6v6c0 4.9-3.1 8.4-7.5 9.5C7.6 20.4 4.5 16.9 4.5 12V6L12 2.8Z" />
      <path d="m8.8 11.8 2.3 2.3 4.1-4.3" />
    </svg>
  );
}

export function IconScope({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 4.5v15M4.5 12h15" strokeOpacity="0.45" />
      <path d="M12 9.2v5.6M9.2 12h5.6" />
    </svg>
  );
}

export function IconRounds({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <path d="M5.5 20.5V11l2.2-3.3V3.5h-2.2M5.5 11h4.4" transform="translate(-0.5 0)" />
      <path d="M13 20.5V11l2.2-3.3V3.5H13M13 11h4.4" />
    </svg>
  );
}

export function IconCopy({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <rect x="8.5" y="8.5" width="12" height="12" rx="2.2" />
      <path d="M15.5 5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
    </svg>
  );
}

export function IconCheck({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <path d="m4.5 12.5 4.8 4.8L19.5 7" />
    </svg>
  );
}

export function IconClose({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function IconMenu({ className = "h-4 w-4", ...rest }: SvgProps) {
  return (
    <svg {...base} className={className} {...rest}>
      <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />
    </svg>
  );
}
