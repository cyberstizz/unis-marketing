import { ReactNode } from "react";
import { CodeSheet, type Shop } from "./CodeSheet";
import { CookieBanner } from "./CookieBanner";
import { FooterBar } from "./FooterBar";
import { NavBar } from "./NavBar";
import { PowerToThePeople } from "./PowerToThePeople";
import { ScrollProgress } from "./ScrollProgress";
import { SmoothScroll } from "./SmoothScroll";

type FooterLink = { label: string; href: string };
type FooterGroup = { title: string; links: FooterLink[] };
type NavLink = { label: string; href: string };
type Cta = { label: string; href: string };

type SubPageShellProps = {
  site: "artists" | "listeners";
  navLinks: NavLink[];
  footerGroups: FooterGroup[];
  primaryCta: Cta;
  secondaryCta?: Cta;
  crossLink?: Cta;
  children: ReactNode;
  /** If true, the PowerToThePeople banner is hidden on this page. Default false. */
  hidePowerBand?: boolean;
  /**
   * If true, content starts at the very top (under the transparent nav), the
   * way the home heroes are built. Sub-pages leave this off so their first
   * section clears the fixed nav.
   */
  flushTop?: boolean;
  /**
   * Mounts the invite-code sheet, so any link to #get-code or #have-code on
   * this page opens it (Dec 2026). pageCode is the site's own code.
   */
  codeSheet?: { pageCode?: string; shops?: Shop[] };
  /** Cookie banner + consent-gated Google Ads tag (listener site, Dec 2026). */
  cookieBanner?: boolean;
};

/**
 * Shared shell for every page — home and sub-pages (ownership, jurisdictions,
 * revenue, math). Smooth scroll, nav, closing band and footer in one place, so
 * every page behaves the same.
 */
export function SubPageShell({
  site,
  navLinks,
  footerGroups,
  primaryCta,
  secondaryCta,
  crossLink,
  children,
  hidePowerBand = false,
  flushTop = false,
  codeSheet,
  cookieBanner = false,
}: SubPageShellProps) {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <NavBar
        site={site}
        links={navLinks}
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
        crossLink={crossLink}
      />
      <main>
        {flushTop ? children : <div style={{ paddingTop: "var(--nav-h)" }}>{children}</div>}
        {!hidePowerBand && <PowerToThePeople />}
      </main>
      <FooterBar site={site} groups={footerGroups} cookieSettings={cookieBanner} />
      {codeSheet && <CodeSheet pageCode={codeSheet.pageCode} shops={codeSheet.shops} />}
      {cookieBanner && <CookieBanner />}
    </SmoothScroll>
  );
}
