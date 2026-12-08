"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

type Phase = "play" | "exit" | "done";

const PLAY_MS = 4300; // how long the intro plays
const EXIT_MS = 700; // iris-close duration (matches the CSS)

// Fixed values (no randomness) so the server and browser always render the same thing
const stars = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37 + 13) % 100,
  top: (i * 53 + 7) % 100,
  size: 2 + (i % 3),
  delay: (i % 7) * 0.4,
  dur: 1.6 + (i % 5) * 0.45,
}));

const sparkles = [
  { left: "10%", top: "16%", size: 20, delay: 0.2 },
  { left: "86%", top: "20%", size: 26, delay: 0.9 },
  { left: "18%", top: "76%", size: 16, delay: 1.4 },
  { left: "78%", top: "72%", size: 22, delay: 0.5 },
  { left: "50%", top: "9%", size: 14, delay: 1.1 },
  { left: "92%", top: "52%", size: 14, delay: 1.8 },
  { left: "6%", top: "48%", size: 18, delay: 0.7 },
];

const bubbles = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 29 + 5) % 100,
  size: 10 + ((i * 7) % 34),
  delay: (i % 9) * 0.45,
  dur: 3.4 + (i % 5) * 0.6,
  sway: (i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 8),
}));

const innerBubbles = Array.from({ length: 14 }, (_, i) => ({
  cx: 45 + ((i * 53) % 330),
  r: 3 + (i % 5),
  delay: 1 + (i % 7) * 0.3,
  dur: 1.6 + (i % 4) * 0.4,
}));

const innerSparkles = [
  { x: 70, y: 75 },
  { x: 130, y: 125 },
  { x: 200, y: 62 },
  { x: 255, y: 135 },
  { x: 320, y: 85 },
  { x: 350, y: 140 },
  { x: 160, y: 48 },
  { x: 290, y: 52 },
];

