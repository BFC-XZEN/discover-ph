import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { CreditedImage } from "@/components/credited-image";
import { PageNav } from "@/components/page-nav";
import { getImageCredits, images, pageMeta, site } from "@/data/site-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  ...pageMeta.credits,
  path: "/credits",
});

export default function CreditsPage() {
  const credits = getImageCredits();

  return (
    <main id="main-content" className="pb-16">
      <header className="relative isolate overflow-hidden bg-ocean text-paper">
        <CreditedImage
          image={images.chocolateHills}
          className="absolute inset-0 h-full min-h-[18rem] w-full"
          sizes="100vw"
          priority
          kenBurns
          objectPosition="center 40%"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ocean/85 via-ocean/50 to-ocean/30" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 hero-copy">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-ocean/40 px-3 py-1 text-xs font-bold tracking-[0.28em] text-gold uppercase backdrop-blur-sm">
            Attribution
          </p>
          <h1 className="display mt-5 max-w-3xl text-4xl font-semibold sm:text-6xl">
            Credits
          </h1>
          <p className="mt-5 max-w-2xl text-[1.15rem] leading-relaxed text-sand">
            Writing, photography, and the academic purpose of this website are
            recorded here so every source stays visible.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
        <section className="panel-isolate p-6 sm:p-8">
          <p className="eyebrow-pill">Source</p>
          <h2 className="display mt-3 text-3xl text-ocean">Writing source</h2>
          <span className="gold-rule mt-4 block" aria-hidden="true" />
          <p className="source-highlight prose-narrow mt-4 text-ink">
            Destination essays and place portraits on this site are reproduced
            from Lonely Planet for an academic assignment. They are not original
            writing by the student author of Discover PH.
          </p>
          <p className="mt-4">
            <a
              href={site.sourceUrl}
              className="inline-flex items-center gap-2 font-semibold text-teal underline decoration-gold/70 underline-offset-4"
              rel="noopener noreferrer"
              target="_blank"
            >
              Lonely Planet: Philippines
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </p>
          <p className="source-highlight prose-narrow mt-4 text-sm text-ink">
            {site.academicNotice}
          </p>
        </section>

        <section className="panel-isolate p-6 sm:p-8">
          <p className="eyebrow-pill">Gallery</p>
          <h2 className="display mt-3 text-3xl text-ocean">The photographs</h2>
          <span className="gold-rule mt-4 block" aria-hidden="true" />
          <p className="prose-narrow mt-3 text-ink-soft">
            A gallery of every photograph used on Discover PH, credited to the
            named photographers on Wikimedia Commons.
          </p>
          <ul className="stagger-cards mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {credits.map((image) => (
              <li key={image.id}>
                <a
                  href={image.sourcePage}
                  className="group block overflow-hidden rounded-[1.2rem] image-frame"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 50vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-ocean/80 via-transparent to-transparent" />
                    <p className="absolute inset-x-0 bottom-0 px-3 py-2 text-xs font-bold text-paper">
                      {image.photographer}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel-isolate p-6 sm:p-8">
          <p className="eyebrow-pill">Records</p>
          <h2 className="display mt-3 text-3xl text-ocean">Image credits</h2>
          <span className="gold-rule mt-4 block" aria-hidden="true" />
          <p className="prose-narrow mt-3 text-ink-soft">
            Photographs come from Wikimedia Commons under the licenses named
            below. Images may be resized by the site for responsive display.
            Photographer names are taken from each source page and are not
            invented. The Discover PH sun-and-island mark, woven background,
            banca icon, and contour ornaments are original graphics created for
            this academic project.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
              <caption className="sr-only">
                Photography credits including creator, platform, license, and
                source link
              </caption>
              <thead>
                <tr className="bg-sand text-ocean">
                  <th className="rounded-tl-2xl px-4 py-3 font-semibold">Image</th>
                  <th className="px-4 py-3 font-semibold">Creator</th>
                  <th className="px-4 py-3 font-semibold">Platform</th>
                  <th className="px-4 py-3 font-semibold">License</th>
                  <th className="rounded-tr-2xl px-4 py-3 font-semibold">Source</th>
                </tr>
              </thead>
              <tbody>
                {credits.map((image) => (
                  <tr key={image.id} className="border-b border-ocean/10 align-top">
                    <td className="px-4 py-4 text-ink">{image.alt}</td>
                    <td className="px-4 py-4">{image.photographer}</td>
                    <td className="px-4 py-4">{image.platform}</td>
                    <td className="px-4 py-4">
                      {image.licenseUrl ? (
                        <a
                          href={image.licenseUrl}
                          className="text-teal underline underline-offset-4"
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {image.license}
                        </a>
                      ) : (
                        image.license
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <a
                        href={image.sourcePage}
                        className="inline-flex items-center gap-1 font-semibold text-ocean underline underline-offset-4"
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        View file
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <PageNav currentHref="/credits" />
      </div>
    </main>
  );
}
