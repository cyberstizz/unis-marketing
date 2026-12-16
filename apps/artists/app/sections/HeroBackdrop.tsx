"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed background for the artist home hero (Dec 2026): a real Harlem
 * performance clip, silent and looping, behind the headline.
 *
 * The still (poster) shows first, on phones, and for anyone who asks for
 * reduced motion. The clip only loads on screens 768px and wider. A pause
 * button lets anyone stop it (moving content that plays on its own for more
 * than five seconds needs one). Dark gradients keep the headline readable.
 */
export function HeroBackdrop({ video, poster }: { video?: string; poster?: string }) {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const showVideo = Boolean(video) && wide && !reduce;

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
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        {poster && <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />}
        {showVideo && (
          <video
            ref={ref}
            className="absolute inset-0 h-full w-full object-cover"
            src={video}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(7,9,15,0.9) 0%, rgba(7,9,15,0.6) 45%, rgba(7,9,15,0.15) 100%), linear-gradient(0deg, #07090f 0%, rgba(7,9,15,0) 40%)",
          }}
        />
      </div>
      {showVideo && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play background video" : "Pause background video"}
          className="absolute bottom-6 right-6 z-[2] flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur"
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
