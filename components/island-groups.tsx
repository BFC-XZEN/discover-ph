import { CreditedImage } from "@/components/credited-image";
import { images, promo } from "@/data/site-content";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function IslandGroups() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow-pill">
            Start anywhere
          </p>
          <h2 className="mt-3 font-display text-3xl text-ocean sm:text-5xl">
            Three island groups. Endless first days.
          </h2>
          <span className="gold-rule mt-4 block" aria-hidden="true" />
        </div>
        <p className="max-w-md text-[1.05rem] leading-relaxed text-ink-soft">
          Choose a map, then wander. Every card below opens real destinations with
          their full portraits.
        </p>
      </div>
      <ul className="stagger-cards mt-10 grid gap-5 lg:grid-cols-3">
        {promo.groups.map((group) => {
          const image = images[group.imageKey];
          return (
            <li key={group.id}>
              <Link
                href={group.href}
                className="group relative block overflow-hidden rounded-[1.7rem] image-frame motion-safe:transition-transform motion-safe:hover:-translate-y-1"
              >
                <CreditedImage
                  image={image}
                  className="aspect-[3/4] min-h-[22rem]"
                  sizes="(min-width: 1024px) 32vw, 100vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ocean via-ocean/25 to-ocean/10" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-paper">
                  <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
                    {group.kicker}
                  </p>
                  <h3 className="mt-2 flex items-center justify-between font-display text-4xl">
                    {group.name}
                    <ArrowUpRight
                      className="size-6 text-gold motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="mt-3 text-[1.02rem] leading-relaxed text-sand">
                    {group.text}
                  </p>
                  <p className="mt-4 text-sm font-bold tracking-wide text-lagoon">
                    {group.places} destinations
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      </div>
    </section>
  );
}
