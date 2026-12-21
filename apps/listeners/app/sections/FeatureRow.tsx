"use client";

import { CheckBullet, CONTAINER, PhoneFrame, Reveal, RevealText, ShotFrame, type AppScreen, type ShotName } from "@unis/ui";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ReactNode, useRef } from "react";

/**
 * Spotify-style feature module for the listeners home (same as the artists site, Dec 20 2026): words and
 * a checklist on one side, a real app screen on the other, swapping sides
 * row by row. The phone drifts against the scroll, leans toward the mouse on
 * desktop, and has notification chips floating beside it. The headline drops
 * in word by word and the rest rises in, one piece after another.
 * Phones show a real screenshot or recording (shot, backShot) where one
 * exists, and the drawn screen (screen, backScreen) otherwise.
 */

type Chip = { title: string; note: string; color: string; place: "tl" | "tr" | "bl" | "br" };

type FeatureRowProps = {
  id: string;
  num: string;
  eyebrow: string;
  title: ReactNode;
  body: ReactNode;
  bullets: { title: string; body: ReactNode }[];
  link: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
  /** Drawn screen, used when there's no real one (shot). */
  screen?: AppScreen;
  /** Real app screenshot or recording, from public/screens/ (wins over screen). */
  shot?: ShotName;
  /** A second, smaller screen tucked behind (hidden on phones). */
  backScreen?: AppScreen;
  backShot?: ShotName;
  chips?: Chip[];
  /** Colour of the glow behind the phone. */
  halo: string;
  reverse?: boolean;
};

const CHIP_POS: Record<Chip["place"], string> = {
  tl: "left-0 top-[10%]",
  tr: "right-0 top-[12%]",
  bl: "left-0 bottom-[18%]",
  br: "right-0 bottom-[16%]",
};

export function FeatureRow({
  id,
  num,
  eyebrow,
  title,
  body,
  bullets,
  link,
  secondaryLink,
  screen = "vote",
  shot,
  backScreen,
  backShot,
  chips = [],
  halo,
  reverse = false,
}: FeatureRowProps) {
  const media = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: media, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const yBack = useTransform(scrollYProgress, [0, 1], [130, -130]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section id={id} className={`${CONTAINER} py-16 sm:py-24`}>
      <div className={`flex flex-col items-center gap-12 md:gap-16 ${reverse ? "md:flex-row-reverse" : "md:flex-row"}`}>
        <div className="min-w-0 flex-1">
          <Reveal as="p" className="m-0 mb-4 text-[13px] font-bold tracking-[0.14em]" style={{ color: "var(--unis-text-4)" }} y={16}>
            {num}
          </Reveal>
          <Reveal as="p" className="u-eyebrow" y={16} delay={0.05}>{eyebrow}</Reveal>
          <RevealText className="u-h2 mt-3" delay={0.12}>{title}</RevealText>
          <Reveal as="p" className="u-lede mt-4 max-w-[500px]" delay={0.3}>{body}</Reveal>
          <ul className="mb-9 mt-7 space-y-5 p-0">
            {bullets.map((b, i) => (
              <CheckBullet key={b.title} title={b.title} delay={i * 100}>
                {b.body}
              </CheckBullet>
            ))}
          </ul>
          <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-3" delay={0.2}>
            <a className="u-btn" href={link.href}>{link.label}</a>
            {secondaryLink && (
              <a className="u-link text-[15px]" href={secondaryLink.href}>{secondaryLink.label}</a>
            )}
          </Reveal>
        </div>

        <div
          ref={media}
          className="relative flex w-full flex-1 items-center justify-center py-8"
          style={{ minHeight: "clamp(560px, 52vw, 700px)", perspective: 1200 }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <div className="h-grid" aria-hidden />
          <div className="h-halo" aria-hidden style={{ background: `radial-gradient(70% 60% at 50% 45%, ${halo} 0%, transparent 70%)` }} />

          {(backShot || backScreen) && (
            <motion.div
              className="absolute right-[2%] top-[8%] hidden lg:block"
              style={reduce ? undefined : { y: yBack, rotateX, rotateY }}
            >
              {backShot ? (
                <ShotFrame shot={backShot} width={220} className="opacity-90" />
              ) : (
                <PhoneFrame screen={backScreen!} width={220} className="opacity-90" />
              )}
            </motion.div>
          )}

          <div className={backShot || backScreen ? "relative z-[2] lg:-translate-x-[18%]" : "relative z-[2]"}>
            <Reveal y={80} scale delay={0.1}>
              <motion.div style={reduce ? undefined : { y, rotateX, rotateY }}>
                {shot ? <ShotFrame shot={shot} width={270} glow /> : <PhoneFrame screen={screen} width={270} glow />}
              </motion.div>
            </Reveal>
          </div>

          {chips.map((c, i) => (
            <div
              key={c.title}
              className={`h-chip hidden sm:flex ${CHIP_POS[c.place]}`}
              style={{ animationDelay: `${i * -3}s` }}
              aria-hidden
            >
              <i style={{ background: c.color, boxShadow: `0 0 0 4px ${c.color}33` }} />
              <span>
                <b>{c.title}</b>
                <small>{c.note}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
