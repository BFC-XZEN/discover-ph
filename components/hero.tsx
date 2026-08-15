import Image from "next/image";
import Link from "next/link";
import { Compass, Feather } from "lucide-react";
import { CreditedImage } from "@/components/credited-image";
import { homeContent, promo } from "@/data/site-content";

export function Hero() {
  const { hero } = homeContent;

  return (
    <section className="relative isolate min-h-[92vh] overflow-hidden bg-ocean text-paper">
      <CreditedImage
        image={homeContent.islandsBeaches.image}
        className="absolute inset-0 h-full w-full"
        sizes="100vw"
        priority
        objectPosition="center 38%"
      />
      <div className="absolute inset-0 bg-linear-to-r from-ocean via-ocean/78 to-ocean/30" />
      <div className="absolute inset-0 bg-linear-to-t from-ocean/80 via-transparent to-ocean/25" />
      <div className="island-contour pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="sun-burst pointer-events-none absolute top-16 right-8 hidden h-44 w-44 lg:block" aria-hidden="true" />
      <Image
        src="/icons/banca.svg"
        alt=""
        width={144}
        height={72}
        className="pointer-events-none absolute right-8 bottom-10 hidden w-36 opacity-80 brightness-0 invert lg:block"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-4 pt-28 pb-16 sm:px-6 lg:justify-center lg:pb-24">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-ocean/40 px-3 py-1 text-xs font-bold tracking-[0.28em] text-gold uppercase backdrop-blur-sm">
          {promo.welcome} · {hero.eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl">
          {hero.heading}
        </h1>
        <p className="mt-6 max-w-2xl text-[1.08rem] leading-relaxed text-sand sm:text-[1.2rem]">
          {hero.paragraph}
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
        <ul className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
          {hero.stats.map((stat) => (
            <li
              key={stat.label}
              className="rounded-2xl border border-gold/25 bg-ocean/45 px-4 py-4 backdrop-blur-md"
            >
              <p className="font-display text-3xl text-gold sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm font-semibold tracking-[0.16em] text-sand uppercase">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
