import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StructuredData } from "@unis/ui";

const DESCRIPTION =
  "Hear what your neighborhood is playing. Vote on who wins. Back the artist you believe in. Unis is a hyper-local music platform opening soon in Harlem.";
const SHORT = "Hear what your neighborhood is playing. Vote on who wins. Back the artist you believe in.";

export const metadata: Metadata = {
  title: "Unis — Where music lives. Where you live.",
  description: DESCRIPTION,
  metadataBase: new URL("https://listeners.unismusic.com"),
  openGraph: {
    title: "Unis — Where music lives. Where you live.",
    description: SHORT,
    type: "website",
    url: "https://listeners.unismusic.com",
    siteName: "Unis Music",
    images: [{ url: "/og-listeners.jpg", width: 1200, height: 630, alt: "Unis for Listeners" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unis — Where music lives. Where you live.",
    description: SHORT,
    images: ["/og-listeners.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0e1a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Start the fonts and the hero loop downloading before anything else */}
        {/* The font stylesheet is an ordinary request, so its connection is
            opened without crossOrigin; the font files themselves are fetched
            with CORS, so that connection keeps it. The stylesheet used to be
            an @import in globals.css, found only after that file arrived. */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap"
        />
        <link rel="preload" as="image" href="/hero-listener-poster.jpg" />
        {/* Site name, logo and social profiles for Google (marketing item 17) */}
        <StructuredData site="listeners" />
      </head>
      <body>{children}</body>
    </html>
  );
}
