import type { ComponentType, CSSProperties } from "react";

/**
 * Real Unis app screens for the marketing sites (Dec 2026).
 *
 * Each screen is a 300×620 copy of a signed-off app design (Vote tab, Charts,
 * artist page, Earnings, your invite code), drawn in code with the app's own
 * look, so it stays sharp, loads fast and follows --unis-primary. Names and
 * numbers are demo data. Styles: styles/app-look.css (.us-*).
 *
 * <PhoneFrame screen="vote" width={250} /> scales the screen to 250px wide.
 */

export type AppScreen = "vote" | "charts" | "artist" | "earnings" | "invite";

const LABELS: Record<AppScreen, string> = {
  vote: "The Unis Vote tab: Artist of the Day in Uptown Harlem, with the people in the race",
  charts: "Unis charts in Harlem: today's Song of the Day race, live",
  artist: "An artist's page on Unis, with Support, Follow and their Day Ones",
  earnings: "An artist's Earnings screen on Unis, split into four sources",
  invite: "Your invite code on Unis, with a scannable code to share",
};

const grad = (a: string, b: string) => `linear-gradient(140deg, ${a}, ${b})`;

function Nav({ on }: { on: string }) {
  return (
    <div className="us__nav" aria-hidden>
      {["Home", "Feed", "Vote", "Search", "Library"].map((l) => (
        <span key={l} className={l === on ? "us__navitem us__navitem--on" : "us__navitem"}>
          <span />
          {l}
        </span>
      ))}
    </div>
  );
}

function Top() {
  return (
    <div className="us__top">
      <span className="us__menu">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
          <path d="M4 8h16M4 16h10" />
        </svg>
        <img src="/unis-wordmark.svg" alt="" />
      </span>
      <span className="us__round" />
    </div>
  );
}

function VoteScreen() {
  const rows = [
    ["Lenox Kid", "LK", "Downtown · 830 pts", grad("#f6a36b", "#d9365d")],
    ["Malia Rose", "MR", "Harlem · 760 pts", grad("#c08cf7", "#5a2bb8")],
    ["Big Sav", "BS", "Uptown · 690 pts", grad("#6fd0ff", "#2457c9")],
    ["Ty Marcel", "TM", "Downtown · 620 pts", grad("#9be38a", "#1f7a4a")],
  ];
  return (
    <div className="us">
      <Top />
      <div className="us__head">
        <p className="us__title">Vote</p>
        <p className="us__place">in Uptown Harlem</p>
      </div>
      <div className="us__race">
        <div>
          <p className="us__meta" style={{ fontWeight: 600 }}>Uptown Harlem · Rap</p>
          <p className="us__racename">
            Artist <span className="us__serif">of the Day</span>
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p className="us__meta">Closes in</p>
          <p className="tn" style={{ fontSize: 15, fontWeight: 700, marginTop: 1 }}>5h 27m</p>
        </div>
      </div>
      <div className="us__bar"><span /></div>
      <div className="us__lead">
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div className="us__bigav" style={{ width: 62, height: 62, border: 0, fontSize: 19 }}>NR</div>
          <div>
            <span className="us__badge">#1 now</span>
            <p style={{ marginTop: 4, fontSize: 17, fontWeight: 800 }}>Nova Reign</p>
            <p className="us__meta" style={{ marginTop: 2, fontSize: 11 }}>900 pts · leads by 70</p>
          </div>
        </div>
        <div className="us__cta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          Vote for Nova Reign
        </div>
      </div>
      <div className="us__list">
        {rows.map(([name, ini, meta, bg], i) => (
          <div className="us__row" key={name}>
            <span className="us__rank">{i + 2}</span>
            <span className="us__av" style={{ background: bg }}>{ini}</span>
            <span className="us__grow">
              <span className="us__name">{name}</span>
              <span className="us__sub">{meta}</span>
            </span>
            <span className="us__vote">Vote</span>
          </div>
        ))}
      </div>
      <Nav on="Vote" />
    </div>
  );
}

