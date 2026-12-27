import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import PlausibleProvider from "next-plausible";
import type { ScriptHTMLAttributes } from "react";
import type { MobileApplication, WithContext } from "schema-dts";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Pixelix for Pixelfed and Vernissage",
  description:
    "An open source client for the Fediverse services Pixelfed and Vernissage",
  alternates: {
    canonical: "https://app.pixelix.social",
  },
  icons: [
    { rel: "icon", url: "/favicon.ico" },
    { rel: "icon", type: "image/svg+xml", url: "/favicon.svg" },
  ],
};

const jsonLd: WithContext<MobileApplication> = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Pixelix",
  offers: {
    "@type": "Offer",
    price: 0,
  },
  image: [
    "https://raw.githubusercontent.com/ghostbyte-dev/pixelix/5687e50de0f986d5d043d58d2518740c3ef0e0c6/assets/pixelix_screenshots.png",
  ],
  applicationCategory: ["SocialNetworkingApplication"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingCount: 70,
    ratingValue: 4.5,
    bestRating: 5,
    itemReviewed: "Pixelix",
  },
  operatingSystem: ["Android", "iOS"],
  installUrl: [
    "https://play.google.com/store/apps/details?id=com.daniebeler.pfpixelix",
    "https://apps.apple.com/us/app/id6743839819",
    "https://f-droid.org/packages/com.daniebeler.pfpixelix/",
    "https://apt.izzysoft.de/fdroid/index/apk/com.daniebeler.pfpixelix",
    "https://github.com/ghostbyte-dev/pixelix/releases",
  ],
  url: "https://app.pixelix.social",
  publisher: {
    "@type": "Organization",
    name: "Ghostbyte",
    url: "https://ghostbyte.dev",
  },
  author: [
    {
      "@type": "Person",
      name: "Daniel Hiebeler",
    },
    {
      "@type": "Person",
      name: "Emanuel Hiebeler",
    },
  ],
  sameAs: [
    "https://github.com/ghostbyte-dev/pixelix",
    "https://ghostbyte.dev/work/pixelix",
    "https://mastodon.social/@Pixelix",
    "https://pixelfed.social/pixelix",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth selection:bg-black selection:text-primary"
    >
      <head>
        <link rel="me" href="https://mastodon.social/@Pixelix" />
      </head>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: <>
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <PlausibleProvider
          init={{
            hashBasedRouting: true,
          }}
          // The self-hosted script reads the site from data-domain, not init()
          scriptProps={
            {
              "data-domain": "app.pixelix.social",
            } as ScriptHTMLAttributes<HTMLScriptElement>
          }
        >
          <Header />

          {children}

          <Footer />
        </PlausibleProvider>
      </body>
    </html>
  );
}
