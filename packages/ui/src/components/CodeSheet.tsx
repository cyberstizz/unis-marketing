"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { UNIS_LINKS } from "../links";

/**
 * The invite-code sheet (Dec 2026, signed-off canvas "Unis marketing sites
 * redesign").
 *
 * Unis sign-up needs an invite code, so no visitor is sent to the sign-up
 * form empty-handed. Any link to #get-code or #have-code, on any page of the
 * site, opens this sheet:
 *   #get-code   this page's own code (pageCode, e.g. HARLEM), or, with no
 *               page code, how to get one from a neighbor or a Harlem shop
 *   #have-code  type a code you already have
 * Both end at unismusic.com/join/CODE, which opens sign-up with the code
 * filled in. That page checks the code; the API only answers requests from
 * unismusic.com, so this sheet checks the format only.
 *
 * Bottom sheet on phones, centered card from 720px up. Escape or the X closes.
 */

export const GET_CODE_HREF = "#get-code";
export const HAVE_CODE_HREF = "#have-code";

export type Shop = { name: string; street?: string };

type Mode = "get" | "have" | null;

const CODE_FORMAT = /^[A-Z0-9-]{3,20}$/;

function joinLink(code: string) {
  return `${UNIS_LINKS.app}/join/${encodeURIComponent(code)}`;
}

function modeFromHash(): Mode {
  if (typeof window === "undefined") return null;
  if (window.location.hash === GET_CODE_HREF) return "get";
  if (window.location.hash === HAVE_CODE_HREF) return "have";
  return null;
}

export function CodeSheet({ pageCode = "", shops = [] }: { pageCode?: string; shops?: Shop[] }) {
  const [mode, setMode] = useState<Mode>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);
  const page = pageCode.trim().toUpperCase();

  useEffect(() => {
    const sync = () => setMode(modeFromHash());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const go = useCallback((next: Mode) => {
    setError("");
    const url = window.location.pathname + window.location.search + (next ? (next === "get" ? GET_CODE_HREF : HAVE_CODE_HREF) : "");
    window.history.replaceState(null, "", url);
    setMode(next);
  }, []);

  useEffect(() => {
    if (!mode) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") go(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, go]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const clean = code.replace(/\s+/g, "").toUpperCase();
    if (!CODE_FORMAT.test(clean)) {
      setError("Codes are letters and numbers, like KAYB24. Check what you typed.");
      return;
    }
    window.location.href = joinLink(clean);
  };

  if (!mode) return null;

  return (
    <>
      <div className="ucs-scrim" onClick={() => go(null)} aria-hidden />
      <div className="ucs" role="dialog" aria-modal="true" aria-labelledby="ucs-title">
        <div className="ucs__grab" aria-hidden />
        <div className="ucs__top">
          <p className="ucs__kicker">Your invite code</p>
          <button ref={closeRef} type="button" className="ucs__close" aria-label="Close" onClick={() => go(null)}>
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden>
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {mode === "get" && page && (
          <>
            <h2 id="ucs-title" className="ucs__title">Sign up with this page&rsquo;s code</h2>
            <div className="ucs__codebox">
              <p className="ucs__code">{page}</p>
              <p className="ucs__text" style={{ fontSize: 13 }}>For people who live in Harlem. Voting opens January 1.</p>
            </div>
            <a className="u-btn u-btn--block" href={joinLink(page)}>
              Sign up with {page}
            </a>
            <button type="button" className="ucs__textbtn" onClick={() => go("have")}>
              I have a different code
            </button>
          </>
        )}

        {mode === "get" && !page && (
          <>
            <h2 id="ucs-title" className="ucs__title">Ask a neighbor, or stop by a Harlem shop.</h2>
            {shops.length > 0 ? (
              <>
                <p className="ucs__text">Unis posters with a code are up at:</p>
                <ul className="ucs__shops">
                  {shops.map((s) => (
                    <li key={s.name}>
                      {s.name}
                      {s.street ? ` · ${s.street}` : ""}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="ucs__text">Anyone on Unis has a code to share, and Harlem shops with a Unis poster have one too.</p>
            )}
            <button type="button" className="u-ghost u-ghost--block" onClick={() => go("have")}>
              I have a code
            </button>
          </>
        )}

        {mode === "have" && (
          <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h2 id="ucs-title" className="ucs__title">Enter your code</h2>
            <label className="ucs__label">
              Invite code
              <input
                className="ucs__input"
                type="text"
                inputMode="text"
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                placeholder="e.g. KAYB24"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError("");
                }}
                aria-invalid={error ? "true" : undefined}
                aria-describedby={error ? "ucs-error" : undefined}
              />
            </label>
            {error && (
              <p id="ucs-error" className="ucs__error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="u-btn u-btn--block">
              Continue to sign up
            </button>
            <button type="button" className="ucs__textbtn" onClick={() => go("get")}>
              No code? Get one
            </button>
          </form>
        )}
      </div>
    </>
  );
}
