"use client";

import {
  Children,
  cloneElement,
  createElement,
  CSSProperties,
  Fragment,
  isValidElement,
  ReactElement,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import type { JSX } from "react";

/**
 * Scroll reveals for the marketing home pages (Dec 20 2026), in the style of
 * artists.spotify.com: headlines drop in word by word from behind a mask, and
 * everything else rises and fades in as its section scrolls into view.
 *
 *   <RevealText as="h2" className="u-h2">Your music <span className="u-serif">stays yours.</span></RevealText>
 *   <Reveal delay={0.1}><p className="u-lede">…</p></Reveal>
 *
 * Each piece plays once, the first time it comes on screen. Text stays in the
 * page for search engines and screen readers (the moving words are an
 * aria-hidden copy; the real headline sits in an sr-only span). Reduced motion shows
 * everything at once. Plain CSS transitions, so dozens of words cost nothing.
 */

const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

/** True once the element has been on screen (or right away for reduced motion). */
function useSeenOnce<T extends Element>(margin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: margin, threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);

  return { ref, seen };
}

/* ───────────────────────── Reveal (blocks) ───────────────────────── */

type RevealProps = {
  children: ReactNode;
  /** Seconds to wait after the block comes on screen. */
  delay?: number;
  /** How far it rises, in px. */
  y?: number;
  /** Start slightly smaller and grow in (for pictures and cards). */
  scale?: boolean;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  style?: CSSProperties;
};

export function Reveal({ children, delay = 0, y = 28, scale = false, as = "div", className, style }: RevealProps) {
  const { ref, seen } = useSeenOnce<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      className,
      style: {
        ...style,
        opacity: seen ? 1 : 0,
        transform: seen ? "none" : `translate3d(0, ${y}px, 0)${scale ? " scale(0.96)" : ""}`,
        transition: `opacity 0.9s ${EASE} ${delay}s, transform 1s ${EASE} ${delay}s`,
        willChange: seen ? undefined : "opacity, transform",
      },
    },
    children
  );
}

/* ───────────────────────── RevealText (headlines) ───────────────────────── */

type RevealTextProps = {
  children: ReactNode;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  style?: CSSProperties;
  /** Seconds before the first word moves. */
  delay?: number;
  /** Seconds between words. */
  stagger?: number;
};

/**
 * Splits strings into masked words. A styled span holding text (like the
 * serif half of a headline) keeps its class and has its own words split, so
 * "Your music <span class=u-serif>stays yours.</span>" drops in word by word
 * with the serif intact. Anything more complex moves as one piece.
 */
function splitWords(
  node: ReactNode,
  counter: { i: number },
  seen: boolean,
  delay: number,
  stagger: number
): ReactNode {
  if (node == null || typeof node === "boolean") return null;

  if (typeof node === "string" || typeof node === "number") {
    const parts = String(node).split(/(\s+)/);
    return parts.map((part, k) => {
      if (part === "") return null;
      if (/^\s+$/.test(part)) return " ";
      const d = delay + counter.i++ * stagger;
      return (
        <span key={k} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.08em", marginBottom: "-0.08em" }}>
          <span
            style={{
              display: "inline-block",
              transform: seen ? "none" : "translate3d(0, 105%, 0)",
              transition: `transform 0.95s ${EASE} ${d}s`,
            }}
          >
            {part}
          </span>
        </span>
      );
    });
  }

  if (Array.isArray(node)) {
    return node.map((child, k) => <SplitFragment key={k}>{splitWords(child, counter, seen, delay, stagger)}</SplitFragment>);
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    const kids = node.props.children;
    // <>…</> (how titles are often passed as props): split what's inside.
    if (node.type === Fragment) return splitWords(kids, counter, seen, delay, stagger);
    const simple = Children.toArray(kids).every((c) => typeof c === "string" || typeof c === "number");
    if (typeof node.type === "string" && simple) {
      return cloneElement(node as ReactElement<{ children?: ReactNode }>, undefined, splitWords(kids, counter, seen, delay, stagger));
    }
    // Something else (a component, nested markup): move it as one word.
    const d = delay + counter.i++ * stagger;
    return maskWhole(node, seen, d);
  }

  // Server pages can hand pieces over as lazy references. Unwrap one if it's
  // ready; if not, it still moves (as one piece), so nothing shows early.
  const lazy = node as unknown as { $$typeof?: symbol; _init?: (p: unknown) => ReactNode; _payload?: unknown };
  if (lazy && lazy.$$typeof === Symbol.for("react.lazy") && typeof lazy._init === "function") {
    try {
      return splitWords(lazy._init(lazy._payload), counter, seen, delay, stagger);
    } catch {
      /* not ready: fall through */
    }
  }
  return maskWhole(node, seen, delay + counter.i++ * stagger);
}

function maskWhole(node: ReactNode, seen: boolean, d: number) {
  return (
    <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}>
      <span style={{ display: "inline-block", transform: seen ? "none" : "translate3d(0, 105%, 0)", transition: `transform 0.95s ${EASE} ${d}s` }}>
        {node}
      </span>
    </span>
  );
}

function SplitFragment({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function RevealText({ children, as = "h2", className, style, delay = 0, stagger = 0.045 }: RevealTextProps) {
  const { ref, seen } = useSeenOnce<HTMLElement>();
  // The server and the browser first draw the same thing (the whole line,
  // hidden); the word split happens after load, so it can never disagree with
  // the server's HTML. The line is still hidden then, so nothing jumps.
  const [split, setSplit] = useState(false);
  useEffect(() => setSplit(true), []);
  const counter = { i: 0 };
  return createElement(
    as,
    { ref, className, style },
    <span className="sr-only">{children}</span>,
    <span aria-hidden>{split ? splitWords(children, counter, seen, delay, stagger) : maskWhole(children, seen, delay)}</span>
  );
}
