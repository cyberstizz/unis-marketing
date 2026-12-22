import {
  AfterLaunch,
  BeforeLaunch,
  CONTAINER,
  FaqList,
  helpLink,
  HeroPhones,
  launchLabel,
  LaunchCountdown,
  PhotoBand,
  PillarMarquee,
  Reveal,
  RevealText,
  Scene,
  ShotPhones,
  SubPageShell,
  UNIS_LINKS,
} from "@unis/ui";
import { HARLEM_PHOTOS, HARLEM_SHOPS, HERO_MEDIA, LISTENER_SHELL } from "./site-config";
import { HeroBackdrop } from "./sections/HeroBackdrop";
import { FirstVote } from "./sections/FirstVote";
import { FeatureRow } from "./sections/FeatureRow";
import { VoteSteps } from "./sections/VoteSteps";
import "./sections/home.css";

/**
 * Listeners home (Dec 20 2026 rebuild), the sibling of the artists home and
 * where the Harlem YouTube ad lands. Same running order as artists.spotify.com:
 * full-screen video hero → jump bands → launch moment → the real app → feature
 * modules → how a winner is picked → more on Unis → getting in → FAQ →
 * closing band. Every Sign up goes straight to unismusic.com. Headlines drop
 * in word by word and the rest rises in on scroll (Reveal, RevealText).
 */

const MORE = [
  {
    title: "Shuffle that's actually random.",
    body: "Every order of your queue is equally likely. No artist is favored, and nothing gets added that you didn't pick.",
    href: "/features#shuffle",
    link: "Watch it shuffle",
    color: "#93abf2",
  },
  {
    title: "Playlists that belong to the block.",
    body: "Anyone can suggest a song to a community playlist, and the neighborhood votes on what stays.",
    href: "/features#playlists",
    link: "How playlists work",
    color: "#c08cf7",
  },
  {
    title: "Buy a song straight from the artist.",
    body: "The artist sets the price, from $0.94. You pay the listed price and nothing on top.",
    href: "/features#selling",
    link: "How selling works",
    color: "#59d38c",
  },
  {
    title: "Free, with Plus if you want it.",
    body: "Unis is free. Unis Plus is optional, $4.99 a month, with no ads.",
    href: helpLink("plus-what"),
    link: "What Plus adds",
    color: "#f0cd5c",
  },
];

function HeroCopy() {
  return (
    <div className="min-w-0 flex-1">
      <Reveal as="p" className="u-pill" y={16}>
        <span className="u-dot" aria-hidden />
        <BeforeLaunch>Opening in Harlem on {launchLabel()}</BeforeLaunch>
        <AfterLaunch>Open now in Harlem</AfterLaunch>
      </Reveal>
      <RevealText as="h1" className="u-h1 mt-5" delay={0.15} stagger={0.07}>
        Who&rsquo;s the best <span className="u-serif block">in Harlem?</span>
      </RevealText>
      <Reveal as="p" className="u-lede mt-5 max-w-[520px]" delay={0.45}>
        On Unis, the people who live here decide. Local artists, voted on by their neighbors, every single day.
      </Reveal>
      <Reveal className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap" delay={0.6}>
        <a className="u-btn" href={UNIS_LINKS.signup}>
          <BeforeLaunch>Sign up</BeforeLaunch>
          <AfterLaunch>Open Unis</AfterLaunch>
        </a>
        <a className="u-ghost" href="#how-it-works">How it works</a>
      </Reveal>
      <Reveal as="p" className="mt-5 text-[15px]" style={{ color: "var(--unis-text-3)" }} delay={0.75}>
        Not in Harlem? <a className="u-link" href={UNIS_LINKS.waitlist}>Join the waitlist.</a>
      </Reveal>
    </div>
  );
}

