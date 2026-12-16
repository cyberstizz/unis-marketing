/**
 * The Google Ads tag on the marketing sites, for remarketing (Dec 2026).
 *
 * Same behavior as the app's src/utils/googleTag.js: loads gtag.js only after
 * the visitor allows advertising cookies (never under Global Privacy
 * Control), tells Google to stop using ad cookies if they change their mind,
 * sends the page address without its query string or #hash, and does nothing
 * until NEXT_PUBLIC_GOOGLE_ADS_ID (AW-…) is set in Netlify.
 * Visitors who allow it join the same "Unis site visitors" list as the app's.
 */

import { hasConsent, onConsentChange } from "./consent";

const ENV_ID = String(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "").trim();
const ID_PATTERN = /^AW-\d+$/;
const SCRIPT_ID = "unis-google-tag";

type Gtag = (...args: unknown[]) => void;
type TagWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag };

let loadedId: string | null = null;
let adsOn = false;

export function cleanAddress(href: string): string {
  if (!href) return "";
  try {
    const u = new URL(href);
    return `${u.origin}${u.pathname}`;
  } catch {
    return "";
  }
}

function signals(allowAds: boolean) {
  const ads = allowAds ? "granted" : "denied";
  return { ad_storage: ads, ad_user_data: ads, ad_personalization: ads, analytics_storage: "denied" };
}

function load(id: string) {
  const w = window as TagWindow;
  loadedId = id;
  adsOn = true;
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== "function") {
    // gtag.js reads the arguments object, so this stays a plain function.
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  }
  w.gtag("consent", "default", signals(true));
  w.gtag("js", new Date());
  const page: Record<string, string> = { page_location: cleanAddress(window.location.href) };
  const from = cleanAddress(document.referrer);
  if (from) page.page_referrer = from;
  w.gtag("config", id, page);

  const s = document.createElement("script");
  s.id = SCRIPT_ID;
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

function apply(id: string, allowAds: boolean) {
  const w = window as TagWindow;
  if (allowAds) {
    if (!loadedId) load(id);
    else if (!adsOn) {
      adsOn = true;
      w.gtag?.("consent", "update", signals(true));
    }
  } else if (loadedId && adsOn) {
    adsOn = false;
    w.gtag?.("consent", "update", signals(false));
  }
}

/** Starts the tag for this visit; returns a stop function for effect cleanup. */
export function startGoogleTag(id: string = ENV_ID): () => void {
  const noop = () => {};
  if (typeof window === "undefined") return noop;
  const tagId = String(id || "").trim();
  if (!tagId || !ID_PATTERN.test(tagId)) return noop;
  apply(tagId, hasConsent("advertising"));
  return onConsentChange((choice) => apply(tagId, Boolean(choice && choice.advertising)));
}
