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
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={destination.image.src}
          alt={destination.image.alt}
          width={destination.image.width}
          height={destination.image.height}
          quality={85}
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.06]"
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ocean/75 via-transparent to-transparent" />
        <p className="absolute top-3 left-3 rounded-full bg-gold px-3 py-1 text-xs font-bold tracking-[0.16em] text-ink uppercase">
          {destination.regionLabel}
        </p>
        <p className="absolute right-3 bottom-3 left-3 font-display text-2xl text-paper drop-shadow-sm">
          {destination.name}
        </p>
      </div>
      <div className="flex flex-1 flex-col border-t-4 border-gold p-5 sm:p-6">
        <h3 className="sr-only">{destination.name}</h3>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-teal">
          <MapPin className="size-3.5" aria-hidden="true" />
          {destination.regionLabel} island group
        </p>
        <p className="source-highlight mt-4 flex-1 text-[1.05rem] leading-relaxed text-ink">
          {destination.description}
        </p>
        {href ? (
          <span className="mt-5 text-sm font-bold tracking-wide text-coral">
            Wander this place →
          </span>
        ) : null}
      </div>
    </>
  );

  const className = `group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-ocean/12 bg-paper shadow-[0_16px_40px_rgba(7,59,76,0.1)] motion-safe:transition-transform motion-safe:hover:-translate-y-1 ${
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
