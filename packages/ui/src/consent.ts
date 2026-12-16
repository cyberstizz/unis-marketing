/**
 * The visitor's cookie choice on the marketing sites (Dec 2026).
 *
 * Same rules and storage shape as the app (unis-sample src/utils/consent.js,
 * version 2), kept per site because each subdomain has its own storage:
 *   advertising  off until the visitor allows it; forced off while the
 *                browser sends Global Privacy Control (GPC)
 * Only the advertising choice is asked here: the marketing sites run no
 * analytics. The choice is kept for a year.
 */

const KEY = "unis-consent";
export const CONSENT_VERSION = 2;
const KEEP_MS = 365 * 24 * 60 * 60 * 1000;
const CHANGE = "unis:consent-change";

export type ConsentChoice = { v: number; analytics: boolean; advertising: boolean; decidedAt: string };

let memoryRaw: string | null = null;

export function gpcOn(): boolean {
  try {
    return typeof navigator !== "undefined" && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  } catch {
    return false;
  }
}

function readRaw(): string | null {
  try {
    return localStorage.getItem(KEY) ?? memoryRaw;
  } catch {
    return memoryRaw;
  }
}

export function parseConsent(raw: string | null): ConsentChoice | null {
  if (!raw) return null;
  try {
    const c = JSON.parse(raw);
    if (!c || c.v !== CONSENT_VERSION) return null;
    const at = Date.parse(c.decidedAt);
    if (Number.isNaN(at) || Date.now() - at > KEEP_MS) return null;
    return { v: c.v, analytics: c.analytics === true, advertising: c.advertising === true && !gpcOn(), decidedAt: c.decidedAt };
  } catch {
    return null;
  }
}

export function readConsent(): ConsentChoice | null {
  return parseConsent(readRaw());
}

export function hasConsent(category: "advertising" | "analytics"): boolean {
  const c = readConsent();
  return Boolean(c && c[category]);
}

export function saveConsent({ advertising = false }: { advertising?: boolean }): ConsentChoice {
  const choice: ConsentChoice = {
    v: CONSENT_VERSION,
    analytics: false,
    advertising: Boolean(advertising) && !gpcOn(),
    decidedAt: new Date().toISOString(),
  };
  memoryRaw = JSON.stringify(choice);
  try {
    localStorage.setItem(KEY, memoryRaw);
  } catch {
    /* storage blocked: the choice still holds for this visit */
  }
  try {
    window.dispatchEvent(new CustomEvent(CHANGE, { detail: choice }));
  } catch {
    /* no window */
  }
  return choice;
}

export function onConsentChange(cb: (choice: ConsentChoice | null) => void): () => void {
  const onLocal = () => cb(readConsent());
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) cb(readConsent());
  };
  window.addEventListener(CHANGE, onLocal);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE, onLocal);
    window.removeEventListener("storage", onStorage);
  };
}
