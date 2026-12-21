/**
 * Single source of truth for the Listeners site's nav, footer and calls to action.
 */

import { helpLink, UNIS_LINKS, type Photo, type Shop } from "@unis/ui";

/**
 * Login is hidden before launch (unismusic.com shows the Coming soon page),
 * so the nav doesn't offer it. On launch day, set this to true and redeploy.
 */
const SHOW_LOGIN = false;

/**
 * Sign up (Dec 20 2026): every sign-up link goes straight to unismusic.com,
 * same as the artists site. The invite-code popup (CodeSheet) and its built-in
 * HARLEM code are no longer mounted here; anyone with a code enters it on
 * sign-up there.
 */

/**
 * Hero video (Dec 20 2026): the headphones clip from the first listener site,
 * cropped to remove the corner watermark and played forward then back so the
 * loop has no jump. Wide screens get a 16:9 cut, mirrored so she sits on the
 * right at full height with open sky behind the headline; phones get the
 * original square clip.
 */
export type HeroMedia = { video?: string; poster?: string; phoneVideo?: string; phonePoster?: string };

export const HERO_MEDIA: HeroMedia = {
  video: "/videos/hero-listeners.mp4",
  poster: "/videos/hero-listeners.jpg",
  phoneVideo: "/videos/hero-listeners-phone.mp4",
  phonePoster: "/videos/hero-listeners-phone.jpg",
};

/**
 * Harlem shops with a Unis poster. Add each one as it goes up, e.g.
 * { name: "Shop name", street: "Lenox Ave & 125th" }. Empty: the page names no shops.
 */
export const HARLEM_SHOPS: Shop[] = [];

/**
 * Your own Harlem photos for a photo band. Put the files in
 * apps/listeners/public/photos/ and list them here, e.g.
 * { src: "/photos/graham-court-night.jpg", alt: "Graham Court at night" }.
 * Empty: the band doesn't show. Never AI-made pictures.
 */
export const HARLEM_PHOTOS: Photo[] = [];

/**
 * Home-page sections are written "/#id" so they work from every page; on the
 * home page itself they still glide to the section.
 */
export const LISTENER_NAV_LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Back an artist", href: "/#back-an-artist" },
  { label: "Getting in", href: "/#getting-in" },
  { label: "Features", href: "/features" },
];

export const LISTENER_FOOTER_GROUPS = [
  {
    title: "Platform",
    links: [
      { label: "For listeners", href: "/" },
      { label: "Every feature", href: "/features" },
      { label: "For artists", href: UNIS_LINKS.artists },
      { label: "How Unis works", href: UNIS_LINKS.help },
      { label: "The math", href: `${UNIS_LINKS.artists}/math` },
    ],
  },
  {
    title: "On Unis",
    links: [
      { label: "Voting", href: helpLink("voting") },
      { label: "Jurisdictions", href: `${UNIS_LINKS.artists}/jurisdictions` },
      { label: "Supporting an artist", href: helpLink("supporter") },
      { label: "Referrals", href: helpLink("referrals") },
    ],
  },
  {
    title: "Get in",
    links: [
      { label: "Sign up", href: UNIS_LINKS.signup },
      { label: "Join the waitlist", href: UNIS_LINKS.waitlist },
      { label: "Sponsor Harlem", href: UNIS_LINKS.sponsor },
      { label: "Unis Plus", href: helpLink("plus-what") },
    ],
  },
];

export const LISTENER_SHELL = {
  site: "listeners" as const,
  navLinks: LISTENER_NAV_LINKS,
  footerGroups: LISTENER_FOOTER_GROUPS,
  primaryCta: { label: "Sign up", href: UNIS_LINKS.signup },
  secondaryCta: SHOW_LOGIN ? { label: "Log in", href: UNIS_LINKS.login } : undefined,
  crossLink: { label: "Unis for artists", href: UNIS_LINKS.artists },
  cookieBanner: true,
};
