/**
 * Single source of truth for the Artists site's nav, footer and calls to action.
 * Imported by the home page and by every sub-page.
 */

import { GET_CODE_HREF, UNIS_LINKS } from "@unis/ui";

/**
 * Login is hidden before launch (unismusic.com shows the Coming soon page),
 * so the nav doesn't offer it. On launch day, set this to true and redeploy.
 */
const SHOW_LOGIN = false;

/**
 * The invite code "Get my code" offers (Dec 2026). Same code as the listener
 * site unless NEXT_PUBLIC_PAGE_CODE says otherwise; "none" turns it off.
 * Create it first in the app: Admin → Codes.
 */
const PAGE_CODE_RAW = String(process.env.NEXT_PUBLIC_PAGE_CODE ?? "HARLEM").trim();
export const PAGE_CODE = PAGE_CODE_RAW.toLowerCase() === "none" ? "" : PAGE_CODE_RAW.toUpperCase();

/**
 * The home hero's background (Dec 18 2026): a silent 14-second loop of four
 * studio and stage shots, behind the headline. Each size has its own cut and a
 * still that shows while it loads (and for anyone who asks for reduced motion).
 * The files live in apps/artists/public/videos/.
 *
 * The people are AI-made mood footage. Never caption them as real Unis artists
 * or give them quotes.
 *
 * Empty ({}): the hero goes back to the app screens beside the headline.
 */
export type HeroMedia = { video?: string; poster?: string; phoneVideo?: string; phonePoster?: string };

export const HERO_MEDIA: HeroMedia = {
  video: "/videos/hero-artists.mp4",
  poster: "/videos/hero-artists.jpg",
  phoneVideo: "/videos/hero-artists-phone.mp4",
  phonePoster: "/videos/hero-artists-phone.jpg",
};

export const ARTIST_NAV_LINKS = [
  { label: "Get heard", href: "/get-heard" },
  { label: "Jurisdictions", href: "/jurisdictions" },
  { label: "Know your fans", href: "/dashboard" },
  { label: "How you get paid", href: "/revenue" },
  { label: "Ownership", href: "/ownership" },
];

export const ARTIST_FOOTER_GROUPS = [
  {
    title: "Platform",
    links: [
      { label: "For artists", href: "/" },
      { label: "For listeners", href: UNIS_LINKS.listeners },
      { label: "Every feature", href: `${UNIS_LINKS.listeners}/features` },
      { label: "Get started", href: "/start" },
      { label: "How Unis works", href: UNIS_LINKS.help },
    ],
  },
  {
    title: "For artists",
    links: [
      { label: "Get heard", href: "/get-heard" },
      { label: "Know your fans", href: "/dashboard" },
      { label: "Fair play", href: "/fair-play" },
      { label: "Jurisdictions", href: "/jurisdictions" },
    ],
  },
  {
    title: "Money and rights",
    links: [
      { label: "How you get paid", href: "/revenue" },
      { label: "The math", href: "/math" },
      { label: "Ownership", href: "/ownership" },
      { label: "Sample agreement", href: "/sample-agreement.pdf" },
    ],
  },
  {
    title: "Get in",
    links: [
      { label: "Get my code", href: GET_CODE_HREF },
      { label: "Join the waitlist", href: UNIS_LINKS.waitlist },
      { label: "Sponsor Harlem", href: UNIS_LINKS.sponsor },
      { label: "Help center", href: UNIS_LINKS.help },
    ],
  },
];

export const ARTIST_CTAS = {
  primary: { label: "Sign up", href: GET_CODE_HREF },
  secondary: SHOW_LOGIN ? { label: "Log in", href: UNIS_LINKS.login } : undefined,
  crossLink: { label: "Unis for listeners", href: UNIS_LINKS.listeners },
};

/** Everything SubPageShell needs, so each page spreads one object. */
export const ARTIST_SHELL = {
  site: "artists" as const,
  navLinks: ARTIST_NAV_LINKS,
  footerGroups: ARTIST_FOOTER_GROUPS,
  primaryCta: ARTIST_CTAS.primary,
  secondaryCta: ARTIST_CTAS.secondary,
  crossLink: ARTIST_CTAS.crossLink,
  codeSheet: { pageCode: PAGE_CODE },
};
