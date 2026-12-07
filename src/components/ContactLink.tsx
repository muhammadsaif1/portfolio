import { ArrowUpRight } from "lucide-react";
import type { ComponentType } from "react";

type ContactLinkProps = {
  href: string;
  label: string;
  detail: string;
  Icon: ComponentType<{ className?: string }>;
};

export default function ContactLink({
  href,
  label,
  detail,
  Icon,
}: ContactLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex cursor-pointer flex-col gap-6 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-300 hover:border-indigo-600 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500"
    >
      {/* Fill wipe */}
      <span
        aria-hidden
        className="absolute inset-0 origin-left scale-x-0 bg-indigo-600 transition-transform duration-500 ease-out group-hover:scale-x-100"
      />

      <div className="relative flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white dark:bg-indigo-400/10 dark:text-indigo-300">
          <Icon className="h-5 w-5" />
        </div>

        {/* Arrow swap: one leaves, one arrives */}
        <span className="relative block h-5 w-5 overflow-hidden text-slate-400 transition-colors duration-300 group-hover:text-white">
          <ArrowUpRight
            size={20}
            aria-hidden
            className="absolute inset-0 transition-transform duration-300 ease-out group-hover:translate-x-full group-hover:-translate-y-full"
          />
          <ArrowUpRight
            size={20}
            aria-hidden
            className="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
          />
        </span>
      </div>

      <div className="relative min-w-0">
        <p className="font-bold text-slate-900 transition-colors duration-300 group-hover:text-white dark:text-white">
          {label}
        </p>
        <p className="mt-1 text-sm break-words text-slate-500 transition-colors duration-300 group-hover:text-indigo-100 dark:text-slate-400">
          {detail}
        </p>
      </div>
    </a>
  );
}
