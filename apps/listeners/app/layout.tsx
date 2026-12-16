import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StructuredData } from "@unis/ui";

const DESCRIPTION =
  "Who's the best in Harlem? On Unis, the people who live here decide: local artists, voted on by their neighbors every day. Opening January 1 in Harlem.";
const SHORT = "Who's the best in Harlem? On Unis, the people who live here decide. Opening January 1.";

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
        <StructuredData site="listeners" />
      </head>
      <body>{children}</body>
    </html>
  );
}
