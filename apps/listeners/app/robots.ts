import type { MetadataRoute } from "next";

// Every page on this site is public, so search engines may read all of it
// (marketing item 17). Built into /robots.txt at export.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://listeners.unismusic.com/sitemap.xml",
  };
}
