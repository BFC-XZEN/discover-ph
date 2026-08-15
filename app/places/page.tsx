import type { Metadata } from "next";
import { CreditedImage } from "@/components/credited-image";
import { PageNav } from "@/components/page-nav";
import { PlacesExplorer } from "@/components/places-explorer";
import { destinations, images, pageMeta } from "@/data/site-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  ...pageMeta.places,
  path: "/places",
});

export default function PlacesPage() {
  return (
    <main id="main-content" className="pb-16">
      <header className="relative isolate overflow-hidden bg-ocean text-paper">
        <CreditedImage
          image={images.boracayPalms}
          className="absolute inset-0 h-full min-h-[22rem] w-full"
          sizes="100vw"
          priority
          kenBurns
          objectPosition="center 45%"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ocean/85 via-ocean/48 to-ocean/20" />
        <div className="absolute inset-0 bg-linear-to-t from-ocean/70 via-transparent to-ocean/20" />
        <div className="island-contour pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 hero-copy">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-ocean/40 px-3 py-1 text-xs font-bold tracking-[0.28em] text-gold uppercase backdrop-blur-sm">
            Mabuhay · Atlas
          </p>
          <h1 className="display mt-5 max-w-3xl text-4xl font-semibold sm:text-6xl">
            Places in the Philippines
          </h1>
          <p className="mt-5 max-w-2xl rounded-2xl border border-gold/30 bg-ocean/45 p-4 text-[1.15rem] leading-relaxed text-sand backdrop-blur-md">
            Fifteen destination portraits across Luzon, the Visayas, and
            Mindanao. Filter by island group without leaving the page. Palawan
            and Mindoro sit with Luzon, the official island grouping that also
            includes MIMAROPA.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <PlacesExplorer destinations={destinations} />
        <PageNav currentHref="/places" />
      </div>
    </main>
  );
}
