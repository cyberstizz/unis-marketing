import {
  AfterLaunch,
  BeforeLaunch,
  CONTAINER,
  FaqGrid,
  GET_CODE_HREF,
  HAVE_CODE_HREF,
  HeroPhones,
  LaunchCountdown,
  LaunchPill,
  ModuleRow,
  PhotoBand,
  SubPageShell,
  UNIS_LINKS,
} from "@unis/ui";
import { HARLEM_PHOTOS, HARLEM_SHOPS, LISTENER_SHELL, PAGE_CODE } from "./site-config";

/**
 * Listeners home, where the Harlem YouTube ad lands (Dec 2026, canvas "Unis
 * marketing sites redesign"). It opens on the ad's own question, counts down
 * to January 1, shows real app screens, and never leaves a visitor stuck at
 * the invite-code wall: every Sign up opens the code sheet (#get-code).
 */
export default function ListenersHome() {
  const shopNames = HARLEM_SHOPS.map((s) => s.name);
  const shopLine =
    shopNames.length > 0
      ? `Look for the Unis poster at ${shopNames.length === 1 ? shopNames[0] : `${shopNames.slice(0, -1).join(", ")} and ${shopNames[shopNames.length - 1]}`}.`
      : "Look for the Unis poster in Harlem shops.";

  return (
    <SubPageShell {...LISTENER_SHELL} hidePowerBand>
      <section className={`${CONTAINER} pb-16 pt-8 sm:pb-20 sm:pt-12`}>
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-12">
          <div className="min-w-0 flex-1">
            <LaunchPill />
            <h1 className="u-h1 mt-5">
              Who&rsquo;s the best in <span className="u-serif">Harlem?</span>
            </h1>
            <p className="u-lede mt-5 max-w-[520px]">
              On Unis, the people who live here decide. Local artists, voted on by their neighbors, every single day.
            </p>
            <LaunchCountdown className="mt-7" />
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <BeforeLaunch>
                <a className="u-btn" href={GET_CODE_HREF}>Get my code</a>
                <a className="u-ghost" href={HAVE_CODE_HREF}>I have a code</a>
              </BeforeLaunch>
              <AfterLaunch>
                <a className="u-btn" href={UNIS_LINKS.app}>Open Unis</a>
                <a className="u-ghost" href={GET_CODE_HREF}>New here? Get my code</a>
              </AfterLaunch>
            </div>
            <p className="mt-5 text-center text-[15px] sm:text-left">
              <a className="u-link" href={UNIS_LINKS.waitlist}>Not in Harlem? Join the waitlist</a>
            </p>
          </div>
          <div className="flex w-full flex-1 justify-center lg:w-auto">
            <HeroPhones front="vote" back="charts" />
          </div>
        </div>
      </section>

      <PhotoBand photos={HARLEM_PHOTOS} caption="Shot in Harlem. Built for Harlem." />

      <div id="how-it-works">
        <ModuleRow
          eyebrow="Rep your neighborhood"
          title="Your block has a sound."
          body="Uptown and Downtown Harlem each have their own charts, live all day. What your neighbors play and vote for is what rises, from Song of the Day up to Song of the Year."
          link={{ label: "How voting works", href: `${UNIS_LINKS.help}#voting` }}
          screen="charts"
        />
        <ModuleRow
          eyebrow="Back an artist"
          title="Pick the one you believe in."
          body="Choose one artist to support. Part of what Unis earns from your listening goes to them every month, and early supporters show on their page for good."
          link={{ label: "How supporting works", href: `${UNIS_LINKS.help}#supporter` }}
          screen="artist"
          reverse
        />
        <ModuleRow
          eyebrow="Bring your people"
          title="Your code gets your friends in."
          body="Everyone on Unis gets an invite code to share. When the people you bring in listen, a slice of what Unis earns from them comes to you."
          link={{ label: "How invites work", href: `${UNIS_LINKS.help}#referrals` }}
          screen="invite"
        />
      </div>

      <section id="getting-in" className={`${CONTAINER} pb-16 pt-6 sm:pb-20`}>
        <div className="u-card flex flex-col gap-10 p-6 sm:p-10 md:flex-row md:items-center">
          <div className="min-w-0 flex-1">
            <h2 className="m-0 text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[40px]">
              Unis is invite-only. <span className="u-serif">Here&rsquo;s how in.</span>
            </h2>
            <p className="u-lede mt-4">Every account is a real neighbor. That&rsquo;s what makes a Harlem vote mean something.</p>
            <a className="u-btn mt-6" href={GET_CODE_HREF}>Get my code</a>
          </div>
          <ol className="m-0 flex min-w-0 flex-1 list-none flex-col gap-4 p-0">
            <Step n={1} title="A neighbor's code." text="Anyone on Unis has one to share." />
            <Step n={2} title="A Harlem shop." text={shopLine} />
            {PAGE_CODE && <Step n={3} title="Right here." text="This page has its own code for Harlem." highlight />}
          </ol>
        </div>
      </section>

      <FaqGrid
        items={[
          { q: "When does Unis open?", a: "January 1 in Harlem. Sign up now and your account is ready that morning." },
          { q: "Is it free?", a: "Yes. Unis Plus is optional, $4.99 a month, with no ads." },
          { q: "Do I have to live in Harlem?", a: "To vote in Harlem, yes. Everyone else can join the waitlist and listen." },
          { q: "Why do I need a code?", a: "So every account is a real neighbor. Each vote also needs a verified phone number." },
        ]}
      />
    </SubPageShell>
  );
}

function Step({ n, title, text, highlight = false }: { n: number; title: string; text: string; highlight?: boolean }) {
  return (
    <li className="flex gap-3.5">
      <span
        className="tn flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full text-[15px] font-bold"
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
