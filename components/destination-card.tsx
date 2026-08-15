import type { Destination } from "@/data/site-content";
import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type DestinationCardProps = {
  destination: Destination;
  href?: string;
  featured?: boolean;
};

export function DestinationCard({
  destination,
  href,
  featured = false,
}: DestinationCardProps) {
  const content = (
    <>
      <div className="relative min-h-[16rem] overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]">
        <Image
          src={destination.image.src}
          alt={destination.image.alt}
          fill
          quality={85}
          className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]"
          sizes="(min-width: 1024px) 22rem, 100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ocean/55 via-transparent to-transparent" />
        <p className="absolute top-4 left-4 rounded-full bg-gold px-3 py-1 text-xs font-bold tracking-[0.16em] text-ink uppercase">
          {destination.regionLabel}
        </p>
      </div>
      <div className="flex flex-1 flex-col border-t-4 border-gold p-6 sm:p-8 lg:border-t-0 lg:border-l-4">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-teal">
          <MapPin className="size-3.5" aria-hidden="true" />
          {destination.regionLabel} island group
        </p>
        <h3 className="mt-2 font-display text-3xl text-ocean sm:text-4xl">
          {destination.name}
        </h3>
        <span className="gold-rule mt-4 block" aria-hidden="true" />
        <p className="source-highlight mt-5 text-[1.125rem] leading-[1.8] text-ink">
          {destination.description}
        </p>
        <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-ink-soft uppercase">
          Source: Lonely Planet
        </p>
        {href ? (
          <span className="mt-5 text-sm font-bold tracking-wide text-coral">
            Open this place →
          </span>
        ) : null}
      </div>
    </>
  );

  const className = `group grid overflow-hidden rounded-[1.6rem] border border-ocean/12 bg-paper shadow-[0_16px_40px_rgba(7,59,76,0.1)] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)] ${
    featured ? "ring-2 ring-gold/50" : "scroll-mt-36"
  }`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <article id={destination.id} className={className}>
      {content}
    </article>
  );
}
