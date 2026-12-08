type LogoProps = {
  // Gives each logo its own gradient id, so the navbar and footer copies never clash
  variant: "nav" | "footer";
  className?: string;
};

export default function Logo({ variant, className = "h-10 w-10" }: LogoProps) {
  const gradientId = `ms-logo-gradient-${variant}`;

  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Muhammad Saif logo"
      className={className}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="8"
          y1="6"
          x2="56"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#c026d3" />
        </linearGradient>
      </defs>

      {/* Hexagon badge */}
      <path
        d="M32 4 L56.5 18 V46 L32 60 L7.5 46 V18 Z"
        fill={`url(#${gradientId})`}
        stroke={`url(#${gradientId})`}
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* M */}
      <path
        d="M15 42 V27 L22.25 34.5 L29.5 27 V42"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* S */}
      <path
        d="M48 30 C48 26 37 26 37 30.5 C37 35 48 33 48 38 C48 43.2 37 43.2 37 39.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Spark: spins on hover when the parent link has the "group" class */}
      <path
        d="M45 14.5 L46.4 17.6 L49.5 19 L46.4 20.4 L45 23.5 L43.6 20.4 L40.5 19 L43.6 17.6 Z"
        fill="#fae8ff"
        className="origin-center transition-transform duration-500 [transform-box:fill-box] group-hover:scale-125 group-hover:rotate-90"
      />
    </svg>
  );
}
