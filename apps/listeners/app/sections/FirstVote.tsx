import { AfterLaunch, BeforeLaunch, CONTAINER, LaunchCountdown, launchLabel, Reveal, RevealText, UNIS_LINKS } from "@unis/ui";

/**
 * "Harlem votes for the first time" band under the jump bands (Dec 20 2026),
 * the listener twin of the artists site's FirstRace. Pulsing rings around the
 * launch date, the live countdown beside it. On launch day the countdown hides
 * itself and the copy flips. The date card grows in and the headline drops in
 * word by word on scroll.
 */
export function FirstVote() {
  const [month, day] = launchLabel().split(" ");

  return (
    <section className={`${CONTAINER} py-20 sm:py-28`} aria-label="Harlem's first vote">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-16">
        <Reveal y={50} scale>
          <div className="h-race-art" aria-hidden>
            <div className="h-rings">
              <span />
              <span />
              <span />
            </div>
            <p className="absolute left-6 top-6 m-0 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em]">
              <span className="u-dot" />
              Vote 001
            </p>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="u-serif text-[clamp(28px,3.2vw,46px)]">{month}</span>
              <span className="text-[clamp(90px,13vw,190px)] font-black leading-[0.8] tracking-[-0.06em]">
                {String(day).padStart(2, "0")}
              </span>
              <span className="u-serif text-[clamp(28px,3.2vw,46px)]">Harlem</span>
            </div>
            <p className="absolute bottom-6 right-6 m-0 text-[13px] font-semibold" style={{ color: "var(--unis-text-3)" }}>
              Uptown · Downtown · Harlem
            </p>
          </div>
        </Reveal>

        <div className="min-w-0">
          <Reveal as="p" className="u-eyebrow" y={16}>The first vote</Reveal>
          <BeforeLaunch>
            <RevealText className="u-h2 mt-3" delay={0.1}>
              Harlem picks its first <span className="u-serif">Song of the Day.</span>
            </RevealText>
          </BeforeLaunch>
          <AfterLaunch>
            <RevealText className="u-h2 mt-3" delay={0.1}>
              Harlem is <span className="u-serif">voting now.</span>
            </RevealText>
          </AfterLaunch>
          <Reveal as="p" className="u-lede mt-4 max-w-[500px]" delay={0.3}>
            <BeforeLaunch>
              Unis opens in Harlem on {launchLabel()}. Sign up now and your account is ready that morning, in time for
              the neighborhood&rsquo;s first votes.
            </BeforeLaunch>
            <AfterLaunch>Today&rsquo;s races are already running. Sign up and cast your first vote.</AfterLaunch>
          </Reveal>
          <Reveal delay={0.45}>
            <LaunchCountdown className="mt-7" />
          </Reveal>
          <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" delay={0.55}>
            <a className="u-btn" href={UNIS_LINKS.signup}>
              <BeforeLaunch>Be there for the first vote</BeforeLaunch>
              <AfterLaunch>Sign up and vote</AfterLaunch>
            </a>
            <a className="u-link text-[15px] sm:ml-3" href={UNIS_LINKS.waitlist}>Not in Harlem? Join the waitlist</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
