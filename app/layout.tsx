import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { BackToTop } from "@/components/back-to-top";
import { ReadingProgress } from "@/components/reading-progress";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { site } from "@/data/site-content";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: site.name,
    template: `%s`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "BENJAMEN FORD M. CEPE" }],
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSans.variable} h-full scroll-pt-32 antialiased`}
    >
      <body className="weave-bg flex min-h-full flex-col font-sans text-ink">
        <SkipLink />
        <ReadingProgress />
        <SiteHeader />
        <PageTransition>{children}</PageTransition>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
