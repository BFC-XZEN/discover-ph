import Link from "next/link";

export function SiteLogo() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5 text-ocean"
      aria-label="Discover PH home"
    >
      <span className="relative grid size-10 place-items-center rounded-full bg-ocean text-gold shadow-[inset_0_0_0_1px_rgba(244,185,66,0.35)]">
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <circle cx="16" cy="14" r="3.1" fill="currentColor" />
          <g fill="currentColor" transform="translate(16 14)">
            <rect x="-0.8" y="-9.2" width="1.6" height="3.6" rx="0.8" />
            <rect x="-0.8" y="-9.2" width="1.6" height="3.6" rx="0.8" transform="rotate(45)" />
            <rect x="-0.8" y="-9.2" width="1.6" height="3.6" rx="0.8" transform="rotate(90)" />
            <rect x="-0.8" y="-9.2" width="1.6" height="3.6" rx="0.8" transform="rotate(135)" />
            <rect x="-0.8" y="-9.2" width="1.6" height="3.6" rx="0.8" transform="rotate(180)" />
            <rect x="-0.8" y="-9.2" width="1.6" height="3.6" rx="0.8" transform="rotate(225)" />
            <rect x="-0.8" y="-9.2" width="1.6" height="3.6" rx="0.8" transform="rotate(270)" />
            <rect x="-0.8" y="-9.2" width="1.6" height="3.6" rx="0.8" transform="rotate(315)" />
          </g>
          <path
            d="M7 23c3.4-3.4 6.4-3.8 9.2-2.2 2.6 1.5 4.4-1.8 8.3-1.8"
            fill="none"
            stroke="#14B8A6"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-semibold tracking-tight">
          Discover PH
        </span>
        <span className="block text-[0.7rem] font-semibold tracking-[0.18em] text-teal uppercase">
          Island journal
        </span>
      </span>
    </Link>
  );
}
