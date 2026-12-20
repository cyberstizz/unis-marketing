"use client";

import { CONTAINER } from "@unis/ui";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * "Eight shots, not one" for the artists home (Dec 20 2026). Uptown Harlem's
 * real chain of places (jurisdictions/data.ts, HARLEM_UPTOWN), drawn as a
 * ladder that fills from your block up to all of Unis as you scroll.
 */

const CHAIN = [
  "Unis",
  "New York",
  "New York City Metro",
  "New York City",
  "Manhattan",
  "Upper Manhattan",
  "Harlem",
  "Uptown Harlem",
];

export function TierLadder() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.45"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="jurisdictions" className={`${CONTAINER} py-20 sm:py-28`}>
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="u-eyebrow">Jurisdictions</p>
          <h2 className="u-h2 mt-3">
            Eight shots, <span className="u-serif">not one.</span>
          </h2>
          <p className="u-lede mt-4 max-w-[480px]">
            An Uptown Harlem artist competes in eight places at once, from Uptown Harlem itself up to all of Unis.
            Every vote, play and like on your block also counts in every place above it, so a local favorite climbs
            on its own.
          </p>
          <p className="mt-6 text-[15px]">
            <a className="u-link" href="/jurisdictions">Explore every jurisdiction</a>
          </p>
        </motion.div>

        <div ref={ref} className="relative pl-8">
          <div className="absolute bottom-3 left-[13px] top-3 w-[2px] rounded-full" style={{ background: "var(--unis-line-strong)" }} aria-hidden>
            <motion.div
              className="absolute bottom-0 left-0 w-full rounded-full"
              style={{ height: reduce ? "100%" : fill, background: "linear-gradient(0deg, var(--unis-live), var(--unis-tint), var(--unis-gold))" }}
            />
          </div>
          <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
            {CHAIN.map((place, i) => {
              const top = i === 0;
              const home = i === CHAIN.length - 1;
              const color = top ? "var(--unis-gold)" : home ? "var(--unis-live)" : "var(--unis-tint)";
              return (
                <motion.li
                  key={place}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: (CHAIN.length - 1 - i) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
                  className="relative flex items-center justify-between gap-4 rounded-2xl px-5 py-3.5"
                  style={{
                    background: home ? "var(--unis-glow-soft)" : "var(--unis-surface-2)",
                    border: `1px solid ${home ? "rgb(var(--unis-tint-rgb) / 0.45)" : "var(--unis-line)"}`,
                  }}
                >
                  <span
                    className="h-pulse absolute -left-[25px]"
                    style={{ ["--c" as string]: color } as React.CSSProperties}
                    aria-hidden
                  />
                  <span className="text-[17px] font-bold tracking-[-0.01em]">{place}</span>
                  <span className="text-[12.5px] font-semibold" style={{ color: "var(--unis-text-3)" }}>
                    {top ? "All of Unis" : home ? "Your block" : `Tier ${i + 1}`}
                  </span>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
