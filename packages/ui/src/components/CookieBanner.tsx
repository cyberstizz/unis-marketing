"use client";

import { useEffect, useState } from "react";
import { gpcOn, readConsent, saveConsent } from "../consent";
import { startGoogleTag } from "../googleTag";
import { UNIS_LINKS } from "../links";

/**
 * Cookie banner for the listener site (Dec 2026).
 *
 * The YouTube ad sends people here, so visitors who allow advertising
 * cookies can join the Unis remarketing list. The banner asks once (a year),
 * saying no is as easy as yes, and Global Privacy Control keeps ads off with
 * no question asked. A link to #cookie-settings (in the footer) opens it
 * again. It also starts the Google tag, which waits for a yes.
 */

export const COOKIE_SETTINGS_HREF = "#cookie-settings";

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [gpc, setGpc] = useState(false);

  useEffect(() => startGoogleTag(), []);

  useEffect(() => {
    setGpc(gpcOn());
    if (!readConsent()) setOpen(true);
    const onHash = () => {
      if (window.location.hash === COOKIE_SETTINGS_HREF) setOpen(true);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const decide = (advertising: boolean) => {
    saveConsent({ advertising });
    if (window.location.hash === COOKIE_SETTINGS_HREF) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="uck" role="region" aria-label="Cookie choice">
      <p className="uck__title">
        A <span className="u-serif">quick</span> word on cookies
      </p>
      {gpc ? (
        <>
          <p className="uck__text">
            Your browser&rsquo;s privacy signal is on, so advertising cookies stay off.{" "}
            <a className="u-link" href={UNIS_LINKS.cookies}>Cookie Policy</a>
          </p>
          <div className="uck__row" style={{ gridTemplateColumns: "1fr" }}>
            <button type="button" className="u-btn" onClick={() => decide(false)}>Got it</button>
          </div>
        </>
      ) : (
        <>
          <p className="uck__text">
            With your OK, Google&rsquo;s advertising cookies let Unis show you its own ads on YouTube and other sites
            after you visit. Nothing runs unless you say yes.{" "}
            <a className="u-link" href={UNIS_LINKS.cookies}>Cookie Policy</a>
          </p>
          <div className="uck__row">
            <button type="button" className="u-ghost" onClick={() => decide(false)}>No thanks</button>
            <button type="button" className="u-btn" onClick={() => decide(true)}>Allow</button>
          </div>
        </>
      )}
    </div>
  );
}