export default function SplashScreen() {
  const [phase, setPhase] = useState<Phase>("play");

  useEffect(() => {
    const root = document.documentElement;

    // Already seen in this session (or reduced motion): nothing to show
    if (!root.classList.contains("splash-active")) {
      const remove = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(remove);
    }

    try {
      sessionStorage.setItem("splash-seen", "1");
    } catch {
      // storage unavailable: the splash simply plays again next time
    }

    const toExit = setTimeout(
      () => setPhase((p) => (p === "play" ? "exit" : p)),
      PLAY_MS,
    );
    return () => clearTimeout(toExit);
  }, []);

  useEffect(() => {
    if (phase !== "exit") return;
    const finish = setTimeout(() => {
      document.documentElement.classList.remove("splash-active");
      setPhase("done");
    }, EXIT_MS);
    return () => clearTimeout(finish);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      role="status"
      aria-label="Loading Muhammad Saif's portfolio"
      className={`splash-overlay splash-root fixed inset-0 z-[100] items-center justify-center overflow-hidden bg-slate-950 ${
        phase === "exit" ? "splash-exit" : ""
      }`}
    >
      {/* Background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-indigo-600/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -bottom-40 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/25 blur-3xl"
      />

      {/* Twinkling stars and sparkles */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {stars.map((star, i) => (
          <span
            key={i}
            className="splash-star absolute rounded-full bg-white"
            style={
              {
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: star.size,
                height: star.size,
                "--dur": `${star.dur}s`,
                "--delay": `${star.delay}s`,
              } as CSSProperties
            }
          />
        ))}
        {sparkles.map((sparkle, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className="splash-star absolute text-fuchsia-200"
            style={
              {
                left: sparkle.left,
                top: sparkle.top,
                width: sparkle.size,
                height: sparkle.size,
                "--dur": "2.4s",
                "--delay": `${sparkle.delay}s`,
              } as CSSProperties
            }
          >
            <path
              d="M12 0l2 10 10 2-10 2-2 10-2-10L0 12l10-2z"
              fill="currentColor"
            />
          </svg>
        ))}
      </div>

      {/* Rising bubbles */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {bubbles.map((bubble, i) => (
          <span
            key={i}
            className="splash-bubble absolute rounded-full border border-white/30 bg-white/10 shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.25)]"
            style={
              {
                left: `${bubble.left}%`,
                bottom: -60,
                width: bubble.size,
                height: bubble.size,
                "--dur": `${bubble.dur}s`,
                "--delay": `${bubble.delay}s`,
                "--sway": `${bubble.sway}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Center: logo, text, progress */}
      <div className="relative z-10 flex flex-col items-center px-6">
        <div className="relative flex items-center justify-center">
          {/* Orbit ring with three travelling stars */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[min(92vw,70vh,520px)] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="splash-orbit absolute inset-0 rounded-full border border-dashed border-white/15">
              {[0, 120, 240].map((deg) => (
                <div
                  key={deg}
                  className="absolute inset-0"
                  style={{ transform: `rotate(${deg}deg)` }}
                >
                  <span className="absolute top-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-300 shadow-[0_0_14px_4px_rgba(232,121,249,0.7)]" />
                </div>
              ))}
            </div>
          </div>

          {/* The MS logo */}
          <svg
            viewBox="0 0 420 220"
            aria-hidden
            className="splash-logo relative h-auto w-[min(80vw,420px)]"
          >
            <defs>
              <linearGradient
                id="splash-outline-grad"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0" stopColor="#818cf8" />
                <stop offset="0.5" stopColor="#e879f9" />
                <stop offset="1" stopColor="#38bdf8" />
              </linearGradient>
              <linearGradient
                id="splash-liquid-grad"
                x1="0"
                y1="1"
                x2="0"
                y2="0"
              >
                <stop offset="0" stopColor="#4f46e5" />
                <stop offset="0.6" stopColor="#c026d3" />
                <stop offset="1" stopColor="#f0abfc" />
              </linearGradient>
              <clipPath id="splash-ms-clip">
                <text
                  x="210"
                  y="165"
                  textAnchor="middle"
                  fontSize="190"
                  fontWeight="900"
                  letterSpacing="-6"
                  fontFamily="'Arial Black', Arial, Helvetica, sans-serif"
                >
                  MS
                </text>
              </clipPath>
            </defs>

            {/* Everything inside the letters */}
            <g clipPath="url(#splash-ms-clip)">
              <rect width="420" height="220" fill="rgba(255,255,255,0.07)" />

              <g className="splash-liquid">
                <path
                  className="splash-wave"
                  d="M0 20 Q52.5 0 105 20 T210 20 T315 20 T420 20 T525 20 T630 20 T735 20 T840 20 V260 H0 Z"
                  fill="url(#splash-liquid-grad)"
                />
              </g>

              {innerBubbles.map((bubble, i) => (
                <circle
                  key={i}
                  className="splash-inner-bubble"
                  cx={bubble.cx}
                  cy={190}
                  r={bubble.r}
                  fill="rgba(255,255,255,0.25)"
                  stroke="rgba(255,255,255,0.8)"
                  strokeWidth={1.5}
                  style={
                    {
                      "--dur": `${bubble.dur}s`,
                      "--delay": `${bubble.delay}s`,
                    } as CSSProperties
                  }
                />
              ))}

              {innerSparkles.map((spark, i) => (
                <g key={i} transform={`translate(${spark.x} ${spark.y})`}>
                  <path
                    className="splash-sparkle"
                    d="M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2 Z"
                    fill="#ffffff"
                    style={{ "--delay": `${1.6 + i * 0.25}s` } as CSSProperties}
                  />
                </g>
              ))}
            </g>

            {/* Outline that draws itself */}
            <text
              className="splash-outline"
              x="210"
              y="165"
              textAnchor="middle"
              fontSize="190"
              fontWeight="900"
              letterSpacing="-6"
              fontFamily="'Arial Black', Arial, Helvetica, sans-serif"
              fill="none"
              stroke="url(#splash-outline-grad)"
              strokeWidth={3}
            >
              MS
            </text>
          </svg>
        </div>

        <p
          className="splash-fade-up mt-6 text-sm font-semibold tracking-[0.35em] text-white uppercase sm:text-base"
          style={{ "--delay": "1.3s" } as CSSProperties}
        >
          Muhammad Saif
        </p>
        <p
          className="splash-fade-up mt-2 text-xs tracking-widest text-indigo-200/80 sm:text-sm"
          style={{ "--delay": "1.8s" } as CSSProperties}
        >
          Full-Stack Web Developer
        </p>

        <div className="mt-8 h-1 w-44 overflow-hidden rounded-full bg-white/10 sm:w-56">
          <div className="splash-progress h-full w-full rounded-full bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-sky-400" />
        </div>
      </div>

      {/* Skip */}
      <button
        type="button"
        onClick={() => setPhase((p) => (p === "play" ? "exit" : p))}
        className="absolute right-4 bottom-4 z-10 cursor-pointer rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/70 transition-colors duration-300 hover:bg-white/10 hover:text-white sm:right-6 sm:bottom-6"
      >
        Skip
      </button>
    </div>
  );
}
