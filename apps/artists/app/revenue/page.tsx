import type { Metadata } from "next";
import { CONTAINER, launchLabel, SubPageShell, UNIS_LINKS } from "@unis/ui";
import { ARTIST_SHELL } from "../site-config";
import { EarningsCalculator } from "./EarningsCalculator";
import { PaySources } from "./sections/PaySources";
import { RevenueFAQ } from "./sections/RevenueFAQ";

/**
 * How you get paid (Dec 2026, canvas "Unis marketing sites redesign").
 * Replaces the old revenue page: Unis's own numbers only, no comparison with
 * any other platform. The address stays /revenue so existing links work.
 */
export const metadata: Metadata = {
  title: "How you get paid — Unis for Artists",
  description:
    "Four ways every listener can pay you on Unis: supporters, Unis Plus, song sales and invites. Change the numbers and see your month, with every assumption public.",
  openGraph: {
    title: "How you get paid — Unis for Artists",
    description: "Four ways every listener can pay you on Unis, with the math out in the open.",
    type: "article",
    url: "https://artists.unismusic.com/revenue",
  },
};

export default function RevenuePage() {
  return (
    <SubPageShell {...ARTIST_SHELL} hidePowerBand>
      <div className={`${CONTAINER} pb-6 pt-10 sm:pt-14`}>
        <p className="u-eyebrow">How you get paid</p>
        <h1 className="u-h1 mt-3" style={{ fontSize: "clamp(40px, 5.6vw, 72px)" }}>
          Four ways every listener <span className="u-serif">can pay you.</span>
        </h1>
        <p className="u-lede mt-4 max-w-[620px]">
          Here&rsquo;s how money reaches you on Unis, with the math out in the open. Change the numbers to see your month.
        </p>
        <EarningsCalculator />
        <PaySources />
      </div>
      <RevenueFAQ />
      <div className={`${CONTAINER} pb-20 sm:pb-24`}>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 text-[24px] font-extrabold">Your first payday starts {launchLabel()}.</p>
          <a className="u-btn" href={UNIS_LINKS.signup}>Sign up as an artist</a>
        </div>
      </div>
    </SubPageShell>
  );
}
