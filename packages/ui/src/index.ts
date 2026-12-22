export { Button } from "./components/Button";
export { NavBar } from "./components/NavBar";
export { Logo } from "./components/Logo";
export { SectionEyebrow } from "./components/SectionEyebrow";
export { PillarSection } from "./components/PillarSection";
export { CheckBullet } from "./components/CheckBullet";
export { PillarMarquee } from "./components/PillarMarquee";
export { PowerToThePeople } from "./components/PowerToThePeople";
export { ScrollProgress } from "./components/ScrollProgress";
export { FooterBar } from "./components/FooterBar";
export { SubPageShell } from "./components/SubPageShell";

// Motion system (Oct 2026 redesign)
export { SmoothScroll, useLenis } from "./components/SmoothScroll";
export { HeroStage } from "./components/HeroStage";
export { LaunchBanner } from "./components/LaunchBanner";
export { ShowcaseModules, type ShowcaseItem } from "./components/ShowcaseModules";
export { ScrubText } from "./components/ScrubText";
export { RollingNumber } from "./components/RollingNumber";
export { DriftGallery } from "./components/DriftGallery";
export { CardRail, type RailCard } from "./components/CardRail";
export { ThreeDoors, type Door } from "./components/ThreeDoors";
export { VisualPanel } from "./components/VisualPanel";

// Sub-page system (Oct 2026, Spotify page-for-page pass)
export { PageHero } from "./components/PageHero";
export { VideoSlot } from "./components/VideoSlot";
export { VideoFeature } from "./components/VideoFeature";
export { VersusTable, type VersusRow } from "./components/VersusTable";
export { FaqList, type FaqItem } from "./components/FaqList";

export { UNIS_LINKS, UNIS_SOCIAL, helpLink } from "./links";

// Search (marketing item 17)
export { StructuredData } from "./components/StructuredData";

// Dec 2026 redesign: the app's own look, real app screens, invite-code sheet,
// launch countdown, cookie banner + Google tag (canvas "Unis marketing sites redesign")
export { PhoneFrame, type AppScreen } from "./components/AppScreens";
export { HeroPhones, ModuleRow, PhotoBand, FaqGrid, CONTAINER, type Photo, type QA } from "./components/LandingParts";
export { CodeSheet, GET_CODE_HREF, HAVE_CODE_HREF, type Shop } from "./components/CodeSheet";
export { LaunchPill, LaunchCountdown, BeforeLaunch, AfterLaunch } from "./components/LaunchCountdown";
export { CookieBanner, COOKIE_SETTINGS_HREF } from "./components/CookieBanner";
export { launchLabel, launchTime } from "./launch";

// Dec 20 2026: Spotify-style scroll reveals for the home pages
export { Reveal, RevealText } from "./components/Reveal";

// Dec 21 2026: real app screenshots and recordings in a phone frame
export { APP_SHOTS, ShotFrame, ShotPhones, type ShotName } from "./components/ShotFrame";

// Dec 21 2026: lit Harlem photo behind a section
export { Scene, type SceneProps } from "./components/Scene";
