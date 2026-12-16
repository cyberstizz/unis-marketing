"use client";

import { useMemo, useState } from "react";
import {
  computeBreakdown,
  DEFAULT_INPUTS,
  formatMoney,
  type CalculatorInputs,
  type CalculatorMode,
} from "./math";

/**
 * The earnings calculator, rebuilt to look like the app's Earnings screen
 * (Dec 2026, canvas "Unis marketing sites redesign"). Same math as before
 * (./math.ts, which mirrors the live model); no comparison with any other
 * platform. "Your numbers" on the left, "Your month" on the right.
 */

type Field = {
  key: keyof CalculatorInputs;
  label: string;
  hint: string;
  step: number;
  max: number;
  audioOnly?: boolean;
};

const FIELDS: Field[] = [
  { key: "supporters", label: "Supporters", hint: "People who picked you", step: 10, max: 100000 },
  { key: "playsPerListener", label: "Plays a month", hint: "Per supporter, any artist", step: 50, max: 1500 },
  { key: "plusSupporters", label: "Supporters on Unis Plus", hint: "$2.50 of each $4.99 comes to you", step: 1, max: 100000 },
  { key: "referralsL1", label: "People you invited", hint: "Listeners who joined with your code", step: 5, max: 100000 },
  { key: "monthlySales", label: "Songs sold", hint: "At $0.99 each", step: 5, max: 100000 },
  { key: "monthlyAudioPlays", label: "Plays of your songs", hint: "Each can carry an audio ad", step: 1000, max: 10000000, audioOnly: true },
];

const clamp = (n: number, max: number) => Math.min(max, Math.max(0, Math.round(n)));

export function EarningsCalculator() {
  const [mode, setMode] = useState<CalculatorMode>("at-launch");
  const [inputs, setInputs] = useState<CalculatorInputs>(DEFAULT_INPUTS);
  const b = useMemo(() => computeBreakdown(inputs, mode), [inputs, mode]);

  const set = (key: keyof CalculatorInputs, value: number, max: number) =>
    setInputs((prev) => {
      const next = { ...prev, [key]: clamp(value, max) };
      // You can't have more supporters on Plus than supporters.
      if (next.plusSupporters > next.supporters) next.plusSupporters = next.supporters;
      return next;
    });

  const streams = [
    { label: "Unis Plus", value: b.plus, color: "var(--unis-tint)" },
    { label: "Supporters", value: b.supporters, color: "var(--unis-gold)" },
    { label: "Song sales", value: b.sales, color: "var(--unis-live)" },
    { label: "Invites", value: b.referralL1, color: "var(--unis-text-2)" },
    ...(mode === "with-audio" ? [{ label: "Audio ads", value: b.audio, color: "#c4a6f6" }] : []),
  ];
  const total = b.total || 1;

  return (
    <section id="calculator" aria-label="Earnings calculator" className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-stretch">
      <div className="u-card u-card--well min-w-0 flex-1 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="m-0 text-[20px] font-extrabold">Your numbers</h2>
          <div role="tablist" aria-label="When" className="flex gap-1 rounded-xl p-1" style={{ background: "#07090f", border: "1px solid var(--unis-line)" }}>
            {(
              [
                ["at-launch", "At launch"],
                ["with-audio", "Once audio ads start"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={mode === id}
                onClick={() => setMode(id)}
                className="min-h-[36px] rounded-[9px] px-3.5 text-[13px]"
                style={
                  mode === id
                    ? { background: "var(--unis-text)", color: "#07090f", fontWeight: 700 }
                    : { background: "transparent", color: "var(--unis-text-2)", fontWeight: 600 }
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          {FIELDS.filter((f) => !f.audioOnly || mode === "with-audio").map((f) => (
            <div
              key={f.key}
              className="flex items-center gap-3 rounded-2xl py-3 pl-4 pr-3"
              style={{ background: "var(--unis-surface-1)", border: "1px solid var(--unis-line)" }}
            >
              <label htmlFor={`calc-${f.key}`} className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold">{f.label}</span>
                <span className="block text-[13px]" style={{ color: "var(--unis-text-3)" }}>{f.hint}</span>
              </label>
              <button
                type="button"
                aria-label={`Fewer: ${f.label}`}
                onClick={() => set(f.key, inputs[f.key] - f.step, f.max)}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[20px]"
                style={{ border: "1px solid var(--unis-line-strong)", color: "var(--unis-text)" }}
              >
                −
              </button>
              <input
                id={`calc-${f.key}`}
                type="number"
                inputMode="numeric"
                min={0}
                max={f.max}
                value={inputs[f.key]}
                onChange={(e) => set(f.key, Number(e.target.value || 0), f.max)}
                className="tn w-[76px] bg-transparent text-center text-[20px] font-extrabold outline-none focus-visible:ring-2 focus-visible:ring-[var(--unis-tint)] rounded-lg"
              />
              <button
                type="button"
                aria-label={`More: ${f.label}`}
                onClick={() => set(f.key, inputs[f.key] + f.step, f.max)}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[20px]"
                style={{ border: "1px solid var(--unis-line-strong)", color: "var(--unis-text)" }}
              >
                +
              </button>
            </div>
          ))}
        </div>
        <p className="m-0 mt-3.5 text-[13px] leading-[1.5]" style={{ color: "var(--unis-text-3)" }}>
          Assumes the month&rsquo;s pot pays ${inputs.poolPer1000Plays} per 1,000 counted plays. A listener&rsquo;s plays
          count up to 50 a day.{mode === "with-audio" ? " Audio ads aren't live yet; this tab is an estimate." : ""}{" "}
          <a className="u-link" href="/math#assumptions">Every assumption</a>
        </p>
      </div>

      <div
        className="min-w-0 flex-1 rounded-[24px] p-5 sm:p-6"
        style={{ background: "var(--unis-surface-2)", border: "1px solid var(--unis-glow)", boxShadow: "0 30px 80px -40px var(--unis-glow)" }}
        aria-live="polite"
      >
        <p className="u-serif m-0 text-[22px]">Your month</p>
        <p className="tn m-0 mt-1.5 text-[56px] font-extrabold leading-none tracking-[-0.03em] sm:text-[64px]">{formatMoney(b.total)}</p>
        <p className="m-0 mt-1.5 text-[14px]" style={{ color: "var(--unis-text-3)" }}>
          {mode === "with-audio" ? "With audio ads." : "Before audio ads."} Paid to your bank through Stripe.
        </p>
        <div className="mt-4 flex h-2.5 gap-0.5 overflow-hidden rounded-[5px]" aria-hidden>
          {streams.map((s) => (
            <span key={s.label} style={{ width: `${(s.value / total) * 100}%`, background: s.color }} />
          ))}
        </div>
        <ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0">
          {streams.map((s) => (
            <li key={s.label} className="flex items-center gap-3 rounded-[14px] px-3.5 py-3" style={{ background: "var(--unis-surface-1)" }}>
              <span className="h-3 w-3 shrink-0 rounded-[3px]" style={{ background: s.color }} aria-hidden />
              <span className="min-w-0 flex-1 text-[15px] font-semibold">{s.label}</span>
              <span className="tn text-[16px] font-bold">{formatMoney(s.value)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
