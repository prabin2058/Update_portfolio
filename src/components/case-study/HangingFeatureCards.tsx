"use client";

import { useEffect, useRef, useState } from "react";

interface Feature {
  title: string;
  description: string;
}

/** Most cards on one string. More features wrap onto another string below. */
const PER_ROW = 3;

/** Auto-flip timing (ms): wait after the section appears, time on the back, pause before the next card. */
const START_DELAY = 1000;
const SHOW_BACK = 4000;
const BETWEEN = 1200;

/** Per-card look, cycled by index: resting tilt, thread length and the front panel colour. */
const STYLES = [
  { tilt: -3, thread: "h-8", panel: "from-emerald-200 to-teal-300 dark:from-emerald-500/30 dark:to-teal-500/40" },
  { tilt: 2.5, thread: "h-14", panel: "from-sky-200 to-indigo-300 dark:from-sky-500/30 dark:to-indigo-500/40" },
  { tilt: -1.5, thread: "h-10", panel: "from-amber-200 to-orange-300 dark:from-amber-500/30 dark:to-orange-500/40" },
  { tilt: 3, thread: "h-12", panel: "from-violet-200 to-fuchsia-300 dark:from-violet-500/30 dark:to-fuchsia-500/40" },
];

interface HangingCardProps {
  feature: Feature;
  index: number;
  /** True while the automatic flip has turned this card over. */
  autoFlipped: boolean;
  /** Called when the visitor clicks or taps a card. */
  onPin: () => void;
}

function HangingCard({ feature, index, autoFlipped, onPin }: HangingCardProps) {
  const [pinned, setPinned] = useState(false);
  const flipped = pinned || autoFlipped;
  const style = STYLES[index % STYLES.length];
  const number = String(index + 1).padStart(2, "0");

  return (
    // The whole hanger (thread, clip, card) swings around the point where it meets the string.
    <li
      className="hanging-card flex origin-top flex-col items-center"
      style={{ "--tilt": `${style.tilt}deg`, animationDelay: `${index * -0.7}s` } as React.CSSProperties}
    >
      <span aria-hidden className={`hidden w-px bg-slate-400 md:block dark:bg-slate-500 ${style.thread}`} />
      <span
        aria-hidden
        className="relative z-10 -mb-2 hidden h-4 w-7 md:block rounded-sm border border-slate-400 bg-gradient-to-b from-slate-100 to-slate-300 shadow-sm dark:border-slate-500 dark:from-slate-500 dark:to-slate-700"
      />

      <button
        type="button"
        onClick={() => {
          setPinned((p) => !p);
          onPin();
        }}
        aria-pressed={pinned}
        aria-label={`${feature.title}: ${pinned ? "hide" : "show"} details`}
        className={`flip-card group h-80 w-full max-w-[15.5rem] text-left [perspective:1200px] focus-visible:outline-none ${flipped ? "is-flipped" : ""}`}
      >
        <div className="flip-inner relative h-full w-full rounded-2xl shadow-xl ring-emerald-500/60 transition-transform duration-700 [transform-style:preserve-3d] group-focus-visible:ring-2">
          {/* Front */}
          <div className="absolute inset-0 flex flex-col rounded-2xl border border-slate-200 bg-white p-3 [backface-visibility:hidden] dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-widest text-slate-400">
              <span>Feature</span>
              <span>{number}</span>
            </div>
            <div
              className={`mt-2 flex flex-1 items-center justify-center rounded-xl bg-gradient-to-br ${style.panel}`}
            >
              <span className="font-mono text-6xl font-bold text-white/90 drop-shadow-sm">{number}</span>
            </div>
            <h3 className="mt-4 px-1 font-semibold leading-snug text-slate-900 dark:text-white">{feature.title}</h3>
            <div className="mt-3 flex items-center justify-between px-1 pb-1 text-[11px] font-medium uppercase tracking-wider text-slate-400">
              <span>Details</span>
              <span className="h-2.5 w-2.5 rounded-full bg-slate-900 dark:bg-white" />
            </div>
          </div>

          {/* Back */}
          <div className="flip-back absolute inset-0 flex flex-col rounded-2xl border border-white/60 bg-gradient-to-br from-violet-100 via-sky-50 to-emerald-100 p-5 [backface-visibility:hidden] [transform:rotateY(180deg)] dark:border-slate-700 dark:from-violet-950 dark:via-slate-900 dark:to-emerald-950">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
              <span>Feature {number}</span>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
            <h3 className="mt-4 font-semibold leading-snug text-slate-900 dark:text-white">{feature.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{feature.description}</p>
            <div className="mt-auto flex items-center justify-between pt-3 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <span>Back</span>
              <span className="h-2.5 w-2.5 rounded-full bg-slate-900 dark:bg-white" />
            </div>
          </div>
        </div>
      </button>
    </li>
  );
}

/**
 * Feature cards that hang from a string like ID badges, sway gently, and flip to show
 * the description: on their own one at a time, on hover (desktop) or on tap (phones).
 */
export function HangingFeatureCards({ features }: { features: Feature[] }) {
  // Split into balanced rows of at most PER_ROW (4 -> 2+2, 5 -> 3+2, 6 -> 3+3).
  const rowCount = Math.ceil(features.length / PER_ROW);
  const rows: Feature[][] = [];
  let start = 0;
  for (let r = 0; r < rowCount; r++) {
    const size = Math.ceil((features.length - start) / (rowCount - r));
    rows.push(features.slice(start, start + size));
    start += size;
  }

  // Automatic flipping: one card at a time, in order, while the section is on screen.
  // Hovering or focusing a card pauses it; a click or tap stops it for good.
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [step, setStep] = useState(-1);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(el);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReducedMotion(motion.matches);
    const onVisibility = () => setPageVisible(!document.hidden);
    onMotion();
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const running = inView && pageVisible && !reducedMotion && !paused && !stopped;

  // Even steps show a card's back, odd steps are the gap before the next card.
  useEffect(() => {
    if (!running) return;
    const delay = step < 0 ? START_DELAY : step % 2 === 0 ? SHOW_BACK : BETWEEN;
    const timer = setTimeout(() => setStep((s) => s + 1), delay);
    return () => clearTimeout(timer);
  }, [running, step]);

  const autoIndex = running && step >= 0 && step % 2 === 0 ? (step / 2) % features.length : -1;

  let offset = 0;
  return (
    <div
      ref={rootRef}
      className="space-y-6 md:space-y-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {rows.map((row, r) => {
        const first = offset;
        offset += row.length;
        return (
          // A short row is narrower and centred, so every card is the same size.
          <div
            key={r}
            className="relative mx-auto md:w-[var(--row-w)]"
            style={{ "--row-w": `${(row.length / PER_ROW) * 100}%` } as React.CSSProperties}
          >
            {/* The string: a slight sag across the row. On phones the cards stack and it is hidden. */}
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 hidden h-6 w-full md:block"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
            >
              <path
                d="M0 1 Q50 9 100 1"
                fill="none"
                className="stroke-slate-400 dark:stroke-slate-500"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <ul
              className="grid gap-y-8 md:grid-cols-[repeat(var(--cols),minmax(0,1fr))] md:gap-x-5 md:pt-3"
              style={{ "--cols": row.length } as React.CSSProperties}
            >
              {row.map((feature, i) => (
                <HangingCard
                  key={feature.title}
                  feature={feature}
                  index={first + i}
                  autoFlipped={autoIndex === first + i}
                  onPin={() => setStopped(true)}
                />
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
