import type { MetadataRoute } from "next";

// artists.unismusic.com pages for Google (marketing item 17). Built into
// /sitemap.xml at export. Add a line here when a page is added.
export const dynamic = "force-static";

const BASE = "https://artists.unismusic.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}` },
    { url: `${BASE}/start` },
    { url: `${BASE}/get-heard` },
    { url: `${BASE}/dashboard` },
    { url: `${BASE}/revenue` },
    { url: `${BASE}/math` },
    { url: `${BASE}/fair-play` },
    { url: `${BASE}/jurisdictions` },
    { url: `${BASE}/ownership` },
  ];
}
