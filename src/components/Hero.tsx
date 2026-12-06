import { ArrowRight, Briefcase } from "lucide-react";
import type { SVGProps } from "react";
import TiltCard from "./TiltCard";

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const socials = [
  {
    label: "GitHub profile",
    href: "https://github.com/muhammadsaif1",
    Icon: GithubIcon,
  },
  {
    label: "LinkedIn profile",
    href: "https://www.linkedin.com/in/muhammad-saif-b86173260/",
    Icon: LinkedinIcon,
  },
  {
    label: "Instagram profile",
    href: "https://www.instagram.com/saifmemon.dev",
    Icon: InstagramIcon,
  },
];

const stack = ["Next.js", "React", "Node.js", "MongoDB"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      {/* Soft background glows (static, no animation) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-fuchsia-500/15 blur-3xl dark:bg-fuchsia-500/20"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 2xl:max-w-screen-2xl">
        {/* Left: text */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 sm:text-sm dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available for freelance &amp; full-time work
          </span>

          <h1 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-fuchsia-400">
              Muhammad Saif
            </span>
            .
            <br />I build web apps that grow your business.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Full-stack developer crafting fast, scalable and beautiful web
            applications, from the first idea to a live product.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-500 hover:shadow-xl hover:shadow-indigo-500/40 active:translate-y-0"
            >
              View my work
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="https://www.upwork.com/freelancers/~01e9642ba39e91a333"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-600 active:translate-y-0 dark:border-slate-700 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
            >
              <Briefcase
                size={18}
                className="transition-transform duration-500 group-hover:rotate-[360deg]"
              />
              Hire me on Upwork
            </a>

            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-slate-300 text-slate-800 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-600 active:translate-y-0 dark:border-slate-700 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
                >
                  <Icon className="h-5 w-5 transition-transform duration-500 group-hover:rotate-[360deg]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: code card (the "new" element, tilts on hover) */}
        <div className="mx-auto w-full max-w-xl lg:max-w-none">
          <TiltCard className="rounded-2xl">
            <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900 shadow-2xl shadow-indigo-500/20">
              <div className="flex items-center gap-2 border-b border-slate-700/60 bg-slate-800/70 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="ml-3 font-mono text-xs text-slate-400">
                  saif.ts
                </span>
              </div>

              <div className="overflow-x-auto p-5 font-mono text-xs leading-7 text-slate-300 sm:text-sm">
                <div>
                  <span className="text-fuchsia-400">const</span>{" "}
                  <span className="text-sky-300">muhammadsaif</span>{" "}
                  <span className="text-slate-400">=</span> {"{"}
                </div>
                <div className="pl-4">
                  <span className="text-indigo-300">role</span>:{" "}
                  <span className="text-emerald-300">
                    {'"Full-stack developer"'}
                  </span>
                  ,
                </div>
                <div className="pl-4">
                  <span className="text-indigo-300">stack</span>: [
                </div>
                {stack.map((item) => (
                  <div key={item} className="pl-8">
                    <span className="text-emerald-300">{`"${item}"`}</span>,
                  </div>
                ))}
                <div className="pl-4">],</div>
                <div className="pl-4">
                  <span className="text-indigo-300">available</span>:{" "}
                  <span className="text-amber-300">true</span>,
                </div>
                <div>{"};"}</div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
