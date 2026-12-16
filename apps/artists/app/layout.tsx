import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StructuredData } from "@unis/ui";

const DESCRIPTION =
  "Get heard where you live. Win your neighborhood. Get paid every time your supporters listen. Unis is a hyper-local music platform opening January 1 in Harlem.";
const SHORT =
  "Get heard where you live. Win your neighborhood. Get paid every time your supporters listen.";

export const metadata: Metadata = {
  title: "Unis for Artists — Where music lives.",
  description: DESCRIPTION,
  metadataBase: new URL("https://artists.unismusic.com"),
  openGraph: {
    title: "Unis for Artists — Where music lives.",
    description: SHORT,
    type: "website",
    url: "https://artists.unismusic.com",
    siteName: "Unis for Artists",
    images: [{ url: "/og-artists.jpg", width: 1200, height: 630, alt: "Unis for Artists" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unis for Artists — Where music lives.",
    description: SHORT,
    images: ["/og-artists.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#07090f",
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
        {/* Inter and Instrument Serif, the app's two typefaces (Dec 2026). The
            stylesheet is an ordinary request; the font files are fetched with
            CORS, so that connection keeps crossOrigin. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap"
        />
        {/* Site name, logo and social profiles for Google (marketing item 17) */}
        <StructuredData site="artists" />
      </head>
      <body>{children}</body>
    </html>
  );
}
