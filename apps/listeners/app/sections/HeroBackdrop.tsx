"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { HeroMedia } from "../site-config";

/**
 * Full-bleed video loop behind the listeners home headline (copied from the artists site, Dec 20 2026).
 *
 * Phones get their own upright cut, wider screens the wide one; only the one
 * that fits is downloaded. The still shows first, and stays for anyone who asks
 * for reduced motion or has data saver on. A pause button lets anyone stop it
 * (moving content that plays on its own for more than five seconds needs one).
 * The shade sits under the words only: from the left on wide screens, from the
 * bottom on phones, so the people stay bright.
 */
export function HeroBackdrop({ video, poster, phoneVideo, phonePoster }: HeroMedia) {
  const reduce = useReducedMotion();
  const [src, setSrc] = useState<string | undefined>(undefined);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saver) {
      setSrc(undefined);
      return undefined;
    }
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      setSrc(mq.matches ? video : phoneVideo ?? video);
      setPaused(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [reduce, video, phoneVideo]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <>
      <div className="absolute inset-x-0 top-0 h-[62svh] overflow-hidden md:h-full" aria-hidden>
        {poster && (
          <picture>
            {phonePoster && <source media="(max-width: 767px)" srcSet={phonePoster} />}
            <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
        )}
        {src && (
          <video
            key={src}
            ref={ref}
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(7,9,15,0.86) 0%, rgba(7,9,15,0.5) 42%, rgba(7,9,15,0) 72%), linear-gradient(0deg, #07090f 0%, rgba(7,9,15,0) 30%)",
          }}
        />
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(0deg, #07090f 0%, rgba(7,9,15,0.75) 16%, rgba(7,9,15,0) 42%), linear-gradient(180deg, rgba(7,9,15,0.6) 0%, rgba(7,9,15,0) 22%)",
          }}
        />
      </div>
      {src && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play background video" : "Pause background video"}
          className="absolute right-4 top-[calc(var(--nav-h)+12px)] z-[2] md:bottom-6 md:right-6 md:top-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur"
        >
          {paused ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
            </svg>
          )}
        </button>
      )}
    </>
  );
}
