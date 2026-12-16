"use client";

import { ReactNode, useEffect, useState } from "react";
import { launchLabel, launchTime } from "../launch";

/**
 * Launch-aware pieces (Dec 2026). The pages are built ahead of time, so the
 * first paint shows the pre-launch version; the visitor's own clock takes
 * over right after, and again every 30 seconds. On January 1 the countdown
 * disappears and the "after" pieces show, with no redeploy.
 */

type Left = { d: number; h: number; m: number };

function remaining(): Left | null {
  const ms = launchTime() - Date.now();
  if (ms <= 0) return null;
  return {
    d: Math.floor(ms / 86400000),
    h: Math.floor((ms % 86400000) / 3600000),
    m: Math.floor((ms % 3600000) / 60000),
  };
}

function useLaunch() {
  const [state, setState] = useState<{ ready: boolean; left: Left | null }>({ ready: false, left: null });
  useEffect(() => {
    const tick = () => setState({ ready: true, left: remaining() });
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);
  // Before the clock is read, behave as "not open yet" (how the page was built).
  return { opened: state.ready && state.left === null, left: state.left, ready: state.ready };
}

export function LaunchPill({ place = "Harlem" }: { place?: string }) {
  const { opened } = useLaunch();
  return (
    <p className="u-pill">
      <span className="u-dot" aria-hidden />
      {opened ? `Open now in ${place}` : `Launching ${launchLabel()} · ${place}`}
    </p>
  );
}

export function LaunchCountdown({ className }: { className?: string }) {
  const { opened, left, ready } = useLaunch();
  if (opened) return null;
  const boxes = [
    { n: ready && left ? left.d : "–", u: left && left.d === 1 ? "day" : "days" },
    { n: ready && left ? left.h : "–", u: "hrs" },
    { n: ready && left ? left.m : "–", u: "min" },
  ];
  const spoken = left ? `${left.d} days, ${left.h} hours and ${left.m} minutes` : "";
  return (
    <div className={["u-count", className ?? ""].join(" ").trim()} role="timer" aria-label={spoken ? `Doors open in ${spoken}` : "Doors open soon"}>
      <span className="u-count__label" aria-hidden>Doors open in</span>
      {boxes.map((b) => (
        <span className="u-count__box" key={b.u} aria-hidden>
          <span className="u-count__n">{b.n}</span>
          <span className="u-count__u">{b.u}</span>
        </span>
      ))}
    </div>
  );
}

/** Shows its children until launch. */
export function BeforeLaunch({ children }: { children: ReactNode }) {
  const { opened } = useLaunch();
  return opened ? null : <>{children}</>;
}

/** Shows its children from launch on. */
export function AfterLaunch({ children }: { children: ReactNode }) {
  const { opened } = useLaunch();
  return opened ? <>{children}</> : null;
}
