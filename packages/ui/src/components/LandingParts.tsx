import type { ReactNode } from "react";
import { PhoneFrame, type AppScreen } from "./AppScreens";

/**
 * Building blocks shared by the redesigned home pages (Dec 2026, canvas
 * "Unis marketing sites redesign"): a hero pair of phones, a text-and-phone
 * module row, a band of real Harlem photos and a two-column FAQ.
 */

export const CONTAINER = "mx-auto w-full max-w-[1200px] px-5 sm:px-10";

/** Two overlapping phones on wider screens, one phone on a phone. */
export function HeroPhones({ front, back }: { front: AppScreen; back: AppScreen }) {
  return (
    <div className="relative mx-auto w-full max-w-[470px] sm:h-[660px]">
      <PhoneFrame screen={back} width={250} className="absolute left-0 top-[70px] hidden opacity-85 sm:block" />
      <PhoneFrame screen={front} width={300} glow className="absolute right-0 top-0 hidden sm:block" />
      <div className="flex justify-center sm:hidden">
        <PhoneFrame screen={front} width={234} glow />
      </div>
    </div>
  );
}

type ModuleRowProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  body: ReactNode;
  link?: { label: string; href: string };
  screen: AppScreen;
  /** Phone on the left on wide screens. */
  reverse?: boolean;
};

export function ModuleRow({ id, eyebrow, title, body, link, screen, reverse = false }: ModuleRowProps) {
  return (
    <section id={id} className={`${CONTAINER} py-10 sm:py-16`}>
      <div className={`flex flex-col items-center gap-10 md:gap-14 ${reverse ? "md:flex-row-reverse" : "md:flex-row"}`}>
        <div className="min-w-0 flex-1">
          <p className="u-eyebrow">{eyebrow}</p>
          <h2 className="u-h2 mt-3">{title}</h2>
          <p className="u-lede mt-4 max-w-[480px]">{body}</p>
          {link && (
            <p className="mt-4 text-[15px]">
              <a className="u-link" href={link.href}>{link.label}</a>
            </p>
          )}
        </div>
        <div className="flex shrink-0 justify-center">
          <PhoneFrame screen={screen} width={250} />
        </div>
      </div>
    </section>
  );
}

export type Photo = { src: string; alt: string };

/** Real Harlem photos. Renders nothing until photos are listed in site-config. */
export function PhotoBand({ photos, caption }: { photos: Photo[]; caption?: ReactNode }) {
  if (photos.length === 0) return null;
  const cols = photos.length >= 3 ? "sm:grid-cols-3" : photos.length === 2 ? "sm:grid-cols-2" : "";
  return (
    <section aria-label="Harlem" className={`${CONTAINER} pb-14 sm:pb-20`}>
      <div className={`grid grid-cols-1 gap-4 ${cols}`}>
        {photos.map((p) => (
          <img
            key={p.src}
            src={p.src}
            alt={p.alt}
            loading="lazy"
            decoding="async"
            className="w-full rounded-[22px] object-cover"
            style={{ aspectRatio: photos.length === 1 ? "21 / 9" : "4 / 5", background: "var(--unis-surface-2)" }}
          />
        ))}
      </div>
      {caption && <p className="u-serif mt-4 text-[24px]" style={{ color: "var(--unis-text-2)" }}>{caption}</p>}
    </section>
  );
}

export type QA = { q: string; a: ReactNode };

export function FaqGrid({ items, title = "Quick answers" }: { items: QA[]; title?: string }) {
  return (
    <section className={`${CONTAINER} pb-16 sm:pb-20`}>
      <h2 className="m-0 text-[26px] font-extrabold tracking-[-0.02em] sm:text-[30px]">{title}</h2>
      <div className="mt-2 grid grid-cols-1 gap-x-12 md:grid-cols-2">
        {items.map((f) => (
          <div key={f.q} className="border-b py-4" style={{ borderColor: "var(--unis-line)" }}>
            <p className="m-0 text-[17px] font-bold">{f.q}</p>
            <p className="m-0 mt-1.5 text-[15px] leading-[1.55]" style={{ color: "var(--unis-text-3)" }}>{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
