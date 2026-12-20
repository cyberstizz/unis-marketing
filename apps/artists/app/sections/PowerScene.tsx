"use client";

import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * "Power to the people" scroll scene for the artists home (Dec 20 2026).
 *
 * The section is four screens tall and the stage sticks while you scroll
 * through it:
 *   1. A sentence lights up word by word; "playlist editors", "paid placement"
 *      and "algorithm" get struck through as they light.
 *   2. The sentence lifts away.
 *   3. POWER / to the / PEOPLE. stack in, neighbors pop in with +1 votes, and
 *      the stage floods electric blue (the colour of the shared band).
 * Reduced motion: everything shown at once, no sticking.
 */

type Piece = { text: string; strike?: boolean };

const SENTENCE: Piece[] = [
  { text: "No" },
  { text: "playlist editors.", strike: true },
  { text: "No" },
  { text: "paid placement.", strike: true },
  { text: "No" },
  { text: "algorithm", strike: true },
  ...["deciding", "who", "gets", "heard.", "On", "Unis,", "the", "people", "who", "live", "around", "you", "vote,", "every", "single", "day."].map(
    (text) => ({ text })
  ),
];

const PLAIN =
  "No playlist editors. No paid placement. No algorithm deciding who gets heard. On Unis, the people who live around you vote, every single day.";

const NEIGHBORS = [
  ["AJ", "#f6a36b", "#d9365d"],
  ["KT", "#c08cf7", "#5a2bb8"],
  ["DM", "#6fd0ff", "#2457c9"],
  ["RS", "#9be38a", "#1f7a4a"],
  ["LB", "#f0cd5c", "#d97b2b"],
  ["TQ", "#ff8fb1", "#a83279"],
  ["NW", "#93abf2", "#163387"],
  ["JP", "#7fdca6", "#1b6f6a"],
  ["CE", "#ffb36b", "#b5452b"],
  ["MO", "#b9a3ff", "#4b2a9a"],
  ["YV", "#8fe3ff", "#1f6fa8"],
  ["BH", "#f7a6c8", "#7a2a6a"],
] as const;

const SUB =
  "Votes, plays and likes from your neighbors decide Song and Artist of the Day, Week, Month and up to the Year.";

export function PowerScene() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const sayOpacity = useTransform(p, [0.46, 0.58], [1, 0]);
  const sayY = useTransform(p, [0.46, 0.58], [0, -80]);
  const bg = useTransform(p, [0.6, 0.78], ["rgb(7, 9, 15)", "rgb(37, 99, 235)"]);
  const glowScale = useTransform(p, [0.3, 0.7], [0.2, 1.3]);
  const glowOpacity = useTransform(p, [0.3, 0.5, 0.7, 0.78], [0, 1, 1, 0]);
  const subOpacity = useTransform(p, [0.76, 0.84], [0, 1]);
  const subY = useTransform(p, [0.76, 0.84], [20, 0]);

  if (reduce) {
    return (
      <section aria-label="Power to the people" className="bg-brand-electric px-5 py-24 text-center sm:px-10 sm:py-32">
        <p className="mx-auto max-w-[900px] text-[clamp(26px,3.6vw,48px)] font-extrabold leading-[1.1] tracking-[-0.03em]">
          {PLAIN}
        </p>
        <h2 className="mt-12 text-[clamp(64px,13vw,200px)] font-black leading-[0.85] tracking-[-0.06em]">
          Power <span className="u-serif block" style={{ color: "#fff" }}>to the</span> people.
        </h2>
        <p className="mx-auto mt-8 max-w-[44ch] text-[18px] text-white/85">{SUB}</p>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label="Power to the people" className="relative" style={{ height: "420vh" }}>
      <motion.div
        className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden"
        style={{ background: bg }}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            scale: glowScale,
            opacity: glowOpacity,
            background: "radial-gradient(circle, rgba(37,99,235,0.38) 0%, rgba(37,99,235,0) 60%)",
          }}
        />

        <div aria-hidden className="pointer-events-none absolute inset-0">
          {NEIGHBORS.map(([initials, a, b], i) => (
            <Neighbor key={initials} p={p} i={i} initials={initials} from={a} to={b} />
          ))}
        </div>

        {/* 1–2: the sentence */}
        <motion.p
          className="absolute inset-x-0 mx-auto max-w-[1180px] px-5 text-[clamp(28px,4.4vw,64px)] font-extrabold leading-[1.08] tracking-[-0.035em] sm:px-10"
          style={{ opacity: sayOpacity, y: sayY }}
        >
          <span className="sr-only">{PLAIN}</span>
          <span aria-hidden>
            {SENTENCE.map((piece, i) => (
              <Word key={i} p={p} i={i} n={SENTENCE.length} piece={piece} />
            ))}
          </span>
        </motion.p>

        {/* 3: Power to the people. */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <h2 className="m-0 text-[clamp(70px,16vw,260px)] font-black leading-[0.82] tracking-[-0.06em]">
            <BigWord p={p} i={0}>Power</BigWord>
            <BigWord p={p} i={1} serif>to the</BigWord>
            <BigWord p={p} i={2}>people.</BigWord>
          </h2>
          <motion.p
            className="mt-7 max-w-[44ch] text-[clamp(16px,1.4vw,20px)] font-medium text-white/85"
            style={{ opacity: subOpacity, y: subY }}
          >
            {SUB}
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}

