import { UNIS_SOCIAL } from "../links";

type StructuredDataProps = {
  site: "artists" | "listeners";
};

const ORG_ID = "https://unismusic.com/#organization";

const SITES = {
  listeners: {
    url: "https://listeners.unismusic.com/",
    name: "Unis Music",
    alternateName: ["Unis"],
  },
  artists: {
    url: "https://artists.unismusic.com/",
    name: "Unis for Artists",
    alternateName: ["Unis Music for Artists"],
  },
} as const;

/**
 * The data Google reads to name the site in search results and tie it to
 * Unis (marketing item 17): a WebSite with the site's name, and the Unis
 * Organization with its logo and social profiles. Rendered once, in each
 * site's root layout. The Organization matches the one in the app's
 * index.html (same @id), so Google treats them as one company.
 */
export function StructuredData({ site }: StructuredDataProps) {
  const s = SITES[site];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${s.url}#website`,
        name: s.name,
        alternateName: s.alternateName,
        url: s.url,
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Unis Music",
        legalName: "Unis Music Corporation",
        url: "https://unismusic.com/",
        logo: "https://unismusic.com/brand/unis-logo-512.png",
        sameAs: [
          ...UNIS_SOCIAL.map((link) => link.href),
          "https://listeners.unismusic.com",
          "https://artists.unismusic.com",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify can't produce "</script>", but "<" is escaped anyway.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