function ChartsScreen() {
  const songs = [
    ["Lenox After Dark", "Kay Monroe", "412", grad("#f6a36b", "#d9365d")],
    ["Sugar Hill Summer", "Dre Vaughn", "396", grad("#6fd0ff", "#2457c9")],
    ["125th & Late", "Sol Rivers", "371", grad("#c08cf7", "#5a2bb8")],
    ["Brownstone Steps", "Nia Lowe", "344", grad("#ffd36e", "#c46b0a")],
    ["Convent Ave", "KT Banks", "318", grad("#9be38a", "#1f7a4a")],
  ];
  return (
    <div className="us">
      <div style={{ height: 46 }} />
      <div className="us__head" style={{ paddingTop: 4 }}>
        <p className="us__title">Charts</p>
        <p className="us__place">in Harlem</p>
      </div>
      <div className="us__chips">
        <span className="us__chip us__chip--on">Harlem</span>
        <span className="us__chip">Uptown</span>
        <span className="us__chip">Downtown</span>
      </div>
      <div className="us__tabs">
        <span className="us__tab us__tab--on">
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--unis-live)" }} />
          Live
        </span>
        <span className="us__tab">Winners</span>
      </div>
      <div style={{ padding: "14px 16px 0", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <p style={{ fontSize: 15, fontWeight: 800 }}>
          Song <span className="us__serif">of the Day</span>
        </p>
        <p className="us__meta">Rap · closes midnight</p>
      </div>
      <div className="us__list">
        {songs.map(([song, artist, pts, art], i) => (
          <div className={i === 0 ? "us__row us__row--top" : "us__row"} key={song}>
            <span className="us__rank" style={{ fontWeight: 800 }}>{i + 1}</span>
            <span className="us__art" style={{ background: art }} />
            <span className="us__grow">
              <span className="us__name">{song}</span>
              <span className="us__sub">{artist}</span>
            </span>
            <span className="us__pts">
              {pts}
              <span className="us__sub" style={{ fontSize: 9.5, fontWeight: 400 }}>pts</span>
            </span>
          </div>
        ))}
      </div>
      <Nav on="Home" />
    </div>
  );
}

function ArtistScreen() {
  return (
    <div className="us">
      <div className="us__cover" />
      <div style={{ marginTop: -50, padding: "0 16px" }}>
        <div className="us__bigav">NR</div>
        <p style={{ marginTop: 10, fontSize: 26, lineHeight: 1, fontWeight: 800, letterSpacing: "-0.02em" }}>Nova Reign</p>
        <p className="us__serif" style={{ marginTop: 5, fontSize: 18 }}>Uptown Harlem · Rap</p>
        <div className="us__btnrow">
          <span className="us__btn us__btn--primary">Support</span>
          <span className="us__btn us__btn--line">Follow</span>
          <span className="us__play">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
        </div>
      </div>
      <div className="us__panel">
        <div className="us__stack">
          <span style={{ background: grad("#6fd0ff", "#2457c9") }} />
          <span style={{ background: grad("#ffd36e", "#c46b0a") }} />
          <span style={{ background: grad("#9be38a", "#1f7a4a") }} />
        </div>
        <p style={{ fontSize: 11.5, lineHeight: 1.35, color: "var(--unis-text-2)" }}>
          <strong style={{ color: "var(--unis-text)" }}>Day Ones</strong>
          <br />
          Her first supporters, shown forever.
        </p>
      </div>
      <p style={{ margin: "16px 16px 6px", fontSize: 13, fontWeight: 800 }}>Songs</p>
      <div className="us__list" style={{ paddingTop: 0 }}>
        <div className="us__row">
          <span className="us__art" style={{ background: grad("#6fd0ff", "#2457c9") }} />
          <span className="us__grow">
            <span className="us__name">Sugar Hill Summer</span>
            <span className="us__sub">Rap · 3:12</span>
          </span>
          <span style={{ fontSize: 10, fontWeight: 700, color: "var(--unis-gold)" }}>Song of the Day</span>
        </div>
        <div className="us__row">
          <span className="us__art" style={{ background: grad("#f6a36b", "#d9365d") }} />
          <span className="us__grow">
            <span className="us__name">Lenox After Dark</span>
            <span className="us__sub">Rap · 2:48</span>
          </span>
        </div>
      </div>
      <Nav on="Home" />
    </div>
  );
}

function EarningsScreen() {
  const rows = [
    ["Unis Plus", "Supporters on Plus, and plays", "$27.00", 61.4, "var(--unis-tint)"],
    ["Supporters", "15% of their listening", "$9.00", 20.5, "var(--unis-gold)"],
    ["Song sales", "You keep the price minus the fee", "$6.50", 14.8, "var(--unis-live)"],
    ["Invites", "10% of who you brought in", "$1.50", 3.4, "var(--unis-text-2)"],
  ] as const;
  return (
    <div className="us">
      <div style={{ height: 46 }} />
      <div className="us__head" style={{ paddingTop: 4 }}>
        <p className="us__title">Earnings</p>
        <p className="us__place">this month</p>
      </div>
      <div className="us__money">
        <p className="us__meta" style={{ fontSize: 11 }}>So far this month</p>
        <p className="us__total">$44.00</p>
        <div className="us__split">
          {rows.map(([label, , , pct, color]) => (
            <span key={label} style={{ width: `${pct}%`, background: color }} />
          ))}
        </div>
      </div>
      <div className="us__list" style={{ paddingTop: 10 }}>
        {rows.map(([label, note, amount, , color]) => (
          <div className="us__row" key={label} style={{ padding: "10px 11px", gap: 10 }}>
            <span className="us__swatch" style={{ background: color }} />
            <span className="us__grow">
              <span className="us__name">{label}</span>
              <span className="us__sub">{note}</span>
            </span>
            <span className="us__amount">{amount}</span>
          </div>
        ))}
      </div>
      <div className="us__cta" style={{ margin: "12px 12px 0", height: 42, borderRadius: 21 }}>Cash out</div>
      <p className="us__meta" style={{ marginTop: 8, textAlign: "center" }}>Paid to your bank through Stripe.</p>
      <Nav on="Library" />
    </div>
  );
}

function InviteScreen() {
  const bits = "110101011010100111101001010110111011";
  return (
    <div className="us">
      <p className="us__ghosttext">
        Harlem decides
        <br />
        what plays next.
      </p>
      <div className="us__dim" />
      <div className="us__sheet">
        <div className="us__grab" />
        <p className="us__serif" style={{ fontSize: 17 }}>Your invite code</p>
        <p style={{ fontSize: 18, lineHeight: 1.25, fontWeight: 700, letterSpacing: "-0.02em" }}>Here&rsquo;s your code, @kaybeats.</p>
        <div className="us__codebox">
          <p className="us__code">KAYB24</p>
          <div className="us__qr">
            {bits.split("").map((b, i) => (
              <span key={i} style={{ background: b === "1" ? "#07090f" : "#ffffff" }} />
            ))}
          </div>
          <p className="us__meta" style={{ textAlign: "center" }}>A friend can scan this, or join at unismusic.com/join/KAYB24</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
          <span className="us__btn us__btn--primary" style={{ fontSize: 12.5 }}>Share my invite</span>
          <span className="us__btn us__btn--line" style={{ fontSize: 12.5 }}>Copy link</span>
        </div>
      </div>
    </div>
  );
}

const SCREENS: Record<AppScreen, ComponentType> = {
  vote: VoteScreen,
  charts: ChartsScreen,
  artist: ArtistScreen,
  earnings: EarningsScreen,
  invite: InviteScreen,
};

type PhoneFrameProps = {
  screen: AppScreen;
  /** Width of the screen inside the frame, in px. The 300px design scales to it. */
  width?: number;
  glow?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function PhoneFrame({ screen, width = 300, glow = false, className, style }: PhoneFrameProps) {
  const Screen = SCREENS[screen];
  return (
    <div
      role="img"
      aria-label={LABELS[screen]}
      className={["u-phone", glow ? "u-phone--glow" : "", className ?? ""].join(" ").trim()}
      style={{ ["--s" as string]: String(width / 300), ...style }}
    >
      <div className="u-phone__clip">
        <div className="u-phone__scale" aria-hidden>
          <Screen />
        </div>
      </div>
    </div>
  );
}