function Word({ p, i, n, piece }: { p: MotionValue<number>; i: number; n: number; piece: Piece }) {
  const start = (i / n) * 0.42;
  const end = start + 0.42 / n;
  const opacity = useTransform(p, [start, end], [0.14, 1]);
  const line = useTransform(p, [end, end + 0.03], [0, 1]);
  return (
    <>
      <motion.span className="relative inline-block" style={{ opacity }}>
        {piece.text}
        {piece.strike && (
          <motion.span
            className="absolute left-0 right-0 top-[54%] block h-[0.08em] origin-left"
            style={{ scaleX: line, background: "var(--unis-danger)" }}
          />
        )}
      </motion.span>{" "}
    </>
  );
}

function BigWord({ p, i, serif = false, children }: { p: MotionValue<number>; i: number; serif?: boolean; children: string }) {
  const s = 0.54 + i * 0.06;
  const opacity = useTransform(p, [s, s + 0.1], [0, 1]);
  const y = useTransform(p, [s, s + 0.1], [60, 0]);
  const scale = useTransform(p, [s, s + 0.1], [0.9, 1]);
  return (
    <motion.span
      className={serif ? "u-serif block font-normal tracking-[-0.03em]" : "block"}
      style={{ opacity, y, scale, ...(serif ? { color: "#fff" } : {}) }}
    >
      {children}
    </motion.span>
  );
}

function Neighbor({ p, i, initials, from, to }: { p: MotionValue<number>; i: number; initials: string; from: string; to: string }) {
  const a = (i / NEIGHBORS.length) * Math.PI * 2 + (i % 2 ? 0.2 : 0);
  const r = 36 + (i % 3) * 6;
  const s = 0.58 + i * 0.012;
  const opacity = useTransform(p, [s, s + 0.08, 0.93, 1], [0, 1, 1, 0]);
  const scale = useTransform(p, [s, s + 0.08], [0.4, 1]);
  return (
    <motion.span
      className="absolute flex h-[clamp(38px,4vw,58px)] w-[clamp(38px,4vw,58px)] items-center justify-center rounded-full text-[13px] font-extrabold text-white"
      style={{
        left: `${50 + Math.cos(a) * r * 1.15}%`,
        top: `${50 + Math.sin(a) * r}%`,
        opacity,
        scale,
        background: `linear-gradient(140deg, ${from}, ${to})`,
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,255,255,0.25)",
      }}
    >
      {initials}
      <span
        className="absolute -right-3 -top-4 rounded-full bg-white px-1.5 py-0.5 text-[12px] font-extrabold"
        style={{ color: "rgb(37, 99, 235)" }}
      >
        +1
      </span>
    </motion.span>
  );
}
