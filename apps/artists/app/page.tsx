import {
  AfterLaunch,
  BeforeLaunch,
  CONTAINER,
  FaqList,
  helpLink,
  HeroPhones,
  launchLabel,
  LaunchCountdown,
  PillarMarquee,
  Reveal,
  RevealText,
  Scene,
  ShotPhones,
  SubPageShell,
  UNIS_LINKS,
} from "@unis/ui";
import { ARTIST_SHELL, HERO_MEDIA } from "./site-config";
import { HeroBackdrop } from "./sections/HeroBackdrop";
import { FirstRace } from "./sections/FirstRace";
import { FeatureRow } from "./sections/FeatureRow";
import { RaceSteps } from "./sections/RaceSteps";
import { TierLadder } from "./sections/TierLadder";
import "./sections/home.css";

/**
 * Artists home (Dec 20 2026 rebuild). Headlines drop in word by word and
 * the rest rises in as each section scrolls into view (Reveal, RevealText).
 * Running order follows artists.spotify.com:
 * full-screen video hero → jump bands → launch moment → the real app → feature modules → how it works → jurisdictions → ownership → FAQ →
 * closing band.
 *
 * The hero (HeroBackdrop + HERO_MEDIA) is unchanged from Dec 18.
 */

const FACTS = [
  { t: "You keep your masters.", b: "Unis never takes ownership of your music.", icon: "M12 3a9 9 0 100 18 9 9 0 000-18zm0 6a3 3 0 110 6 3 3 0 010-6z" },
  { t: "Non-exclusive.", b: "Keep using any distributor and any other platform.", icon: "M4 12h16M12 4v16" },
  { t: "The agreement is in your name.", b: "A downloadable PDF with your name on it, in plain terms.", icon: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" },
  { t: "Leave whenever you want.", b: "Delete your songs or your account at any time.", icon: "M10 4H5v16h5M15 8l4 4-4 4M19 12H9" },
];

function HeroCopy() {
  return (
    <div className="min-w-0 flex-1">
      <Reveal as="p" className="u-pill" y={16}>
        <span className="u-dot" aria-hidden />
        <BeforeLaunch>Harlem&rsquo;s first race starts {launchLabel()}</BeforeLaunch>
        <AfterLaunch>Open now in Harlem</AfterLaunch>
      </Reveal>
      <RevealText as="h1" className="u-h1 mt-5" delay={0.15} stagger={0.07}>
        Get heard <span className="u-serif block">on your block.</span>
      </RevealText>
      <Reveal as="p" className="u-lede mt-5 max-w-[540px]" delay={0.45}>
        Put your music in front of the people who live around you. They vote, every day, on who&rsquo;s best. Win
        your neighborhood, get paid four ways, and keep everything you own.
      </Reveal>
      <Reveal className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap" delay={0.6}>
        <a className="u-btn" href={UNIS_LINKS.signup}>Sign up as an artist</a>
        <a className="u-ghost" href="/revenue">How you get paid</a>
      </Reveal>
      <Reveal as="p" className="mt-5 text-[15px]" style={{ color: "var(--unis-text-3)" }} delay={0.75}>
        You&rsquo;ll need an invite code. Anyone on Unis has one to share.
      </Reveal>
    </div>
  );
}

export default function ArtistsHome() {
  const hasMedia = Boolean(HERO_MEDIA.video || HERO_MEDIA.poster);

  return (
    <SubPageShell {...ARTIST_SHELL} hidePowerBand flushTop={hasMedia}>
      {/* ───────── Hero (unchanged) ───────── */}
      {hasMedia ? (
        <section className="relative flex items-end overflow-hidden md:min-h-[min(100svh,960px)] md:items-center">
          <HeroBackdrop {...HERO_MEDIA} />
          <div className={`${CONTAINER} relative z-[1] pb-12 pt-[53svh] md:pb-16 md:pt-[calc(var(--nav-h)+40px)]`}>
            <HeroCopy />
          </div>
        </section>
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

      {/* ───────── Moving jump bands (restored from the Oct design) ───────── */}
      <PillarMarquee
        rows={[
          { label: "Win your neighborhood", href: "#win-your-neighborhood", style: "solid-white", direction: "left" },
          { label: "Get paid four ways", href: "#get-paid", style: "outline-blue", direction: "right" },
          { label: "Know your fans", href: "#know-your-fans", style: "solid-blue", direction: "left" },
          { label: "Own it all", href: "#own-it-all", style: "outline-blue", direction: "right" },
        ]}
      />

      {/* ───────── Launch moment ───────── */}
      <Scene src="/scenes/graham-court.webp" words="right" focus="50% 55%" glow="#1d3aa8" strength={0.9}>
        <FirstRace />
      </Scene>

      {/* ───────── The real app ───────── */}
      <section className={`${CONTAINER} pb-6 pt-24 sm:pt-32`} aria-label="The real app">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1fr_1.1fr]">
          <div>
            <Reveal as="p" className="u-eyebrow" y={16}>The real app</Reveal>
            <RevealText className="u-h2 mt-3" delay={0.1}>
              This is what <span className="u-serif">Harlem</span> will use.
            </RevealText>
            <Reveal as="p" className="u-lede mt-4 max-w-[460px]" delay={0.3}>
              Every screen on this page is the Unis app your neighbors will open: the vote, the charts, your page and
              your money.
            </Reveal>
          </div>
          <Reveal y={60} scale delay={0.15}>
            <ShotPhones front="vote" back="feed" />
          </Reveal>
        </div>
      </section>

      {/* ───────── Feature modules ───────── */}
      <Scene src="/scenes/viaduct.webp" words="left" focus="50% 60%">
      <FeatureRow
        id="win-your-neighborhood"
        num="01"
        eyebrow="Win your neighborhood"
        title={<>Your neighbors <span className="u-serif">pick the winner.</span></>}
        body="Votes, plays and likes from people who live near you decide Song and Artist of the Day, Week, Month and up to the Year."
        bullets={[
          { title: "A new race every day.", body: "Lose today, win tomorrow. Every day starts fresh." },
          { title: "Live charts.", body: "See where you stand in Harlem, Uptown and Downtown while the race is running." },
          { title: "No playlist editors, no paid placement.", body: "The only way up is your neighbors saying so." },
        ]}
        link={{ label: "How awards work", href: helpLink("awards") }}
        shot="voteTap"
        backShot="charts"
        halo="#1d3aa8"
        chips={[
          { title: "+1 vote", note: "from Uptown Harlem", color: "#59d38c", place: "bl" },
        ]}
      />
      </Scene>

      <Scene words="right" glow="#1b5a3a">
      <FeatureRow
        id="get-paid"
        num="02"
        eyebrow="Get paid four ways"
        title={<>Every listener <span className="u-serif">can pay you.</span></>}
        body="You see each one on your Earnings screen and cash out to your bank."
        bullets={[
          { title: "Supporters.", body: "15% of their listening goes to you." },
          { title: "Unis Plus.", body: "Supporters on Plus, and plays." },
          { title: "Song sales.", body: "You keep the price minus the fee." },
          { title: "Invites.", body: "10% of who you brought in." },
        ]}
        link={{ label: "See how you get paid", href: "/revenue" }}
        secondaryLink={{ label: "See the math", href: "/math" }}
        screen="earnings"
        halo="#1b5a3a"
        chips={[
          { title: "New supporter", note: "15% of their listening is yours", color: "#c08cf7", place: "tl" },
          { title: "Song sold", note: "You keep the price minus the fee", color: "#59d38c", place: "br" },
        ]}
        reverse
      />
      </Scene>

      <RaceSteps />

      <Scene src="/scenes/125th-st.webp" words="left" focus="70% 50%" glow="#5a1d8a">
      <FeatureRow
        id="know-your-fans"
        num="03"
        eyebrow="Know your fans"
        title={<>Your Day Ones, <span className="u-serif">on your page.</span></>}
        body="The first people to back you show on your page for good, and you can see where your listeners are, neighborhood by neighborhood."
        bullets={[
          { title: "Day Ones, forever.", body: "The people who believed early get the credit on your page." },
          { title: "Neighborhood by neighborhood.", body: "See where you're being played." },
          { title: "Support and Follow", body: "right on your artist page." },
        ]}
        link={{ label: "What your dashboard shows", href: "/dashboard" }}
        shot="artist"
        backShot="dashboard"
        halo="#5a1d8a"
        chips={[
          { title: "You're a Day One", note: "shown on their page for good", color: "#f0cd5c", place: "bl" },
          { title: "Top neighborhood", note: "Uptown Harlem", color: "#93abf2", place: "tr" },
        ]}
      />
      </Scene>

      <Scene src="/scenes/graham-court.webp" words="center" focus="85% 30%" strength={0.6}>
        <TierLadder />
      </Scene>

      {/* ───────── Own it all ───────── */}
      <section id="own-it-all" className={`${CONTAINER} py-20 sm:py-28`}>
        <Reveal as="p" className="u-eyebrow" y={16}>Own it all</Reveal>
        <RevealText className="u-h2 mt-3" delay={0.1}>
          Your music <span className="u-serif">stays yours.</span>
        </RevealText>
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FACTS.map((f, i) => (
            <Reveal key={f.t} className="u-card p-7 sm:p-9" delay={(i % 2) * 0.12} y={40}>
              <span
                className="mb-6 flex h-12 w-12 items-center justify-center rounded-[14px]"
                style={{ background: "var(--unis-glow-soft)", color: "var(--unis-tint)" }}
                aria-hidden
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={f.icon} />
                </svg>
              </span>
              <p className="m-0 text-[clamp(22px,2.2vw,28px)] font-extrabold tracking-[-0.02em]">{f.t}</p>
              <p className="m-0 mt-2 text-[16px] leading-[1.55]" style={{ color: "var(--unis-text-2)" }}>{f.b}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <a className="u-link" href="/sample-agreement.pdf">Read the artist agreement</a>
          <a className="u-link" href="/ownership">Everything about ownership</a>
        </p>
      </section>

      {/* ───────── FAQ ───────── */}
      <FaqList
        id="questions"
        eyebrow="Before you sign up"
        headline="Questions, answered."
        items={[
          {
            question: "Do I need an invite code?",
            answer: (
              <>
                Yes. Anyone on Unis can share theirs, or look for the Unis poster in Harlem shops. You enter it first thing when you
                sign up on <a className="u-link" href={UNIS_LINKS.signup}>unismusic.com</a>.
              </>
            ),
          },
          {
            question: "When does my song go live?",
            answer: `Sign up today and attach your debut song. It goes live the morning of ${launchLabel()}, ready for the neighborhood's first votes.`,
          },
          {
            question: "Who decides who wins?",
            answer:
              "Votes, plays and likes from people who live near you decide Song and Artist of the Day, Week, Month and up to the Year. No playlist editors, no paid placement.",
          },
          {
            question: "How do I get paid?",
            answer: (
              <>
                Four ways: your supporters&rsquo; listening, Unis Plus, song sales and the people you invite. You cash
                out to your bank. <a className="u-link" href="/revenue">See how you get paid.</a>
              </>
            ),
          },
          {
            question: "Can I keep my music on other platforms?",
            answer:
              "Yes. Unis is non-exclusive and never takes ownership of your music. Keep using any distributor and any other platform, and leave whenever you want.",
          },
        ]}
      />

      {/* ───────── Closing band ───────── */}
      <section className="relative overflow-hidden rounded-t-[clamp(28px,4vw,56px)] bg-brand-electric">
        <img src="/videos/hero-artists.jpg" alt="" aria-hidden loading="lazy" className="u-band-person" />
        <div className={`${CONTAINER} relative z-[1] grid grid-cols-1 items-end gap-10 py-24 sm:py-32 md:grid-cols-[1.4fr_1fr]`}>
          <RevealText className="m-0 text-[clamp(48px,7.6vw,112px)] font-black leading-[0.9] tracking-[-0.055em]" stagger={0.08}>
            Be in Harlem&rsquo;s <span className="u-serif" style={{ color: "#fff" }}>first race.</span>
          </RevealText>
          <Reveal delay={0.35}>
            <p className="m-0 mb-6 max-w-[40ch] text-[18px] text-white/90">
              <BeforeLaunch>Sign up today and attach your debut song. It goes live the morning of {launchLabel()}.</BeforeLaunch>
              <AfterLaunch>Sign up and attach your song. Today&rsquo;s race is already running.</AfterLaunch>
            </p>
            <LaunchCountdown className="mb-7" />
            <a
              href={UNIS_LINKS.signup}
              className="inline-flex h-[52px] items-center rounded-full bg-white px-7 text-[16px] font-bold text-bg-deep transition-transform hover:-translate-y-0.5"
            >
              Sign up as an artist
            </a>
          </Reveal>
        </div>
        <p
          aria-hidden
          className="pointer-events-none absolute -bottom-[0.2em] left-0 m-0 whitespace-nowrap text-[clamp(120px,20vw,320px)] font-black leading-none tracking-[-0.06em] text-white/[0.08]"
        >
          Where music lives.
        </p>
      </section>
    </SubPageShell>
  );
}
