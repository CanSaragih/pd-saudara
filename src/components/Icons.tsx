interface IconProps {
  className?: string;
}

/** Simple geometric H-Beam steel cross-section mark (structural steel identity) */
export function SteelBeamMark({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" fill="currentColor" />
      <path
        d="M6 5.5H18V8.5H13.6V15.5H18V18.5H6V15.5H10.4V8.5H6V5.5Z"
        fill="var(--accent)"
      />
    </svg>
  );
}

export function ArrowRightIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 8H13M9 4L13 8L9 12" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" />
    </svg>
  );
}

export function ArrowUpIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 13V3M4 7L8 3L12 7" />
    </svg>
  );
}

export function SunIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.5 4.5M11.5 11.5L12.6 12.6M12.6 3.4L11.5 4.5M4.5 11.5L3.4 12.6" />
    </svg>
  );
}

export function MoonIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.8 9.8A5.2 5.2 0 0 1 6.2 3.2a5.5 5.5 0 1 0 6.6 6.6Z" />
    </svg>
  );
}

export function PlusIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 3V13M3 8H13" />
    </svg>
  );
}

export function MinusIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 8H13" />
    </svg>
  );
}

export function SearchIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  );
}

export function CloseIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" />
    </svg>
  );
}

export function MenuIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 4.5H14M2 8H14M2 11.5H14" />
    </svg>
  );
}

export function CopyIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <rect x="5.5" y="5.5" width="8" height="8" />
      <path d="M10.5 5.5V2.5H2.5V10.5H5.5" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 8.5L6.5 12L13 4.5" />
    </svg>
  );
}

export function MapPinIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 14.2S3.2 9.6 3.2 6.2a4.8 4.8 0 1 1 9.6 0c0 3.4-4.8 8-4.8 8Z" />
      <circle cx="8" cy="6.2" r="1.5" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.5 6L8 10.5L12.5 6" />
    </svg>
  );
}

export function ChevronLeftIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M10 3.5L5.5 8L10 12.5" />
    </svg>
  );
}

export function ChevronRightIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 3.5L10.5 8L6 12.5" />
    </svg>
  );
}

export function HomeBeamIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 9.5L10 3.5L17 9.5V16.5H12.5V12H7.5V16.5H3V9.5Z" />
    </svg>
  );
}

export function SteelStackIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 4.5H16V7H11.5V13H16V15.5H4V13H8.5V7H4V4.5Z" />
    </svg>
  );
}

export function PriceListIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <rect x="3.5" y="3.5" width="13" height="13" />
      <path d="M6.5 7.5H13.5M6.5 10.5H11.5M6.5 13.5H10" />
    </svg>
  );
}

export function PauseIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="3" width="2.8" height="10" />
      <rect x="9.2" y="3" width="2.8" height="10" />
    </svg>
  );
}

export function PlayIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 3L13 8L4.5 13V3Z" />
    </svg>
  );
}

/** Custom sketched technical line icons (Video 4 motif) for rules & FAQ */
export function SteelSketchIcon({
  kind,
  className = "h-9 w-9",
}: {
  kind: "truck" | "caliper" | "cut" | "check" | "sni" | "price" | "store";
  className?: string;
}) {
  if (kind === "truck") {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
        <rect x="4" y="16" width="21" height="11" stroke="currentColor" strokeWidth="1.4" />
        <path d="M25 19H32L36 24V27H25V19Z" stroke="currentColor" strokeWidth="1.4" />
        <line x1="2" y1="12" x2="29" y2="12" stroke="var(--accent)" strokeWidth="2.4" />
        <circle cx="11" cy="29" r="3.2" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="30" cy="29" r="3.2" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (kind === "caliper" || kind === "sni") {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
        <path d="M6 15H34V21H18V29H13V21H6V15Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M22 15V29H26V21" stroke="var(--accent)" strokeWidth="1.6" />
        <line x1="10" y1="15" x2="10" y2="18.5" stroke="currentColor" strokeWidth="1.2" />
        <line x1="15" y1="15" x2="15" y2="18.5" stroke="currentColor" strokeWidth="1.2" />
        <line x1="20" y1="15" x2="20" y2="18.5" stroke="currentColor" strokeWidth="1.2" />
        <line x1="28" y1="15" x2="28" y2="18.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  if (kind === "cut") {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
        <path d="M6 10H34V14H23V26H34V30H6V26H17V14H6V10Z" stroke="currentColor" strokeWidth="1.4" />
        <line x1="20" y1="5" x2="20" y2="35" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="3 3" />
      </svg>
    );
  }
  if (kind === "price") {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
        <rect x="7" y="7" width="26" height="26" stroke="currentColor" strokeWidth="1.4" />
        <line x1="7" y1="14" x2="33" y2="14" stroke="var(--accent)" strokeWidth="2" />
        <line x1="12" y1="20" x2="22" y2="20" stroke="currentColor" strokeWidth="1.3" />
        <line x1="25" y1="20" x2="29" y2="20" stroke="var(--accent)" strokeWidth="1.5" />
        <line x1="12" y1="26" x2="22" y2="26" stroke="currentColor" strokeWidth="1.3" />
        <line x1="25" y1="26" x2="29" y2="26" stroke="var(--accent)" strokeWidth="1.5" />
      </svg>
    );
  }
  if (kind === "store") {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
        <path d="M5 17L20 8L35 17V32H5V17Z" stroke="currentColor" strokeWidth="1.4" />
        <rect x="14" y="21" width="12" height="11" stroke="var(--accent)" strokeWidth="1.6" />
        <line x1="9" y1="17" x2="31" y2="17" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <rect x="7" y="7" width="26" height="26" stroke="currentColor" strokeWidth="1.4" />
      <path d="M13 20.5L18 25.5L28 14.5" stroke="var(--accent)" strokeWidth="2.2" />
    </svg>
  );
}
