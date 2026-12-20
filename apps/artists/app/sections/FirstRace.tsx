import { AfterLaunch, BeforeLaunch, CONTAINER, LaunchCountdown, launchLabel, UNIS_LINKS } from "@unis/ui";

/**
 * "Harlem votes for the first time" band under the jump bands (Dec 20 2026).
 * Pulsing rings around the launch date on one side, the live countdown on the
 * other. On launch day the countdown hides itself and the copy flips.
 */
export function FirstRace() {
  const [month, day] = launchLabel().split(" ");

  return (
    <section className={`${CONTAINER} py-20 sm:py-28`} aria-label="Harlem's first race">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-16">
        <div className="h-race-art" aria-hidden>
          <div className="h-rings">
            <span />
            <span />
            <span />
          </div>
          <p className="absolute left-6 top-6 m-0 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em]">
            <span className="u-dot" />
            Race 001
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

        <div className="min-w-0">
          <p className="u-eyebrow">The first race</p>
          <h2 className="u-h2 mt-3">
            <BeforeLaunch>
              Harlem votes <span className="u-serif">for the first time.</span>
            </BeforeLaunch>
            <AfterLaunch>
              Harlem is <span className="u-serif">voting now.</span>
            </AfterLaunch>
          </h2>
          <p className="u-lede mt-4 max-w-[500px]">
            <BeforeLaunch>
              Sign up today and attach your debut song. It goes live the morning of {launchLabel()}, ready for the
              neighborhood&rsquo;s first votes.
            </BeforeLaunch>
            <AfterLaunch>Sign up and attach your song. Today&rsquo;s race is already running.</AfterLaunch>
          </p>
          <LaunchCountdown className="mt-7" />
          <div className="mt-8">
            <a className="u-btn" href={UNIS_LINKS.signup}>
              <BeforeLaunch>Get in the first race</BeforeLaunch>
              <AfterLaunch>Sign up as an artist</AfterLaunch>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
