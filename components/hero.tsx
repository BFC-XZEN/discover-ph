import Link from "next/link";
import { Compass, Feather } from "lucide-react";
import { CreditedImage } from "@/components/credited-image";
import { homeContent, images, promo } from "@/data/site-content";

export function Hero() {
  const { hero } = homeContent;
  const heroImage = images.elNidoKarsts;

  return (
    <section className="relative isolate h-[100svh] min-h-[40rem] overflow-hidden bg-ocean text-paper">
      <CreditedImage
        image={heroImage}
        fillParent
        sizes="100vw"
        priority
        kenBurns
        quality={90}
        objectPosition="center 35%"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-linear-to-r from-ocean/72 via-ocean/25 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-linear-to-t from-ocean/62 via-transparent to-ocean/10"
        aria-hidden="true"
      />
      <div className="hero-copy relative z-10 mx-auto flex h-full min-h-[40rem] max-w-6xl flex-col justify-end px-4 pt-28 pb-12 sm:px-6 lg:pb-16">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/45 bg-ocean/35 px-3 py-1 text-xs font-bold tracking-[0.28em] text-gold uppercase backdrop-blur-sm">
          {promo.welcome} · {hero.eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.05] font-semibold text-balance sm:text-6xl lg:text-7xl">
          {hero.heading}
        </h1>
        <p className="mt-6 max-w-xl rounded-2xl border border-gold/25 bg-ocean/40 p-4 text-[1.08rem] leading-relaxed text-sand backdrop-blur-md sm:text-[1.15rem]">
          {hero.paragraph}
        </p>
        <p className="mt-3 text-xs font-semibold tracking-[0.16em] text-sand/80 uppercase">
          Source: Lonely Planet
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={hero.primaryCta.href}
            className="btn-primary inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            {hero.primaryCta.label}
          </Link>
          <Link
            href={hero.secondaryCta.href}
            className="btn-secondary inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold"
          >
            <Feather className="h-4 w-4" aria-hidden="true" />
            {hero.secondaryCta.label}
          </Link>
        </div>
        <ul className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
          {hero.stats.map((stat) => (
            <li
              key={stat.label}
              className="rounded-2xl border border-gold/25 bg-ocean/40 px-4 py-4 backdrop-blur-md"
            >
              <p className="font-display text-3xl text-gold sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm font-semibold tracking-[0.16em] text-sand uppercase">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-xl text-xs font-semibold tracking-[0.12em] text-sand/80 uppercase">
          Bacuit Bay, El Nido · Photo {heroImage.photographer} · {heroImage.license}
        </p>
      </div>
    </section>
  );
}
