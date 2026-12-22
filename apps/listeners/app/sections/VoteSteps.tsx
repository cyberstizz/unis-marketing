"use client";

import { Reveal, RevealText, UNIS_LINKS } from "@unis/ui";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ReactNode, useEffect, useRef, useState } from "react";

/**
 * "How a winner is picked" for the listeners home (Dec 20 2026), the twin of
 * the artists site's RaceSteps. On wide screens the section sticks and the
 * cards slide sideways as you scroll down; on phones (and with reduced motion)
 * it's a swipeable row that snaps card to card. Facts match the features
 * page's WhoDecides section.
 */

type Step = { n: string; title: string; body: string; bg: string; vis: ReactNode };

const POINTS: [string, string, string][] = [
  ["Vote", "+10", "#93abf2"],
  ["Like", "+5", "#ff8fb1"],
  ["Play", "+1", "#9be38a"],
];

const STEPS: Step[] = [
  {
    n: "STEP 01",
    title: "Listen to your block.",
    body: "Your feed and charts are full of artists who live around you, live all day.",
    bg: "linear-gradient(170deg, #1a2550, #0c1018 70%)",
    vis: (
      <div className="h-wave">
        {[30, 70, 50, 90, 40, 80, 55, 75, 35].map((h, i) => (
          <i key={i} style={{ height: `${h}%`, animationDelay: `${-i * 0.17}s` }} />
        ))}
      </div>
    ),
  },
  {
    n: "STEP 02",
    title: "Vote, like, play.",
    body: "A vote for Song of the Day adds 10 points, a like 5 and a play 1. Votes for longer periods weigh more.",
    bg: "linear-gradient(170deg, #3a1650, #0c1018 70%)",
    vis: (
      <div className="h-trio flex gap-3">
        {POINTS.map(([label, pts, color]) => (
          <span
            key={label}
            className="flex h-[74px] w-[74px] flex-col items-center justify-center rounded-[20px]"
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--unis-line-strong)" }}
          >
            <b className="text-[22px] font-black leading-none" style={{ color }}>{pts}</b>
            <small className="mt-1 text-[11px] font-bold text-white/80">{label}</small>
          </span>
        ))}
      </div>
    ),
  },
  {
    n: "STEP 03",
    title: "Only locals decide.",
    body: "A vote counts in a race only if you live there. You get one artist vote and one song vote per genre each period.",
    bg: "linear-gradient(170deg, #4a2a0e, #0c1018 70%)",
    vis: (
      <div className="h-blocks">
        {[0, 0.3, 0.9, 0.2, 1.4, 0.6, 1.1, 0.1, 1.7, 0.5, 1.2, 0.8, 0.4, 1.5, 1].map((d, i) => (
          <i key={i} style={{ animationDelay: `${d}s` }} />
        ))}
      </div>
    ),
  },
  {
    n: "STEP 04",
    title: "One winner, for good.",
    body: "Every award has exactly one winner. It goes on their profile and into the neighborhood's record.",
    bg: "linear-gradient(170deg, #0e3a2f, #0c1018 70%)",
    vis: (
      <div className="flex items-end gap-2.5">
        {[
          ["D", "Day", 48, "#e9eef8", "#9aa6bf"],
          ["W", "Week", 60, "#f3c9a0", "#b5763d"],
          ["M", "Month", 74, "#e6ecf5", "#8b97ad"],
          ["Y", "Year", 96, "#ffe28a", "#d39a1e"],
        ].map(([l, label, size, a, b]) => (
          <span
            key={label as string}
            className="relative flex items-center justify-center rounded-full font-black"
            style={{
              width: size as number,
              height: size as number,
              fontSize: (size as number) / 4,
              color: "#1a1300",
              background: `linear-gradient(145deg, ${a}, ${b})`,
              boxShadow: "inset 0 -6px 0 rgba(0,0,0,0.18), 0 14px 30px -10px rgba(0,0,0,0.7)",
            }}
          >
            {l}
            <small className="absolute -bottom-6 whitespace-nowrap text-[11px] font-bold text-white">{label}</small>
          </span>
        ))}
      </div>
    ),
  },
];

