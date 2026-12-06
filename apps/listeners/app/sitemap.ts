import type { MetadataRoute } from "next";

// listeners.unismusic.com pages for Google (marketing item 17). Built into
// /sitemap.xml at export. Add a line here when a page is added.
export const dynamic = "force-static";

const BASE = "https://listeners.unismusic.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}` },
    { url: `${BASE}/features` },
  ];
}
