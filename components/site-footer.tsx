import { images, navItems, promo, site } from "@/data/site-content";
import Image from "next/image";
import Link from "next/link";

const footerPhotos = [
  images.elNidoLagoon,
  images.boracayPalms,
  images.banaueTerraces,
  images.chocolateHills,
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ocean text-paper">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {footerPhotos.map((photo) => (
          <div key={photo.id} className="group relative aspect-[5/2] md:aspect-[8/3]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="25vw"
              className="object-cover opacity-80 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 motion-safe:group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-ocean/25" />
          </div>
        ))}
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl text-gold">{site.name}</p>
          <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-lagoon uppercase">
            Island journal
          </p>
          <p className="prose-measure mt-4 text-[1.05rem] leading-relaxed text-sand">
            {promo.welcome}. {site.tagline}. A student-built guide to coasts,
            highlands, and cities across the Philippine archipelago.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-gold">Explore</h2>
          <ul className="mt-4 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className="text-sand hover:text-gold" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            {promo.groups.map((group) => (
              <li key={group.id}>
                <Link className="text-sand hover:text-gold" href={group.href}>
                  {group.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl text-gold">Source</h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-sand">
            Destination writing reproduced from{" "}
            <a
              className="font-semibold text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
              href={site.sourceUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Lonely Planet
            </a>{" "}
            for academic use.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <p className="text-sm text-sand/80">
            © {new Date().getFullYear()} Discover PH · Academic project · Not affiliated
            with Lonely Planet or the Department of Tourism
          </p>
          <p className="mt-2 text-xs font-semibold tracking-[0.14em] text-gold uppercase">
            {site.createdBy}
          </p>
        </div>
      </div>
    </footer>
  );
}
