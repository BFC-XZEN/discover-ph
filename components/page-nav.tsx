import { pageSequence } from "@/data/site-content";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

type PageNavProps = {
  currentHref: string;
};

export function PageNav({ currentHref }: PageNavProps) {
  const index = pageSequence.findIndex((page) => page.href === currentHref);
  const previous = index > 0 ? pageSequence[index - 1] : null;
  const next = index >= 0 && index < pageSequence.length - 1 ? pageSequence[index + 1] : null;

  return (
    <nav
      aria-label="Previous and next pages"
      className="mt-16 grid gap-4 border-t-2 border-gold/30 pt-8 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          href={previous.href}
          className="group panel-isolate rounded-3xl border-t-4 border-t-gold p-5 motion-safe:transition-colors hover:border-teal"
        >
          <p className="flex items-center gap-2 text-sm font-bold tracking-[0.16em] text-teal uppercase">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Previous
          </p>
          <p className="mt-2 font-display text-2xl text-ocean">{previous.label}</p>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group panel-isolate rounded-3xl border-t-4 border-t-gold p-5 text-right motion-safe:transition-colors hover:border-teal"
        >
          <p className="flex items-center justify-end gap-2 text-sm font-bold tracking-[0.16em] text-teal uppercase">
            Next
            <ArrowRight className="size-4" aria-hidden="true" />
          </p>
          <p className="mt-2 font-display text-2xl text-ocean">{next.label}</p>
        </Link>
      ) : null}
    </nav>
  );
}
