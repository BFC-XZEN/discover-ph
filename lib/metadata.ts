import type { Metadata } from "next";
import { images, site } from "@/data/site-content";

type PageSeo = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_PH",
      type: "website",
      images: [
        {
          url: images.elNidoBay.src,
          width: images.elNidoBay.width,
          height: images.elNidoBay.height,
          alt: images.elNidoBay.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [images.elNidoBay.src],
    },
  };
}