function Card({ step }: { step: Step }) {
  return (
    <article
      className="relative flex aspect-[4/5] w-[min(80vw,340px)] shrink-0 flex-col justify-between overflow-hidden rounded-[28px] p-7 md:w-[clamp(300px,30vw,420px)] md:p-8"
      style={{ background: step.bg, border: "1px solid var(--unis-line)" }}
    >
      <div className="absolute inset-x-0 top-0 grid h-[55%] place-items-center" aria-hidden>
        {step.vis}
      </div>
      <p className="relative m-0 text-[13px] font-bold tracking-[0.14em]" style={{ color: "var(--unis-text-4)" }}>
        {step.n}
      </p>
      <div className="relative">
        <h3 className="m-0 mb-3 text-[clamp(28px,2.6vw,38px)] font-extrabold leading-none tracking-[-0.035em]">{step.title}</h3>
        <p className="m-0 text-[16px]" style={{ color: "var(--unis-text-3)" }}>{step.body}</p>
      </div>
    </article>
  );
}

function YourTurn() {
  return (
    <article className="flex aspect-[4/5] w-[min(80vw,340px)] shrink-0 flex-col justify-between rounded-[28px] bg-brand-electric p-7 md:w-[clamp(300px,30vw,420px)] md:p-8">
      <p className="m-0 text-[13px] font-bold tracking-[0.14em] text-white/70">YOUR VOTE</p>
      <div>
        <h3 className="m-0 text-[clamp(34px,3.4vw,52px)] font-extrabold leading-none tracking-[-0.04em]">
          Harlem decides. <span className="u-serif block" style={{ color: "#fff" }}>Be part of it.</span>
        </h3>
        <a
          href={UNIS_LINKS.signup}
          className="mt-6 inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-bold text-bg-deep"
        >
          Sign up
        </a>
      </div>
    </article>
  );
}

function Head({ bar }: { bar?: ReactNode }) {
  return (
    <div className="relative mx-auto mb-10 flex w-full max-w-[1200px] items-end justify-between gap-8 px-5 sm:px-10">
      <div>
        <Reveal as="p" className="u-eyebrow" y={16}>How a winner is picked</Reveal>
        <RevealText className="u-h2 mt-3" delay={0.1}>
          Your block votes. <span className="u-serif">One artist wins.</span>
        </RevealText>
      </div>
      {bar}
    </div>
  );
}

export function VoteSteps() {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (!wide || reduce) {
    return (
      <section id="how-a-winner-is-picked" className="relative py-16 sm:py-24" aria-label="How a winner is picked">
        <div className="h-drive" aria-hidden>
          <img src="/scenes/viaduct.webp" alt="" loading="lazy" />
        </div>
        <Head />
        <div className="h-snap relative">
          {STEPS.map((s) => (
            <Card key={s.n} step={s} />
          ))}
          <YourTurn />
        </div>
      </section>
    );
  }
  return <Pinned />;
}

function Pinned() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [max, setMax] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -max]);
  const drive = useTransform(scrollYProgress, [0, 1], [1.02, 1.5]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const measure = () => setMax(Math.max(0, el.scrollWidth - window.innerWidth));
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section ref={ref} id="how-a-winner-is-picked" aria-label="How a winner is picked" className="relative" style={{ height: "320vh" }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="h-drive" aria-hidden>
          <motion.img src="/scenes/viaduct.webp" alt="" loading="lazy" style={{ scale: drive }} />
        </div>
        <Head
          bar={
            <div className="mb-3 h-[3px] w-[220px] shrink-0 overflow-hidden rounded-full" style={{ background: "var(--unis-line-strong)" }}>
              <motion.div className="h-full bg-white" style={{ width: bar }} />
            </div>
          }
        />
        <motion.div ref={track} className="relative flex w-max gap-5 px-5 sm:px-10" style={{ x }}>
          {STEPS.map((s) => (
            <Card key={s.n} step={s} />
          ))}
          <YourTurn />
        </motion.div>
      </div>
    </section>
  );
}
