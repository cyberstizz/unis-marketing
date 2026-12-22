"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ReactNode, useRef } from "react";

/**
 * A lit place behind a section (Dec 21 2026). The home pages opened on a
 * cinematic video and then dropped to flat black; Scene carries the hero's
 * light down the page. Each one is a real Harlem photo already graded to
 * night (public/scenes/), so the browser does no filtering, only a slow drift
 * against the scroll (transform only). It fades into the page at the top and
 * bottom, and a shade sits under the words.
 *
 *   <Scene src="/scenes/viaduct.webp" words="left" glow="#1d3aa8"> … </Scene>
 *
 * Without a src it's light only: a quiet section between two pictures.
 * Reduced motion: the picture stays still.
 */

export type SceneProps = {
  children: ReactNode;
  src?: string;
  /** Which part of the photo to hold on to, e.g. "50% 70%". */
  focus?: string;
  /** Side the words sit on; that side is shaded. */
  words?: "left" | "right" | "center";
  /** Colour of the light in the section. */
  glow?: string;
  /** Photo strength, 0 to 1. */
  strength?: number;
  className?: string;
};

const SHADE = {
  left: "linear-gradient(90deg, rgba(7,9,15,0.9) 0%, rgba(7,9,15,0.62) 40%, rgba(7,9,15,0.05) 78%)",
  right: "linear-gradient(270deg, rgba(7,9,15,0.9) 0%, rgba(7,9,15,0.62) 40%, rgba(7,9,15,0.05) 78%)",
  center: "radial-gradient(70% 60% at 50% 50%, rgba(7,9,15,0.72) 0%, rgba(7,9,15,0.3) 100%)",
};

export function Scene({ children, src, focus = "50% 50%", words = "left", glow = "#1d3aa8", strength = 0.8, className }: SceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.16, 1.24]);

  return (
    <div ref={ref} className={`u-scene ${className ?? ""}`}>
      <div className="u-scene__stage" aria-hidden>
        {src && (
          <motion.img
            className="u-scene__photo"
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ objectPosition: focus, opacity: strength, ...(reduce ? { scale: 1.16 } : { y, scale }) }}
          />
        )}
        {src && <div className="u-scene__shade" style={{ background: SHADE[words] }} />}
        <div
          className="u-scene__glow"
          style={{ background: `radial-gradient(46% 42% at ${words === "left" ? "78%" : words === "right" ? "22%" : "50%"} 50%, ${glow} 0%, transparent 72%)` }}
        />
      </div>
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
