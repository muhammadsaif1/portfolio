import {
  Globe,
  Layers,
  LayoutDashboard,
  Rocket,
  Server,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";

type Service = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

const services: Service[] = [
  {
    title: "Business Websites",
    description:
      "Fast, SEO-friendly websites that look great on every device and turn visitors into customers.",
    Icon: Globe,
  },
  {
    title: "Full-Stack Web Apps",
    description:
      "Complete products with Next.js or React on the front and Node.js with MongoDB behind them.",
    Icon: Layers,
  },
  {
    title: "Admin Dashboards",
    description:
      "Clean dashboards to manage content, users and data, with role-based access built in.",
    Icon: LayoutDashboard,
  },
  {
    title: "APIs & Backend",
    description:
      "Secure, well-structured REST APIs and database design that stay reliable as you grow.",
    Icon: Server,
  },
  {
    title: "Auth & Integrations",
    description:
      "JWT authentication, file uploads, email, and payment gateway integrations done properly.",
    Icon: ShieldCheck,
  },
  {
    title: "Deployment & Support",
    description:
      "Your project goes live on reliable hosting, and I stay available for fixes and improvements.",
    Icon: Rocket,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-slate-50 py-20 sm:py-28 dark:bg-slate-900/40"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-screen-2xl">
        <SectionHeading
          eyebrow="Services"
          title="What I can build for you"
          description="From a first idea to a live product, here is how I can help your business."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, Icon }) => (
            <SpotlightCard key={title}>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 transition-transform duration-700 group-hover:rotate-[360deg] dark:bg-indigo-400/10 dark:text-indigo-300">
                <Icon size={24} />
              </div>
              <h3 className="mt-5 text-lg font-bold sm:text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {description}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
