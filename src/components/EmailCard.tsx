"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

const EMAIL = "saif.shabir12@gmail.com";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Project inquiry")}`;

export default function EmailCard() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the visitor can still click the email link itself
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch">
      <a
        href={MAILTO}
        className="group relative flex min-w-0 flex-1 cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-300 hover:border-indigo-600 sm:p-8 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500"
      >
        {/* Fill wipe */}
        <span
          aria-hidden
          className="absolute inset-0 origin-left scale-x-0 bg-indigo-600 transition-transform duration-500 ease-out group-hover:scale-x-100"
        />

        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white dark:bg-indigo-400/10 dark:text-indigo-300">
          <Mail size={24} />
        </div>

        <div className="relative min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-500 transition-colors duration-300 group-hover:text-indigo-100 dark:text-slate-400">
            Email me
          </p>
          <p className="mt-1 text-base font-bold break-all text-slate-900 transition-colors duration-300 group-hover:text-white sm:text-xl lg:text-2xl dark:text-white">
            {EMAIL}
          </p>
        </div>

        {/* Arrow swap */}
        <span className="relative hidden h-6 w-6 shrink-0 overflow-hidden text-slate-400 transition-colors duration-300 group-hover:text-white sm:block">
          <ArrowUpRight
            size={24}
            aria-hidden
            className="absolute inset-0 transition-transform duration-300 ease-out group-hover:translate-x-full group-hover:-translate-y-full"
          />
          <ArrowUpRight
            size={24}
            aria-hidden
            className="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
          />
        </span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-300 px-6 py-4 font-semibold text-slate-800 transition-colors duration-300 hover:border-indigo-600 hover:bg-indigo-600 hover:text-white dark:border-slate-700 dark:text-slate-100 dark:hover:border-indigo-500 dark:hover:bg-indigo-600"
      >
        {copied ? <Check size={18} /> : <Copy size={18} />}
        {copied ? "Copied" : "Copy email"}
      </button>

      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
