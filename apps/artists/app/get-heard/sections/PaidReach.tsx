"use client";

import { SectionEyebrow } from "@unis/ui";
import { motion } from "motion/react";

/**
 * "No pay-to-play" (Dec 2026): what Unis does instead of selling reach.
 * Unis's own rules only; the artist site no longer compares other platforms.
 */
const RULES = [
  {
    name: "No boost to buy",
    text: "Songs from a listener's own area come first on song pages and sound shelves, for every artist. Nobody can pay to jump the line.",
  },
  {
    name: "No paid placements",
    text: "No artist can buy a spot inside the app. Plays, likes and votes are the only things that move a song.",
  },
  {
    name: "No editors to win over",
    text: "Every Song and Artist of the Day is decided by the neighborhood, in the open, with the results on record.",
  },
];

export function PaidReach() {
  return (
    <section style={{ padding: "var(--section-py) var(--content-px)" }}>
      <div className="mx-auto" style={{ maxWidth: "var(--max-w)" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-[64ch] mb-12 lg:mb-16"
        >
          <SectionEyebrow>No pay-to-play</SectionEyebrow>
          <h2 className="font-display font-semibold text-white mt-6 leading-[0.95] tracking-[-0.045em] text-[clamp(40px,5.4vw,84px)]">
            Reach on Unis
            <br />
            <span className="chrome-text">can&rsquo;t be bought.</span>
          </h2>
          <p className="text-text-secondary text-body-lg mt-6">Three rules that keep it that way, for every artist.</p>
        </motion.div>

        <div className="grid gap-4 lg:gap-6 md:grid-cols-3">
          {RULES.map((rule, i) => (
            <motion.article
              key={rule.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col rounded-[var(--radius-card)] border border-divider bg-bg-surface p-6 lg:p-8"
            >
              <h3 className="font-display font-semibold text-white text-[26px] lg:text-[30px] leading-[1.05] tracking-[-0.03em] mb-4">
                {rule.name}
              </h3>
              <p className="text-text-secondary text-[16px] leading-[1.6]">{rule.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
