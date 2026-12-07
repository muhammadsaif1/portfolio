"use client";

import { useState } from "react";
import Image from "next/image";
import { Code, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

type Category = "Next.js" | "React";

type Project = {
  title: string;
  description: string;
  category: Category;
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
];

const filters = ["All", "Next.js", "React"] as const;
type Filter = (typeof filters)[number];

export default function Projects() {
  const [active, setActive] = useState<Filter>("All");

  const visible =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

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

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <TiltCard key={project.title} className="h-full rounded-2xl">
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
          ))}
        </div>
      </div>
    </section>
  );
}
