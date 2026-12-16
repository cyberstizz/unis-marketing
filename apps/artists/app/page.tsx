import {
  AfterLaunch,
  BeforeLaunch,
  CONTAINER,
  GET_CODE_HREF,
  helpLink,
  HeroPhones,
  launchLabel,
  ModuleRow,
  SubPageShell,
} from "@unis/ui";
import { ARTIST_SHELL, HERO_MEDIA } from "./site-config";
import { HeroBackdrop } from "./sections/HeroBackdrop";

/**
 * Artists home (Dec 2026, canvas "Unis marketing sites redesign"). Real app
 * screens instead of illustrations, no AI people, no Spotify. The hero takes
 * a real Harlem performance clip when HERO_MEDIA is set in site-config; until
 * then it shows the app screens beside the headline.
 */

const FACTS = [
  { t: "You keep your masters.", b: "Unis never takes ownership of your music." },
  { t: "Non-exclusive.", b: "Keep using any distributor and any other platform." },
  { t: "The agreement is in your name.", b: "A downloadable PDF with your name on it, in plain terms." },
  { t: "Leave whenever you want.", b: "Delete your songs or your account at any time." },
];

function HeroCopy() {
  return (
    <div className="min-w-0 flex-1">
      <p className="u-pill">
        <span className="u-dot" aria-hidden />
        <BeforeLaunch>Harlem&rsquo;s first race starts {launchLabel()}</BeforeLaunch>
        <AfterLaunch>Open now in Harlem</AfterLaunch>
      </p>
      <h1 className="u-h1 mt-5">
        Get heard <span className="u-serif">on your block.</span>
      </h1>
      <p className="u-lede mt-5 max-w-[540px]">
        Put your music in front of the people who live around you. They vote, every day, on who&rsquo;s best. Win
        your neighborhood, get paid four ways, and keep everything you own.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a className="u-btn" href={GET_CODE_HREF}>Sign up as an artist</a>
        <a className="u-ghost" href="/revenue">How you get paid</a>
      </div>
      <p className="mt-5 text-[15px]" style={{ color: "var(--unis-text-3)" }}>
        Artists need an invite code too. <a className="u-link" href={GET_CODE_HREF}>Get one here.</a>
      </p>
    </div>
  );
}

export default function ArtistsHome() {
  const hasMedia = Boolean(HERO_MEDIA.video || HERO_MEDIA.poster);

  return (
    <SubPageShell {...ARTIST_SHELL} hidePowerBand flushTop={hasMedia}>
      {hasMedia ? (
        <>
          <section className="relative flex min-h-[88vh] items-end overflow-hidden">
            <HeroBackdrop video={HERO_MEDIA.video} poster={HERO_MEDIA.poster} />
            <div className={`${CONTAINER} relative z-[1] pb-16 pt-[calc(var(--nav-h)+56px)] sm:pb-24`}>
              <HeroCopy />
            </div>
          </section>
          <section className={`${CONTAINER} py-16 sm:py-20`} aria-label="The real app">
            <p className="u-eyebrow text-center">The real app</p>
            <h2 className="u-h2 mb-10 mt-3 text-center">This is what Harlem will use.</h2>
            <HeroPhones front="vote" back="earnings" />
          </section>
        </>
      ) : (
        <section className={`${CONTAINER} pb-16 pt-8 sm:pb-20 sm:pt-12`}>
          <div className="flex flex-col items-center gap-12 lg:flex-row">
            <HeroCopy />
            <div className="flex w-full flex-1 justify-center lg:w-auto">
              <HeroPhones front="vote" back="earnings" />
            </div>
          </div>
        </section>
      )}

      <ModuleRow
        eyebrow="Win your neighborhood"
        title="Your neighbors pick the winner."
        body="Votes, plays and likes from people who live near you decide Song and Artist of the Day, Week, Month and up to the Year. No playlist editors, no paid placement."
        link={{ label: "How awards work", href: helpLink("awards") }}
        screen="charts"
      />
      <ModuleRow
        eyebrow="Get paid four ways"
        title="Every listener can pay you."
        body="Your supporters' listening, Unis Plus, song sales and the people you invite. You see each one on your Earnings screen and cash out to your bank."
        link={{ label: "See how you get paid", href: "/revenue" }}
        screen="earnings"
        reverse
      />
      <ModuleRow
        eyebrow="Know your fans"
        title="Your Day Ones, on your page."
        body="The first people to back you show on your page for good, and you can see where your listeners are, neighborhood by neighborhood."
        link={{ label: "What your dashboard shows", href: "/dashboard" }}
        screen="artist"
      />

      <section id="own" className={`${CONTAINER} pb-16 pt-6 sm:pb-20`}>
        <p className="u-eyebrow">Own it all</p>
        <h2 className="u-h2 mb-7 mt-3">Your music stays yours.</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {FACTS.map((f) => (
            <div key={f.t} className="u-card p-6 sm:p-7">
              <p className="m-0 text-[21px] font-extrabold tracking-[-0.01em]">{f.t}</p>
              <p className="m-0 mt-2 text-[16px] leading-[1.55]" style={{ color: "var(--unis-text-2)" }}>{f.b}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <a className="u-link" href="/sample-agreement.pdf">Read the artist agreement</a>
          <a className="u-link" href="/ownership">Everything about ownership</a>
        </p>
      </section>

      <section className={`${CONTAINER} pb-20 sm:pb-24`}>
        <div
          className="flex flex-col gap-8 rounded-[28px] p-7 sm:p-12 md:flex-row md:items-center md:justify-between"
          style={{ background: "var(--unis-glow-soft)", border: "1px solid var(--unis-glow)" }}
        >
          <div className="min-w-0 flex-1">
            <h2 className="u-h2">
              Be in Harlem&rsquo;s <span className="u-serif">first race.</span>
            </h2>
            <p className="u-lede mt-4 max-w-[520px]">
              Sign up today and attach your debut song. It goes live the morning of {launchLabel()}, ready for the
              neighborhood&rsquo;s first votes.
            </p>
          </div>
          <a className="u-btn shrink-0" href={GET_CODE_HREF}>Sign up as an artist</a>
        </div>
      </section>
    </SubPageShell>
  );
}
