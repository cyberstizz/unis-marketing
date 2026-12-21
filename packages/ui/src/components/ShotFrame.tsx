"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";

/**
 * Phone frame for real app screenshots and screen recordings (Dec 21 2026).
 * Same look as PhoneFrame (the .u-phone classes), but the screen takes the
 * picture's own height, so nothing is squeezed or cut off the sides.
 *
 * The files live in each site's public/screens/ folder (both sites carry the
 * same copies). APP_SHOTS lists them with their pixel sizes; use a name:
 *   <ShotFrame shot="vote" width={270} glow />
 *
 * A recording plays only while it's on screen, muted and looping, and shows
 * its first frame instead for people who've asked for reduced motion.
 */

export type ShotName = "vote" | "voteTap" | "charts" | "artist" | "dashboard" | "feed";

type Shot = { src: string; w: number; h: number; alt: string; video?: string };

export const APP_SHOTS: Record<ShotName, Shot> = {
  vote: {
    src: "/screens/screen-vote.jpg",
    w: 720,
    h: 1332,
    alt: "The Unis Vote tab: Pop Artist of the Day, with the leader's photo card and a Vote button",
  },
  voteTap: {
    src: "/screens/screen-vote-tap.jpg",
    video: "/screens/screen-vote-tap.mp4",
    w: 576,
    h: 1224,
    alt: "A screen recording of voting on Unis: picking Song of the Day and seeing your vote counted",
  },
  charts: {
    src: "/screens/screen-charts.jpg",
    w: 720,
    h: 1532,
    alt: "Unis charts: this week's #1 song with its points, and the songs behind it",
  },
  artist: {
    src: "/screens/screen-artist.jpg",
    w: 720,
    h: 1532,
    alt: "An artist's page on Unis, with a Vote button, their featured song and discography",
  },
  dashboard: {
    src: "/screens/screen-dashboard.jpg",
    w: 720,
    h: 1332,
    alt: "Song Studio on Unis: plays, listeners, plays per listener and how many people play to the end",
  },
  feed: {
    src: "/screens/screen-feed.jpg",
    w: 720,
    h: 1332,
    alt: "The Unis feed for Uptown Harlem: yesterday's #1 song and the songs behind it",
  },
};

type ShotFrameProps = {
  shot: ShotName;
  /** Screen width in px (the frame adds 6px on each side). */
  width?: number;
  glow?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function ShotFrame({ shot, width = 300, glow = false, className, style }: ShotFrameProps) {
  const s = APP_SHOTS[shot];
  const height = Math.round((width * s.h) / s.w);
  const video = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div
      role="img"
      aria-label={s.alt}
      className={["u-phone", glow ? "u-phone--glow" : "", className ?? ""].join(" ").trim()}
      style={{ ["--s" as string]: String(width / 300), ...style }}
    >
      <div className="u-phone__clip" style={{ width, height, background: "#0d0e15" }}>
        {s.video && !still ? (
          <video
            ref={video}
            className="block h-full w-full object-cover"
            src={s.video}
            poster={s.src}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
        ) : (
          <img
            className="block h-full w-full object-cover"
            src={s.src}
            width={s.w}
            height={s.h}
            alt=""
            loading="lazy"
            decoding="async"
            aria-hidden
          />
        )}
      </div>
    </div>
  );
}

/** Two real screens, one tucked behind the other (the "real app" spot). */
export function ShotPhones({ front, back }: { front: ShotName; back: ShotName }) {
  return (
    <div className="relative mx-auto w-full max-w-[470px] sm:h-[660px]">
      <ShotFrame shot={back} width={250} className="absolute left-0 top-[70px] hidden opacity-85 sm:block" />
      <ShotFrame shot={front} width={290} glow className="absolute right-0 top-0 hidden sm:block" />
      <div className="flex justify-center sm:hidden">
        <ShotFrame shot={front} width={234} glow />
      </div>
    </div>
  );
}
