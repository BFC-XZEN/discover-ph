import { CreditedImage } from "@/components/credited-image";
import { images, promo } from "@/data/site-content";

export function PhotoMosaic() {
  return (
    <section className="bg-ocean py-16 text-paper sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="eyebrow-pill bg-gold/20 text-gold">
          A first glance
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl sm:text-5xl">
          Coast, terrace, city, and lagoon — the country in five frames.
        </h2>
        <span className="gold-rule mt-4 block" aria-hidden="true" />
        <div className="stagger-cards mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
          {promo.mosaic.map((item, index) => {
            const image = images[item.imageKey];
            const featured = index === 0;
            return (
              <figure
                key={item.label}
                className={`group relative overflow-hidden rounded-[1.3rem] ${
                  featured
                    ? "col-span-2 aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[28rem]"
                    : "aspect-[4/3] md:col-span-1"
                }`}
              >
                <CreditedImage
                  image={image}
                  className="absolute inset-0 h-full w-full"
                  sizes={featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ocean/90 to-transparent px-4 py-3 text-sm font-bold tracking-[0.14em] text-sand uppercase">
                  {item.label}
                </figcaption>
              </figure>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-sand/80">
          Photographs from Wikimedia Commons. Full credits on the Credits page.
        </p>
      </div>
    </section>
  );
}
