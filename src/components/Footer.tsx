import type { ComponentType, CSSProperties } from "react";
import { ArrowUp, Briefcase, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./icons";
import CurrentYear from "./CurrentYear";
import Logo from "./Logo";

const EMAIL = "saif.shabir12@gmail.com";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

type Social = {
  label: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
};

const socials: Social[] = [
  {
    label: "GitHub",
    href: "https://github.com/muhammadsaif1",
    Icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-saif-b86173260/",
    Icon: LinkedinIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/saifmemon.dev",
    Icon: InstagramIcon,
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~01e9642ba39e91a333",
    Icon: Briefcase,
  },
];

type Tone = "indigo" | "fuchsia" | "sky";

const toneClasses: Record<Tone, string> = {
  indigo:
    "border-indigo-500/25 bg-indigo-500/10 dark:border-indigo-400/25 dark:bg-indigo-400/10",
  fuchsia:
    "border-fuchsia-500/25 bg-fuchsia-500/10 dark:border-fuchsia-400/25 dark:bg-fuchsia-400/10",
  sky: "border-sky-500/25 bg-sky-500/10 dark:border-sky-400/25 dark:bg-sky-400/10",
};

type Bubble = {
  left: string;
  bottom: string;
  size: number;
  dur: number;
  delay: number;
  rise: number;
  drift: number;
  tone: Tone;
};

// Fixed values (no randomness) so server and browser always render the same thing
const bubbles: Bubble[] = [
  {
    left: "4%",
    bottom: "12%",
    size: 28,
    dur: 9,
    delay: 0,
    rise: 36,
    drift: 8,
    tone: "indigo",
  },
  {
    left: "11%",
    bottom: "55%",
    size: 14,
    dur: 7,
    delay: 1.5,
    rise: 28,
    drift: -6,
    tone: "fuchsia",
  },
  {
    left: "18%",
    bottom: "28%",
    size: 44,
    dur: 12,
    delay: 3,
    rise: 48,
    drift: 10,
    tone: "sky",
  },
  {
    left: "27%",
    bottom: "70%",
    size: 20,
    dur: 8,
    delay: 0.8,
    rise: 30,
    drift: -8,
    tone: "indigo",
  },
  {
    left: "35%",
    bottom: "8%",
    size: 16,
    dur: 10,
    delay: 2.2,
    rise: 40,
    drift: 6,
    tone: "fuchsia",
  },
  {
    left: "44%",
    bottom: "48%",
    size: 32,
    dur: 11,
    delay: 4,
    rise: 44,
    drift: -10,
    tone: "indigo",
  },
  {
    left: "52%",
    bottom: "75%",
    size: 12,
    dur: 6.5,
    delay: 1,
    rise: 24,
    drift: 5,
    tone: "sky",
  },
  {
    left: "60%",
    bottom: "20%",
    size: 38,
    dur: 13,
    delay: 2.8,
    rise: 52,
    drift: 9,
    tone: "fuchsia",
  },
  {
    left: "68%",
    bottom: "62%",
    size: 18,
    dur: 8.5,
    delay: 0.4,
    rise: 32,
    drift: -7,
    tone: "indigo",
  },
  {
    left: "76%",
    bottom: "10%",
    size: 24,
    dur: 9.5,
    delay: 3.6,
    rise: 38,
    drift: 8,
    tone: "sky",
  },
  {
    left: "83%",
    bottom: "45%",
    size: 46,
    dur: 14,
    delay: 1.2,
    rise: 56,
    drift: -12,
    tone: "indigo",
  },
  {
    left: "90%",
    bottom: "72%",
    size: 14,
    dur: 7.5,
    delay: 2,
    rise: 26,
    drift: 6,
    tone: "fuchsia",
  },
  {
    left: "95%",
    bottom: "22%",
    size: 26,
    dur: 10.5,
    delay: 4.5,
    rise: 42,
    drift: -9,
    tone: "sky",
  },
  {
    left: "48%",
    bottom: "30%",
    size: 10,
    dur: 6,
    delay: 0.2,
    rise: 22,
    drift: 4,
    tone: "indigo",
  },
];

export default function Footer() {
  //   const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      {/* Bubbles (decorative, behind the content) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {bubbles.map((bubble, index) => (
          <span
            key={index}
            className={`bubble absolute rounded-full border ${toneClasses[bubble.tone]} ${
              index % 2 === 0 ? "" : "hidden sm:block"
            }`}
            style={
              {
                left: bubble.left,
                bottom: bubble.bottom,
                width: bubble.size,
                height: bubble.size,
                "--dur": `${bubble.dur}s`,
                "--delay": `${bubble.delay}s`,
                "--rise": `${bubble.rise}px`,
                "--drift": `${bubble.drift}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 2xl:max-w-screen-2xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-block cursor-pointer text-xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              <Logo variant="nav" className="h-10 w-10 drop-shadow-md" />
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Full-stack web developer building fast, scalable and beautiful web
              apps, from the first idea to a live product.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest text-slate-900 uppercase dark:text-white">
              Quick links
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="cursor-pointer text-sm text-slate-600 transition-colors duration-300 hover:text-indigo-600 sm:text-base dark:text-slate-300 dark:hover:text-indigo-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-semibold tracking-widest text-slate-900 uppercase dark:text-white">
              Get in touch
            </h3>

            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent("Project inquiry")}`}
              className="mt-4 inline-flex max-w-full cursor-pointer items-center gap-3 text-sm text-slate-600 transition-colors duration-300 hover:text-indigo-600 sm:text-base dark:text-slate-300 dark:hover:text-indigo-300"
            >
              <Mail size={18} className="shrink-0" />
              <span className="break-all">{EMAIL}</span>
            </a>

            <ul className="mt-5 flex flex-wrap gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-300 text-slate-700 transition-all duration-300 hover:scale-110 hover:border-indigo-600 hover:bg-indigo-600 hover:text-white dark:border-slate-700 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:bg-indigo-600"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>
            © <CurrentYear /> Muhammad Saif. All rights reserved.
          </p>{" "}
          <a
            href="#home"
            className="group inline-flex cursor-pointer items-center gap-2 font-medium transition-colors duration-300 hover:text-indigo-600 dark:hover:text-indigo-300"
          >
            Back to top
            <ArrowUp
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
