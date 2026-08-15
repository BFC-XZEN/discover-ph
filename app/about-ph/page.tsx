import { PageNav } from "@/components/page-nav";
import { SectionHeading } from "@/components/section-heading";
import { aboutContent, images, pageMeta } from "@/data/site-content";
import { createPageMetadata } from "@/lib/metadata";
import {
  Anchor,
  CloudRain,
  Fish,
  Footprints,
  Mountain,
  Ship,
  TentTree,
  Waves,
  Wind,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = createPageMetadata({
  ...pageMeta.about,
  path: "/about-ph",
});

const activityIcons = [
  Ship,
  Wind,
  Mountain,
  TentTree,
  Waves,
  Fish,
  Anchor,
  Wind,
  Footprints,
  Mountain,
  Zap,
];

export default function AboutPhPage() {
  return (
    <main id="main-content">
      <header className="relative isolate overflow-hidden bg-ocean text-paper">
        <Image
          src={images.mayon.src}
          alt={images.mayon.alt}
          fill
          priority
          quality={85}
          className="object-cover hero-kenburns"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ocean/88 via-ocean/50 to-ocean/25" />
        <div className="absolute inset-0 bg-linear-to-t from-ocean/70 via-transparent to-ocean/20" />
        <div className="island-contour pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="sun-burst pointer-events-none absolute top-12 right-10 hidden h-40 w-40 lg:block" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 hero-copy">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-ocean/40 px-3 py-1 text-xs font-bold tracking-[0.28em] text-gold uppercase backdrop-blur-sm">
            Mabuhay · {aboutContent.hero.eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl sm:text-6xl">
            {aboutContent.hero.heading}
          </h1>
          <p className="prose-measure mt-6 text-[1.15rem] leading-relaxed text-sand">
            {aboutContent.hero.lede}
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:py-16">
        <aside className="lg:sticky lg:top-36 lg:self-start">
          <nav
            aria-label="On this page"
            className="rounded-3xl border border-gold/30 bg-sand p-5 shadow-[0_10px_30px_rgba(7,59,76,0.06)]"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-teal uppercase">
              Contents
            </p>
            <ol className="mt-4 space-y-3">
              {aboutContent.toc.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex gap-3 text-[0.98rem] font-semibold text-ink-soft hover:text-ocean"
                  >
                    <span className="font-display text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 space-y-20">
          <article id={aboutContent.whyILove.id} className="panel-isolate scroll-mt-36 p-6 sm:p-8">
            <SectionHeading heading={aboutContent.whyILove.heading} />
            <p className="mt-3 text-sm font-bold tracking-[0.14em] text-coral uppercase">
              {aboutContent.whyILove.byline}
            </p>
            {aboutContent.whyILove.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 40)}
                className={`source-highlight prose-measure mt-6 text-[1.125rem] leading-relaxed text-ink ${
                  index === 0 ? "drop-cap" : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
            <blockquote className="relative mt-10 max-w-xl rounded-[1.6rem] border border-gold/40 bg-ocean px-8 py-8 text-paper">
              <span
                className="absolute top-3 left-5 font-display text-6xl text-gold/50"
                aria-hidden="true"
              >
                “
              </span>
              <p className="relative font-display text-3xl leading-tight">
                {aboutContent.whyILove.pullQuote}
              </p>
            </blockquote>
            <figure className="image-frame mt-8 overflow-hidden rounded-[1.6rem]">
              <Image
                src={images.jeepney.src}
                alt={images.jeepney.alt}
                width={images.jeepney.width}
                height={images.jeepney.height}
                className="aspect-video w-full object-cover"
                sizes="(min-width: 1024px) 720px, 100vw"
              />
              <figcaption className="mt-2 text-sm text-ink-soft">
                A Manila jeepney — {images.jeepney.photographer}, {images.jeepney.platform}
              </figcaption>
            </figure>
          </article>

          <article id={aboutContent.tempestuous.id} className="panel-isolate scroll-mt-36 p-6 sm:p-8">
            <SectionHeading heading={aboutContent.tempestuous.heading} />
            {aboutContent.tempestuous.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="source-highlight prose-measure mt-6 text-[1.125rem] leading-relaxed text-ink"
              >
                {paragraph}
              </p>
            ))}
            <aside className="mt-8 max-w-xl rounded-[1.5rem] border border-gold/40 bg-sand p-6">
              <p className="flex items-center gap-2 font-display text-2xl text-ocean">
                <CloudRain className="size-6 text-teal" aria-hidden="true" />
                {aboutContent.tempestuous.advisory.title}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[1.05rem] text-ink-soft">
                {aboutContent.tempestuous.advisory.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </article>

          <article id={aboutContent.cultural.id} className="panel-isolate scroll-mt-36 p-6 sm:p-8">
            <SectionHeading heading={aboutContent.cultural.heading} />
            {aboutContent.cultural.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="source-highlight prose-measure mt-6 text-[1.125rem] leading-relaxed text-ink"
              >
                {paragraph}
              </p>
            ))}
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {aboutContent.cultural.features.map((feature) => (
                <li
                  key={feature.title}
                  className="rounded-[1.4rem] border border-ocean/10 border-t-4 border-t-gold bg-sand/70 p-5"
                >
                  <h3 className="font-display text-xl text-ocean">{feature.title}</h3>
                  <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-soft">
                    {feature.text}
                  </p>
                </li>
              ))}
            </ul>
            <figure className="image-frame mt-8 overflow-hidden rounded-[1.6rem]">
              <Image
                src={images.viganCrisologo.src}
                alt={images.viganCrisologo.alt}
                width={images.viganCrisologo.width}
                height={images.viganCrisologo.height}
                className="aspect-video w-full object-cover"
                sizes="(min-width: 1024px) 720px, 100vw"
              />
              <figcaption className="mt-2 text-sm text-ink-soft">
                Calle Crisologo, Vigan — {images.viganCrisologo.photographer}
              </figcaption>
            </figure>
          </article>

          <article id={aboutContent.outdoors.id} className="panel-isolate scroll-mt-36 p-6 sm:p-8">
            <SectionHeading heading={aboutContent.outdoors.heading} />
            {aboutContent.outdoors.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="source-highlight prose-measure mt-6 text-[1.125rem] leading-relaxed text-ink"
              >
                {paragraph}
              </p>
            ))}
            <ul className="mt-8 flex flex-wrap gap-2">
              {aboutContent.outdoors.activities.map((activity, index) => {
                const Icon = activityIcons[index] ?? CompassIcon;
                return (
                  <li
                    key={activity}
                    className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/10 px-3.5 py-2 text-sm font-bold text-teal"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {activity}
                  </li>
                );
              })}
            </ul>
            <figure className="image-frame mt-8 overflow-hidden rounded-[1.6rem]">
              <Image
                src={images.hinatuanRiver.src}
                alt={images.hinatuanRiver.alt}
                width={images.hinatuanRiver.width}
                height={images.hinatuanRiver.height}
                className="aspect-video w-full object-cover"
                sizes="(min-width: 1024px) 720px, 100vw"
              />
              <figcaption className="mt-2 text-sm text-ink-soft">
                Hinatuan Enchanted River — {images.hinatuanRiver.photographer}
              </figcaption>
            </figure>
          </article>

          <PageNav currentHref="/about-ph" />
        </div>
      </div>
    </main>
  );
}

function CompassIcon({ className }: { className?: string }) {
  return <Anchor className={className} aria-hidden="true" />;
}
