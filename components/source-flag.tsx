import type { ReactNode } from "react";
import { site } from "@/data/site-content";

type SourceTone = "light" | "dark";

type SourceFlagProps = {
  tone?: SourceTone;
};

export function SourceFlag({ tone = "light" }: SourceFlagProps) {
  return (
    <span
      className={`source-flag ${tone === "dark" ? "source-flag-dark" : ""}`}
      title="Source writing from Lonely Planet"
    >
      <svg
        className="source-flag-mark"
        viewBox="0 0 12 14"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M2.2 1.2v11.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M2.8 1.4h7.2L7.6 4.7l2.4 3.2H2.8z" fill="currentColor" />
      </svg>
      {site.sourceName}
    </span>
  );
}

type SourcePassageProps = {
  children: ReactNode;
  className?: string;
  tone?: SourceTone;
  dropCap?: boolean;
};

export function SourcePassage({
  children,
  className = "",
  tone = "light",
  dropCap = false,
}: SourcePassageProps) {
  return (
    <figure
      className={`source-highlight ${tone === "dark" ? "source-highlight-dark" : ""} ${className}`}
    >
      <SourceFlag tone={tone} />
      <blockquote cite={site.sourceUrl} className={`source-passage-text ${dropCap ? "drop-cap" : ""}`}>
        {children}
      </blockquote>
    </figure>
  );
}
