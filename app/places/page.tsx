import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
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
      <PageHero
        image={images.sipalayBeach}
        eyebrow="Mabuhay · Atlas"
        heading="Places in the Philippines"
        objectPosition="center 45%"
      >
        <p className="mt-5 max-w-2xl rounded-2xl border border-gold/30 bg-ocean/40 p-4 text-[1.15rem] leading-relaxed text-sand backdrop-blur-md">
          Fifteen destination portraits across Luzon, the Visayas, and
          Mindanao. Filter by island group without leaving the page. Palawan
          and Mindoro sit with Luzon, the official island grouping that also
          includes MIMAROPA.
        </p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <PlacesExplorer destinations={destinations} />
        <PageNav currentHref="/places" />
      </div>
    </main>
  );
}
