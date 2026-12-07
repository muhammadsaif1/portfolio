"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Code, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

const GAP = 24; // matches gap-6
const SIDE_PADDING = 16; // matches px-2 on both sides of the scroller

type Project = {
  title: string;
  description: string;
  category: string;
  tags: string[];
  gradient: string;
  image?: string; // e.g. "/projects/pakfundora.png" (file inside /public/projects)
  live?: string;
  github?: string;
};

const projects: Project[] = [
  {
    title: "PakFundora",
    description:
      "Crowdfunding platform for Pakistan with campaign pages, organisation listings, an admin dashboard and secure JWT authentication. Built as my final-year project.",
    category: "Next.js",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "MongoDB"],
    gradient: "from-emerald-500 to-teal-600",
    live: "https://pakfundora.xyz",
  },
  {
    title: "CryoChain",
    description:
      "Company website for a West Africa-focused cold chain and clean-energy business, with an interactive hotspot hub, a blog with a rich text editor, and an admin panel.",
    category: "React",
    tags: ["React", "Vite", "Redux", "Node.js", "Express", "MongoDB"],
    gradient: "from-sky-500 to-indigo-600",
    live: "https://cryochain.co",
  },
  {
    title: "Secure File Sharing",
    description:
      "File sharing app with anonymous uploads, view-once links, custom expiry hours, password protection, QR codes and early deletion. Files are stored on Cloudinary.",
    category: "Next.js",
    tags: ["Next.js", "MongoDB", "Cloudinary"],
    gradient: "from-fuchsia-500 to-purple-600",
  },
  {
    // TODO: replace "Web App" with the real stack (for example "Next.js" or "React")
    // and put the real technologies in tags
    title: "ReturnUs",
    description:
      "Podcast website, live in production, with a clean and responsive design that works on every screen size.",
    category: "Web App",
    tags: ["Podcast", "Responsive design"],
    gradient: "from-amber-500 to-rose-600",
    live: "https://returnus.com",
  },
];

// Filter buttons are built from the categories above, so new categories appear automatically
const filters: string[] = [
  "All",
  ...Array.from(new Set(projects.map((project) => project.category))),
];

type NavState = {
  overflow: boolean;
  canPrev: boolean;
  canNext: boolean;
  active: number;
  dots: number;
};

const initialNav: NavState = {
  overflow: false,
  canPrev: false,
  canNext: false,
  active: 0,
  dots: 1,
};

const getScrollBehavior = (): ScrollBehavior =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

export default function Projects() {
  const [active, setActive] = useState("All");
  const [nav, setNav] = useState<NavState>(initialNav);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const visible =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  const getStep = useCallback(() => {
    const el = scrollerRef.current;
    const first = el?.firstElementChild as HTMLElement | null | undefined;
    return first ? first.offsetWidth + GAP : (el?.clientWidth ?? 1);
  }, []);

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const step = getStep();
    const maxScroll = el.scrollWidth - el.clientWidth;
    const contentWidth = el.clientWidth - SIDE_PADDING;
    const perView = Math.max(1, Math.round((contentWidth + GAP) / step));
    const dots = Math.max(1, el.children.length - perView + 1);

    const next: NavState = {
      overflow: maxScroll > 4,
      canPrev: el.scrollLeft > 4,
      canNext: el.scrollLeft < maxScroll - 4,
      active: Math.min(Math.round(el.scrollLeft / step), dots - 1),
      dots,
    };

    setNav((prev) =>
      prev.overflow === next.overflow &&
      prev.canPrev === next.canPrev &&
      prev.canNext === next.canNext &&
      prev.active === next.active &&
      prev.dots === next.dots
        ? prev
        : next,
    );
  }, [getStep]);

  // When the filter changes, go back to the first project and recalculate the controls
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    const frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [active, update]);

  // Recalculate when the screen size changes
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => update());
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  const scrollByStep = (direction: 1 | -1) => {
    scrollerRef.current?.scrollBy({
      left: direction * getStep(),
      behavior: getScrollBehavior(),
    });
  };

  const scrollToIndex = (index: number) => {
    scrollerRef.current?.scrollTo({
      left: index * getStep(),
      behavior: getScrollBehavior(),
    });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByStep(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByStep(-1);
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-screen-2xl">
        <SectionHeading
          eyebrow="Projects"
          title="Work I'm proud of"
          description="Real products I designed, built and shipped."
        />

        {/* Filter */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
              className={`cursor-pointer rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
                active === filter
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                  : "border-slate-300 text-slate-700 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Carousel */}
        <div className="mt-12">
          <div
            ref={scrollerRef}
            onScroll={update}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Projects"
            className="-mx-2 -my-4 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-2 px-2 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {visible.map((project, index) => (
              <div
                key={project.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${visible.length}`}
                className="flex shrink-0 grow-0 basis-full snap-start sm:basis-[calc(50%_-_12px)] lg:basis-[calc(33.333%_-_16px)]"
              >
                <TiltCard className="h-full w-full rounded-2xl">
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div
                      className={`relative flex h-40 items-center justify-center bg-gradient-to-br sm:h-44 ${project.gradient}`}
                    >
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      ) : (
                        <span className="px-4 text-center text-3xl font-extrabold tracking-tight text-white/90 sm:text-4xl">
                          {project.title}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold">{project.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                        {project.description}
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>

                      {(project.live || project.github) && (
                        <div className="mt-5 flex flex-wrap items-center gap-5">
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                            >
                              Live site
                              <ExternalLink
                                size={16}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              />
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-300"
                            >
                              Source code
                              <Code
                                size={16}
                                className="transition-transform duration-500 group-hover:rotate-[360deg]"
                              />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </TiltCard>
              </div>
            ))}
          </div>

          {/* Controls: only shown when there is more to scroll */}
          {nav.overflow && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => scrollByStep(-1)}
                disabled={!nav.canPrev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-slate-800 transition-all duration-300 enabled:cursor-pointer enabled:hover:border-indigo-600 enabled:hover:bg-indigo-600 enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-100"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex items-center">
                {Array.from({ length: nav.dots }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to project ${i + 1}`}
                    aria-current={nav.active === i}
                    onClick={() => scrollToIndex(i)}
                    className="flex h-6 cursor-pointer items-center px-1"
                  >
                    <span
                      className={`block h-2.5 rounded-full transition-all duration-300 ${
                        nav.active === i
                          ? "w-6 bg-indigo-600"
                          : "w-2.5 bg-slate-300 dark:bg-slate-700"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                aria-label="Next project"
                onClick={() => scrollByStep(1)}
                disabled={!nav.canNext}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-slate-800 transition-all duration-300 enabled:cursor-pointer enabled:hover:border-indigo-600 enabled:hover:bg-indigo-600 enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-100"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
