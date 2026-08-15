import { CreditedImage } from "@/components/credited-image";
import { images, promo } from "@/data/site-content";
import Link from "next/link";

export function JourneyStarters() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <p className="text-sm font-bold tracking-[0.22em] text-teal uppercase">
        How to arrive
      </p>
      <h2 className="mt-2 font-display text-3xl text-ocean sm:text-5xl">
        Pick a first rhythm.
      </h2>
      <p className="prose-narrow mt-4 text-ink-soft">
        No bookings here — only a way in. Coast, highlands, or city, then follow
        the full destination writing on Places.
      </p>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {promo.starters.map((starter, index) => {
          const image = images[starter.imageKey];
          return (
            <li key={starter.title}>
              <Link
                href={starter.href}
                className="group card-journal block overflow-hidden rounded-[1.6rem]"
              >
                <div className="relative aspect-[16/10]">
                  <CreditedImage
                    image={image}
                    className="absolute inset-0 h-full w-full"
                    sizes="(min-width: 768px) 30vw, 100vw"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-gold px-3 py-1 text-xs font-bold tracking-[0.16em] text-ink uppercase">
                    0{index + 1}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl text-ocean">{starter.title}</h3>
                  <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">
                    {starter.text}
                  </p>
                  <p className="mt-4 text-sm font-bold tracking-wide text-coral">
                    Open this route
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
