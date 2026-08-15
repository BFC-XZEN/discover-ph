import { images, pageMeta } from "@/data/site-content";
import { createPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = createPageMetadata({
  ...pageMeta.notFound,
  path: "/",
});

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative isolate flex w-full flex-1 flex-col justify-center overflow-hidden bg-ocean px-4 py-24 text-center text-paper sm:px-6"
    >
      <Image
        src={images.elNidoBay.src}
        alt=""
        fill
        className="object-cover opacity-35"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-ocean/70" />
      <div className="relative mx-auto max-w-3xl">
        <p className="text-sm font-bold tracking-[0.22em] text-gold uppercase">
          Off the chart
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl">
          This page drifted out to sea
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[1.125rem] leading-relaxed text-sand">
          The route you asked for is not part of Discover PH. Head home, or jump to the
          places map and pick an island group.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="btn-primary inline-flex items-center justify-center rounded-full px-6 py-3 font-bold"
          >
            Return home
          </Link>
          <Link
            href="/places"
            className="btn-secondary inline-flex items-center justify-center rounded-full px-6 py-3 font-bold"
          >
            Explore Places
          </Link>
        </div>
      </div>
    </main>
  );
}
