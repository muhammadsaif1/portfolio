import {
  Database,
  Monitor,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

type SkillGroup = {
  title: string;
  Icon: LucideIcon;
  items: string[];
};

const groups: SkillGroup[] = [
  {
    title: "Frontend",
    Icon: Monitor,
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Framer Motion",
      "Vite",
    ],
  },
  {
    title: "Backend",
    Icon: Server,
    items: [
      "Node.js",
      "Express",
      "Next.js API Routes",
      "REST APIs",
      "JWT Auth",
      "Nodemailer",
    ],
  },
  {
    title: "Database & Cloud",
    Icon: Database,
    items: ["MongoDB", "Mongoose", "Cloudinary", "Vercel"],
  },
  {
    title: "Tools & AI",
    Icon: Wrench,
    items: ["Git", "GitHub", "Generative AI"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-50 py-20 sm:py-28 dark:bg-slate-900/40"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-screen-2xl">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I work with"
          description="The technologies I use to build complete, production-ready web apps."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {groups.map(({ title, Icon, items }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/60"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 transition-transform duration-700 group-hover:rotate-[360deg] dark:bg-indigo-400/10 dark:text-indigo-300">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="cursor-default rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
