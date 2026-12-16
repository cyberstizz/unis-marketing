/**
 * Launch date for both marketing sites (Dec 2026).
 *
 * Midnight in New York on January 1, 2027, the same moment as the app's
 * VITE_LAUNCH_AT. To move it, set NEXT_PUBLIC_LAUNCH_AT in Netlify (an ISO
 * time, e.g. 2027-01-01T05:00:00Z) and redeploy both sites.
 */

const FALLBACK = "2027-01-01T05:00:00Z";

export function launchTime(): number {
  const raw = String(process.env.NEXT_PUBLIC_LAUNCH_AT ?? "").trim();
  const parsed = Date.parse(raw || FALLBACK);
  return Number.isFinite(parsed) ? parsed : Date.parse(FALLBACK);
}

/** "January 1", in New York time. */
export function launchLabel(): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    timeZone: "America/New_York",
  }).format(new Date(launchTime()));
}
