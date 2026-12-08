import Image from "next/image";
import {
  Award,
  Briefcase,
  Code,
  GraduationCap,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

type Highlight = {
  label: string;
  Icon: LucideIcon;
};

const highlights: Highlight[] = [
  { label: "Based in Pakistan", Icon: MapPin },
  { label: "Full-stack web developer", Icon: Code },
  { label: "Open to freelance & full-time", Icon: Briefcase },
];

// Update these numbers as you grow
const stats = [
  { value: "4+", label: "Years in web development" },
  { value: "15+", label: "Featured projects" },
  { value: "2", label: "Certificates" },
];

type Principle = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

const principles: Principle[] = [
  {
    title: "Responsive everywhere",
    description:
      "Every screen, from small phones to large monitors, gets the same polished experience.",
    Icon: Smartphone,
  },
  {
    title: "Details that build trust",
    description:
      "Clear states, smooth interactions and careful polish, because small details decide whether users trust a product.",
    Icon: ShieldCheck,
  },
  {
    title: "Clean, scalable code",
    description:
      "Well-structured TypeScript code that is easy to maintain and ready to grow with your business.",
    Icon: Code,
  },
  {
    title: "Clear communication",
    description:
      "You always know what is being built and where the project stands, from the first call to launch.",
    Icon: MessageCircle,
  },
];

type Credential = {
  title: string;
  issuer?: string;
  year?: string;
  Icon: LucideIcon;
};

// Edit this list to add or correct your certificates (issuer and year are optional)
const credentials: Credential[] = [
  {
    title: "Software Engineering",
    issuer: "Mehran University of Engineering and Technology (MUET), Jamshoro",
    year: "Graduated 2026",
    Icon: GraduationCap,
  },
  {
    title: "Generative AI Certificate",
    issuer: "PEC",
    Icon: Award,
  },
  {
    title: "Web Development Certificate",
    issuer: "Udemy",
    Icon: Award,
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-screen-2xl">
        <SectionHeading
          eyebrow="About"
          title="Get to know me"
          description="The developer behind the code: my experience, my work and how I approach every project."
        />

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Photo */}
          <div className="group relative mx-auto w-full max-w-sm pr-5 pb-5 lg:sticky lg:top-28 lg:col-span-2 lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 opacity-80 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-800">
                <Image
                  src="/saif.jpeg"
                  alt="Muhammad Saif"
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 24rem, 90vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Text */}
          {/* Text */}
          <div className="text-center lg:col-span-3 lg:text-left">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
              I&apos;m Muhammad Saif, a full-stack web developer with 4+ years
              of experience building things people trust.
            </h3>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              <p>
                I&apos;m a software engineer and a graduate of MUET, Jamshoro,
                based in Pakistan. For more than four years I have been building
                for the web, and today I work across the whole stack with
                Next.js, React, TypeScript, Node.js and MongoDB, from the
                interface your users see to the database behind it.
              </p>
              <p>
                In that time I have built everything from business websites to
                complete products. PakFundora is a crowdfunding platform for
                Pakistan, with an admin dashboard and secure authentication, and
                it was my final-year project. I also built a website for a West
                Africa-focused cold chain and clean-energy company, with a blog
                and a content admin panel, and a secure file sharing app with
                view-once links, expiry times, password protection and QR codes.
              </p>
              <p>
                I take on freelance work through Upwork and directly with
                clients, and I handle a project from the first idea through
                design, development, database and API work, and deployment, so
                you deal with one person who owns the result.
              </p>
              <p>
                I keep learning: I hold a Generative AI certificate from PEC and
                a web development certificate from Udemy, which helps me bring
                modern tools and AI-powered features into the apps I build. I am
                open to freelance projects and full-time roles.
              </p>
            </div>

            {/* Stats */}
            <dl className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center transition-colors duration-300 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/60"
                >
                  <dt className="order-2 mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
                    {label}
                  </dt>
                  <dd className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-2xl font-extrabold text-transparent sm:text-4xl dark:from-indigo-400 dark:to-fuchsia-400">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              {highlights.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                >
                  <Icon
                    size={16}
                    className="text-indigo-600 dark:text-indigo-300"
                  />
                  {label}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-8 inline-flex cursor-pointer items-center rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-500 hover:shadow-xl hover:shadow-indigo-500/40 active:translate-y-0"
            >
              Let&apos;s work together
            </a>
          </div>
        </div>

        {/* How I work */}
        <div className="mt-16 sm:mt-20">
          <h3 className="text-center text-xl font-bold sm:text-2xl">
            How I work
          </h3>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/60"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 transition-transform duration-700 group-hover:rotate-[360deg] dark:bg-indigo-400/10 dark:text-indigo-300">
                  <Icon size={24} />
                </div>
                <h4 className="mt-4 font-bold">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education & certifications */}
        <div className="mt-16 sm:mt-20">
          <h3 className="text-center text-xl font-bold sm:text-2xl">
            Education &amp; certifications
          </h3>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {credentials.map(({ title, issuer, year, Icon }) => (
              <div
                key={title}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/60"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 transition-transform duration-700 group-hover:rotate-[360deg] dark:bg-indigo-400/10 dark:text-indigo-300">
                  <Icon size={24} />
                </div>
                <div>
                  <h4 className="font-bold">{title}</h4>
                  {issuer && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {issuer}
                    </p>
                  )}
                  {year && (
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {year}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
