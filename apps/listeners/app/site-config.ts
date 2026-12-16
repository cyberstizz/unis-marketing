/**
 * Single source of truth for the Listeners site's nav, footer and calls to action.
 */

import { GET_CODE_HREF, helpLink, UNIS_LINKS, type Photo, type Shop } from "@unis/ui";

/**
 * Login is hidden before launch (unismusic.com shows the Coming soon page),
 * so the nav doesn't offer it. On launch day, set this to true and redeploy.
 */
const SHOW_LOGIN = false;

/**
 * This site's own invite code (Dec 2026). The YouTube ad sends Harlem here,
 * and "Get my code" offers this code so a visitor can sign up on the spot.
 * Create it first in the app: Admin → Codes. Set NEXT_PUBLIC_PAGE_CODE in
 * Netlify to change it; set it to "none" to turn it off, and the sheet sends
 * people to a neighbor or a Harlem shop instead.
 */
const PAGE_CODE_RAW = String(process.env.NEXT_PUBLIC_PAGE_CODE ?? "HARLEM").trim();
export const PAGE_CODE = PAGE_CODE_RAW.toLowerCase() === "none" ? "" : PAGE_CODE_RAW.toUpperCase();

/**
 * Harlem shops with a Unis poster. Add each one as it goes up, e.g.
 * { name: "Shop name", street: "Lenox Ave & 125th" }. Empty: the page names no shops.
 */
export const HARLEM_SHOPS: Shop[] = [];

/**
 * Your own Harlem photos for the band under the hero. Put the files in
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
      { label: "Get my code", href: GET_CODE_HREF },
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
  primaryCta: { label: "Sign up", href: GET_CODE_HREF },
  secondaryCta: SHOW_LOGIN ? { label: "Log in", href: UNIS_LINKS.login } : undefined,
  crossLink: { label: "Unis for artists", href: UNIS_LINKS.artists },
  codeSheet: { pageCode: PAGE_CODE, shops: HARLEM_SHOPS },
  cookieBanner: true,
};
