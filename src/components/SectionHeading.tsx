import { Fragment } from "react";
import type { CSSProperties } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

type Floater = {
  left: string;
  top: string;
  size: number;
  dx: number;
  dy: number;
  dur: number;
  delay: number;
  kind: "star" | "bubble";
  hideOnMobile?: boolean;
};

// Fixed positions (no randomness), so the server and browser render the same thing
const floaters: Floater[] = [
  {
    left: "6%",
    top: "18%",
    size: 16,
    dx: 10,
    dy: -16,
    dur: 6,
    delay: 0,
    kind: "star",
  },
  {
    left: "92%",
    top: "12%",
    size: 22,
    dx: -12,
    dy: -14,
    dur: 7,
    delay: 1.2,
    kind: "star",
  },
  {
    left: "14%",
    top: "74%",
    size: 12,
    dx: 8,
    dy: -20,
    dur: 5.5,
    delay: 0.6,
    kind: "bubble",
  },
  {
    left: "86%",
    top: "70%",
    size: 16,
    dx: -8,
    dy: -18,
    dur: 6.5,
    delay: 1.8,
    kind: "bubble",
  },
  {
    left: "2%",
    top: "46%",
    size: 9,
    dx: 6,
    dy: -12,
    dur: 5,
    delay: 2.2,
    kind: "bubble",
    hideOnMobile: true,
  },
  {
    left: "97%",
    top: "42%",
    size: 14,
    dx: -6,
    dy: -12,
    dur: 7.5,
    delay: 0.9,
    kind: "star",
    hideOnMobile: true,
  },
];

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  // Split the title into words, then letters, giving each letter its own index
  let counter = 0;
  const words = title
    .split(" ")
    .map((word) =>
      Array.from(word).map((char) => ({ char, index: counter++ })),
    );
  const total = Math.max(counter, 1);

  return (
    <div className="relative mx-auto flex flex-col items-center overflow-hidden py-6 text-center sm:py-8">
      {/* Giant outlined word drifting behind the heading */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span className="heading-bgword text-[clamp(4.5rem,17vw,11rem)] leading-none font-black tracking-tighter whitespace-nowrap text-transparent uppercase select-none [-webkit-text-stroke:1.5px_rgba(99,102,241,0.2)] dark:[-webkit-text-stroke:1.5px_rgba(165,180,252,0.16)]">
          {eyebrow}
        </span>
      </div>

      {/* Floating stars and bubbles */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {floaters.map((item, i) => {
          const style = {
            left: item.left,
            top: item.top,
            width: item.size,
            height: item.size,
            "--dx": `${item.dx}px`,
            "--dy": `${item.dy}px`,
            "--dur": `${item.dur}s`,
            "--delay": `${item.delay}s`,
          } as CSSProperties;
          const visibility = item.hideOnMobile ? "hidden sm:block" : "";

          return item.kind === "star" ? (
            <svg
              key={i}
              viewBox="0 0 24 24"
              style={style}
              className={`heading-float absolute text-fuchsia-500/70 dark:text-fuchsia-300/80 ${visibility}`}
            >
              <path
                d="M12 0l2 10 10 2-10 2-2 10-2-10L0 12l10-2z"
                fill="currentColor"
              />
            </svg>
          ) : (
            <span
              key={i}
              style={style}
              className={`heading-float absolute rounded-full border border-indigo-500/40 bg-indigo-500/10 dark:border-indigo-300/40 dark:bg-indigo-300/10 ${visibility}`}
            />
          );
        })}
      </div>

      <div className="relative z-10 flex max-w-3xl flex-col items-center px-2">
        {/* Eyebrow pill */}
        <span className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-bold tracking-[0.25em] text-indigo-700 uppercase sm:text-sm dark:text-indigo-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-500/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-500" />
          </span>
          {eyebrow}
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="heading-spin h-3.5 w-3.5 text-fuchsia-500"
          >
            <path
              d="M12 0l2 10 10 2-10 2-2 10-2-10L0 12l10-2z"
              fill="currentColor"
            />
          </svg>
          <span
            aria-hidden
            className="heading-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent dark:via-white/20"
          />
        </span>

        {/* Title: every letter is colored, hops in a wave, and reacts to hover */}
        <h2
          aria-label={title}
          className="heading-hue mt-5 text-4xl leading-[1.1] font-black tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          {words.map((letters, w) => (
            <Fragment key={w}>
              <span aria-hidden className="inline-block whitespace-nowrap">
                {letters.map(({ char, index }) => (
                  <span
                    key={index}
                    className="inline-block cursor-default transition-all duration-300 hover:-translate-y-3 hover:scale-125 hover:-rotate-6 hover:[text-shadow:0_0_24px_currentColor]"
                  >
                    <span
                      className="heading-hop inline-block"
                      style={
                        {
                          color: `hsl(${235 + (index / Math.max(total - 1, 1)) * 65} 85% 58%)`,
                          "--delay": `${index * 0.08}s`,
                        } as CSSProperties
                      }
                    >
                      {char}
                    </span>
                  </span>
                ))}
              </span>
              {w < words.length - 1 ? " " : null}
            </Fragment>
          ))}
        </h2>

        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:text-xl dark:text-slate-300">
            {description}
          </p>
        )}

        {/* Ornament: flowing lines with a spinning diamond */}
        <div
          aria-hidden
          className="mt-6 flex items-center justify-center gap-3"
        >
          <span className="heading-flow h-1 w-14 rounded-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-indigo-500 sm:w-24" />
          <span className="heading-spin block h-3 w-3 rounded-[3px] bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-[0_0_14px_3px_rgba(192,38,211,0.55)]" />
          <span className="heading-flow h-1 w-14 rounded-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-indigo-500 sm:w-24" />
        </div>
      </div>
    </div>
  );
}