export default function ListenersHome() {
  const hasMedia = Boolean(HERO_MEDIA.video || HERO_MEDIA.poster);
  const shopNames = HARLEM_SHOPS.map((s) => s.name);
  const shopLine =
    shopNames.length > 0
      ? `Look for the Unis poster at ${shopNames.length === 1 ? shopNames[0] : `${shopNames.slice(0, -1).join(", ")} and ${shopNames[shopNames.length - 1]}`}.`
      : "Look for the Unis poster in Harlem shops.";

  return (
    <SubPageShell {...LISTENER_SHELL} hidePowerBand flushTop={hasMedia}>
      {/* ───────── Hero ───────── */}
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
              <HeroPhones front="vote" back="charts" />
            </div>
          </div>
        </section>
      )}

      {/* ───────── Moving jump bands ───────── */}
      <PillarMarquee
        rows={[
          { label: "Rep your neighborhood", href: "#how-it-works", style: "solid-white", direction: "left" },
          { label: "Back an artist", href: "#back-an-artist", style: "outline-blue", direction: "right" },
          { label: "Bring your people", href: "#bring-your-people", style: "solid-blue", direction: "left" },
          { label: "Get in", href: "#getting-in", style: "outline-blue", direction: "right" },
        ]}
      />

      {/* ───────── Launch moment ───────── */}
      <Scene src="/scenes/graham-court.webp" words="right" focus="50% 55%" glow="#1d3aa8" strength={0.9}>
        <FirstVote />
      </Scene>

      {/* ───────── Your own Harlem photos (shows once HARLEM_PHOTOS has any) ───────── */}
      <PhotoBand photos={HARLEM_PHOTOS} caption="Shot in Harlem. Built for Harlem." />

      {/* ───────── The real app ───────── */}
      <section className={`${CONTAINER} pb-6 pt-24 sm:pt-32`} aria-label="The real app">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1fr_1.1fr]">
          <div>
            <Reveal as="p" className="u-eyebrow" y={16}>The real app</Reveal>
            <RevealText className="u-h2 mt-3" delay={0.1}>
              This is what <span className="u-serif">Harlem</span> will use.
            </RevealText>
            <Reveal as="p" className="u-lede mt-4 max-w-[460px]" delay={0.3}>
              Every screen on this page is the Unis app: the vote, the charts, the artists on your block and the code
              that brings your friends in.
            </Reveal>
          </div>
          <Reveal y={60} scale delay={0.15}>
            <ShotPhones front="feed" back="vote" />
          </Reveal>
        </div>
      </section>

      {/* ───────── Feature modules ───────── */}
      <Scene src="/scenes/viaduct.webp" words="left" focus="50% 60%">
      <FeatureRow
        id="how-it-works"
        num="01"
        eyebrow="Rep your neighborhood"
        title={<>Your block <span className="u-serif">has a sound.</span></>}
        body="Uptown and Downtown Harlem each have their own charts, live all day. What your neighbors play and vote for is what rises, from Song of the Day up to Song of the Year."
        bullets={[
          { title: "Charts for your part of Harlem.", body: "Uptown, Downtown and all of Harlem, live all day." },
          { title: "Your vote counts where you live.", body: "One artist vote and one song vote per genre each period, phone-verified." },
          { title: "Nobody can pay to rank or win.", body: "The only paid spots on Unis are labeled ad slots." },
        ]}
        link={{ label: "How voting works", href: helpLink("voting") }}
        shot="voteTap"
        backShot="charts"
        halo="#1d3aa8"
        chips={[{ title: "+1 vote", note: "Uptown Harlem · Song of the Day", color: "#59d38c", place: "bl" }]}
      />
      </Scene>

      <Scene words="right" glow="#5a1d8a">
      <FeatureRow
        id="back-an-artist"
        num="02"
        eyebrow="Back an artist"
        title={<>Pick the one <span className="u-serif">you believe in.</span></>}
        body="Choose one artist to support. Part of what Unis earns from your listening goes to them every month, and early supporters show on their page for good."
        bullets={[
          { title: "It costs you nothing.", body: "Your listening is the support." },
          { title: "15% of your monthly share", body: "of what Unis earns goes to the artist you back, plus 5 points on their score the day you start." },
          { title: "Straight to their inbox.", body: "Supporters' messages land in the artist's inbox, not their requests." },
          { title: "Switch on the 1st.", body: "Change artists any time; the switch waits until the 1st so their month holds." },
        ]}
        link={{ label: "How supporting works", href: helpLink("supporter") }}
        secondaryLink={{ label: "Backing vs. a showcase", href: "/features#backing" }}
        shot="artist"
        halo="#5a1d8a"
        chips={[
          { title: "You're a Day One", note: "shown on their page for good", color: "#f0cd5c", place: "tl" },
          { title: "Message delivered", note: "straight to the artist's inbox", color: "#93abf2", place: "br" },
        ]}
        reverse
      />
      </Scene>

      <VoteSteps />

      <Scene src="/scenes/125th-st.webp" words="left" focus="70% 50%" glow="#1b5a3a">
      <FeatureRow
        id="bring-your-people"
        num="03"
        eyebrow="Bring your people"
        title={<>Your code gets <span className="u-serif">your friends in.</span></>}
        body="Everyone on Unis gets an invite code to share. When the people you bring in listen, a slice of what Unis earns from them comes to you."
        bullets={[
          { title: "Every account gets a code.", body: "Share it by link or let a friend scan it." },
          { title: "Your friends' listening pays you.", body: "A slice of what Unis earns from the people you bring in." },
          { title: "Real neighbors only.", body: "Invites keep every Harlem vote a real person's." },
        ]}
        link={{ label: "How invites work", href: helpLink("referrals") }}
        screen="invite"
        halo="#1b5a3a"
        chips={[{ title: "Your friend joined", note: "with your invite code", color: "#59d38c", place: "tr" }]}
      />
      </Scene>

      {/* ───────── More on Unis ───────── */}
      <section className={`${CONTAINER} py-20 sm:py-28`} aria-label="More on Unis">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal as="p" className="u-eyebrow" y={16}>More on Unis</Reveal>
            <RevealText className="u-h2 mt-3" delay={0.1}>
              Built different, <span className="u-serif">on purpose.</span>
            </RevealText>
          </div>
          <Reveal y={16} delay={0.3}>
            <a className="u-link text-[15px]" href="/features">See every feature</a>
          </Reveal>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {MORE.map((m, i) => (
            <Reveal key={m.title} y={40} delay={(i % 2) * 0.12}>
              <a
                href={m.href}
                className="u-card group flex h-full flex-col justify-between gap-10 p-7 no-underline transition-transform duration-500 hover:-translate-y-1 sm:p-9"
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: m.color, boxShadow: `0 0 0 6px ${m.color}26` }}
                  aria-hidden
                />
                <span>
                  <span className="block text-[clamp(22px,2.2vw,28px)] font-extrabold leading-[1.1] tracking-[-0.02em]">
                    {m.title}
                  </span>
                  <span className="mt-3 block text-[16px] leading-[1.55]" style={{ color: "var(--unis-text-2)" }}>
                    {m.body}
                  </span>
                  <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold" style={{ color: "var(--unis-tint)" }}>
                    {m.link}
                    <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Getting in ───────── */}
      <Scene src="/scenes/graham-court.webp" words="center" focus="85% 30%" strength={0.7}>
      <section id="getting-in" className={`${CONTAINER} pb-20 sm:pb-28`}>
        <Reveal className="u-card flex flex-col gap-10 p-7 sm:p-12 md:flex-row md:items-center" y={40}>
          <div className="min-w-0 flex-1">
            <p className="u-eyebrow">Getting in</p>
            <RevealText className="u-h2 mt-3" delay={0.15}>
              Unis is invite-only. <span className="u-serif">Here&rsquo;s how in.</span>
            </RevealText>
            <p className="u-lede mt-4">Every account is a real neighbor. That&rsquo;s what makes a Harlem vote mean something.</p>
            <a className="u-btn mt-7" href={UNIS_LINKS.signup}>Sign up</a>
          </div>
          <ol className="m-0 flex min-w-0 flex-1 list-none flex-col gap-5 p-0">
            <Step n={1} title="Get a code from a neighbor." text="Anyone on Unis has one to share." />
            <Step n={2} title="Or find one in a Harlem shop." text={shopLine} />
            <Step n={3} title="Sign up on unismusic.com." text="Enter your code there and your account is ready." highlight />
          </ol>
        </Reveal>
      </section>
      </Scene>

      {/* ───────── FAQ ───────── */}
      <FaqList
        id="questions"
        eyebrow="Before you sign up"
        headline="Questions, answered."
        items={[
          {
            question: "When does Unis open?",
            answer: `${launchLabel()} in Harlem. Sign up now and your account is ready that morning.`,
          },
          { question: "Is it free?", answer: "Yes. Unis Plus is optional, $4.99 a month, with no ads." },
          {
            question: "Do I have to live in Harlem?",
            answer: "To vote in Harlem, yes. Everyone else can join the waitlist and listen.",
          },
          {
            question: "Why do I need a code?",
            answer: "So every account is a real neighbor. Each vote also needs a verified phone number.",
          },
          {
            question: "Where do I enter my code?",
            answer: (
              <>
                When you sign up on <a className="u-link" href={UNIS_LINKS.signup}>unismusic.com</a>.
              </>
            ),
          },
        ]}
      />

      {/* ───────── Closing band ───────── */}
      <section className="relative overflow-hidden rounded-t-[clamp(28px,4vw,56px)] bg-brand-electric">
        <img src="/videos/hero-listeners.jpg" alt="" aria-hidden loading="lazy" className="u-band-person" />
        <div className={`${CONTAINER} relative z-[1] grid grid-cols-1 items-end gap-10 py-24 sm:py-32 md:grid-cols-[1.4fr_1fr]`}>
          <RevealText className="m-0 text-[clamp(48px,7.6vw,112px)] font-black leading-[0.9] tracking-[-0.055em]" stagger={0.08}>
            Harlem decides. <span className="u-serif" style={{ color: "#fff" }}>Be one of them.</span>
          </RevealText>
          <Reveal delay={0.35}>
            <p className="m-0 mb-6 max-w-[40ch] text-[18px] text-white/90">
              <BeforeLaunch>Sign up now and your account is ready the morning of {launchLabel()}.</BeforeLaunch>
              <AfterLaunch>Today&rsquo;s races are already running. Sign up and cast your first vote.</AfterLaunch>
            </p>
            <LaunchCountdown className="mb-7" />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={UNIS_LINKS.signup}
                className="inline-flex h-[52px] items-center rounded-full bg-white px-7 text-[16px] font-bold text-bg-deep transition-transform hover:-translate-y-0.5"
              >
                Sign up
              </a>
              <a href={UNIS_LINKS.waitlist} className="text-[15px] font-semibold text-white underline underline-offset-4">
                Not in Harlem? Join the waitlist
              </a>
            </div>
          </Reveal>
        </div>
        <p
          aria-hidden
          className="pointer-events-none absolute -bottom-[0.2em] left-0 m-0 whitespace-nowrap text-[clamp(120px,20vw,320px)] font-black leading-none tracking-[-0.06em] text-white/[0.08]"
        >
          Where you live.
        </p>
      </section>
    </SubPageShell>
  );
}

function Step({ n, title, text, highlight = false }: { n: number; title: string; text: string; highlight?: boolean }) {
  return (
    <li className="flex gap-4">
      <span
        className="tn flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full text-[15px] font-bold"
        style={
          highlight
            ? { background: "var(--unis-primary)", color: "var(--unis-on-primary)" }
            : { background: "var(--unis-line)", color: "var(--unis-text)" }
        }
      >
        {n}
      </span>
      <span className="text-[17px] leading-[1.5]" style={{ color: "var(--unis-text-2)" }}>
        <strong style={{ color: "var(--unis-text)" }}>{title}</strong> {text}
      </span>
    </li>
  );
}
