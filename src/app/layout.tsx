import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SplashScreen from "@/components/SplashScreen";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Muhammad Saif | Full-Stack Web Developer",
  description:
    "Full-stack web developer building fast, scalable web apps with Next.js, React, Node.js and MongoDB.",
};

// Runs before the page paints, so there is no white flash for dark users
const themeScript = `(function(){try{var s=localStorage.getItem("theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}try{var r=document.documentElement;if(!sessionStorage.getItem("splash-seen")&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){r.classList.add("splash-active");setTimeout(function(){r.classList.remove("splash-active");},8000);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${inter.className} bg-white text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100`}
      >
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}
