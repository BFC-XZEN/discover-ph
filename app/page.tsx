import type { Metadata } from "next";
import Link from "next/link";
import {
  Fish,
  Landmark,
  Mountain,
  Sailboat,
  Trees,
  Users,
  Waves,
} from "lucide-react";
import { CreditedImage } from "@/components/credited-image";
import { DestinationCard } from "@/components/destination-card";
import { Hero } from "@/components/hero";
import { IslandGroups } from "@/components/island-groups";
import { IslandMarquee } from "@/components/island-marquee";
import { JourneyStarters } from "@/components/journey-starters";
import { PageNav } from "@/components/page-nav";
import { PhotoMosaic } from "@/components/photo-mosaic";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";
import {
  getFeaturedDestinations,
  homeContent,
  images,
  pageMeta,
} from "@/data/site-content";

export const metadata: Metadata = createPageMetadata({
  ...pageMeta.home,
  path: "/",
});

const reasonIcons = {
  People: Users,
  Culture: Landmark,
  Nature: Trees,
  Adventure: Mountain,
};

export default function HomePage() {
  const featured = getFeaturedDestinations();
  const islandsImage = homeContent.islandsBeaches.image;

  return (
    <main id="main-content">
      <Hero />
      <IslandMarquee />

      <section className="band-sand py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <SectionHeading
            eyebrow={homeContent.islandsBeaches.eyebrow}
            heading={homeContent.islandsBeaches.heading}
          />
          <p className="source-highlight prose-narrow mt-6 text-[1.125rem] leading-[1.8] text-ink">
            {homeContent.islandsBeaches.paragraph}
          </p>
          <p className="mt-3 text-xs font-semibold tracking-[0.16em] text-ink-soft uppercase">
            Source: Lonely Planet
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-teal">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-paper px-3 py-2">
              <Sailboat className="h-4 w-4" aria-hidden="true" />
              Island-hopping
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-paper px-3 py-2">
              <Fish className="h-4 w-4" aria-hidden="true" />
              Diving waters
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-paper px-3 py-2">
              <Waves className="h-4 w-4" aria-hidden="true" />
              Deserted coastline
            </span>
          </div>
        </div>
        <figure>
          <CreditedImage
            image={islandsImage}
            className="image-frame aspect-[4/3] rounded-3xl"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
          <figcaption className="mt-3 text-sm text-ink-soft">
            El Nido, Palawan. Photo: {islandsImage.photographer},{" "}
            {islandsImage.license}.
          </figcaption>
        </figure>
        </div>
      </section>

      <IslandGroups />

      <section className="band-sand py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Featured places"
            heading={homeContent.featuredHeading}
            description={homeContent.featuredIntro}
          />
          <div className="stagger-cards mt-10 grid gap-8">
            {featured.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                featured
                href={`/places?region=${destination.region}#${destination.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      <PhotoMosaic />

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={homeContent.memory.eyebrow}
          heading={homeContent.memory.heading}
          description={homeContent.memory.intro}
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <figure>
            <CreditedImage
              image={images.jeepney}
              className="image-frame aspect-[4/5] rounded-3xl sm:aspect-[4/3] lg:aspect-[4/5]"
              sizes="(min-width: 1024px) 40vw, 100vw"
              objectPosition="center"
            />
            <figcaption className="mt-3 text-sm text-ink-soft">
              Manila jeepney. Photo: {images.jeepney.photographer},{" "}
              {images.jeepney.license}.
            </figcaption>
          </figure>
          <div className="grid gap-5 sm:grid-cols-2 stagger-cards">
            {homeContent.memory.cards.map((reason) => {
              const Icon = reasonIcons[reason.title as keyof typeof reasonIcons];
              return (
                <article key={reason.title} className="panel-isolate rounded-3xl border-t-4 border-t-gold p-6">
                  <Icon className="h-6 w-6 text-coral" aria-hidden="true" />
                  <h3 className="display mt-4 text-2xl text-ocean">{reason.title}</h3>
                  <p className="source-highlight mt-3 text-[1.05rem] leading-relaxed text-ink">
                    {reason.text}
                  </p>
                  <p className="mt-3 text-[0.7rem] font-semibold tracking-[0.16em] text-ink-soft uppercase">
                    Source: Lonely Planet
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <JourneyStarters />

      <section className="relative overflow-hidden bg-ocean py-20 text-paper">
        <div className="absolute inset-0 island-contour opacity-40" />
        <div className="sun-burst pointer-events-none absolute top-10 right-8 hidden h-40 w-40 lg:block" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <p className="eyebrow-pill bg-gold/20 text-gold">
            Continue the journey
          </p>
          <h2 className="display mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">
            {homeContent.closingCta.heading}
          </h2>
          <span className="gold-rule mt-4 block" aria-hidden="true" />
          <p className="mt-5 max-w-2xl text-paper/85">
            {homeContent.closingCta.text}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/about-ph"
              className="btn-primary inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold"
            >
              Discover Our Story
            </Link>
            <Link
              href="/places"
              className="btn-secondary inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold"
            >
              Explore Places
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <PageNav currentHref="/" />
      </div>
    </main>
  );
}
