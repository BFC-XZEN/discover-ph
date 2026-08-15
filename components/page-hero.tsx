import type { ReactNode } from "react";
import type { ImageAsset } from "@/data/site-content";
import { CreditedImage } from "@/components/credited-image";

type PageHeroProps = {
  image: ImageAsset;
  eyebrow: string;
  heading: string;
  children: ReactNode;
  objectPosition?: string;
};

export function PageHero({
  image,
  eyebrow,
  heading,
  children,
  objectPosition = "center 40%",
}: PageHeroProps) {
  return (
    <header className="relative isolate min-h-[70vh] overflow-hidden bg-ocean text-paper">
      <CreditedImage
        image={image}
        fillParent
        sizes="100vw"
        priority
        kenBurns
        quality={90}
        objectPosition={objectPosition}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-linear-to-r from-ocean/70 via-ocean/28 to-ocean/5"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-linear-to-t from-ocean/60 via-transparent to-ocean/10"
        aria-hidden="true"
      />
      <div className="hero-copy relative z-10 mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-end px-4 py-16 sm:px-6 sm:py-20">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/45 bg-ocean/35 px-3 py-1 text-xs font-bold tracking-[0.28em] text-gold uppercase backdrop-blur-sm">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold sm:text-6xl">
          {heading}
        </h1>
        {children}
        <p className="mt-8 text-xs font-semibold tracking-[0.12em] text-sand/80 uppercase">
          Photo {image.photographer} · {image.license}
        </p>
      </div>
    </header>
  );
}
