# Muhammad Saif | Portfolio

A fast, responsive personal portfolio built to win clients and job offers. It presents my services, projects, skills, experience and contact details in one polished page, with a dark and light theme, hover-driven animations and a custom intro screen.

**Developer:** Muhammad Saif, full-stack web developer (4+ years of experience), based in Pakistan.

---

## Table of contents

- [Muhammad Saif | Portfolio](#muhammad-saif--portfolio)
  - [Table of contents](#table-of-contents)
  - [Features](#features)
  - [Tech stack](#tech-stack)
  - [Project structure](#project-structure)
  - [Getting started](#getting-started)
    - [Requirements](#requirements)
    - [Create the project from scratch](#create-the-project-from-scratch)
    - [Run locally](#run-locally)
    - [Scripts](#scripts)
  - [Customizing the content](#customizing-the-content)
    - [Adding a project](#adding-a-project)
    - [Colors](#colors)
  - [How the main features work](#how-the-main-features-work)
    - [Theme (dark and light)](#theme-dark-and-light)
    - [Splash screen](#splash-screen)
    - [Projects carousel](#projects-carousel)
    - [Section headings](#section-headings)
    - [Animations](#animations)
  - [Design principles](#design-principles)
  - [Deployment](#deployment)
  - [Troubleshooting](#troubleshooting)
  - [To-do list](#to-do-list)
  - [Contact](#contact)

---

## Features

- **Dark and light theme** with a toggle. It follows the visitor's system setting by default, remembers their choice, and has no flash on load.
- **Splash intro** with a liquid-filled **MS** logo, bubbles, stars and sparkles. It plays once per browser session and has a Skip button.
- **Sections:** Hero, Services, Projects, Skills, About, Contact and Footer.
- **Projects carousel** with filter buttons, swipe support, arrow buttons, dots and keyboard arrows. It shows 1 project on phones, 2 on tablets and 3 on large screens.
- **Animated section headings** from one shared component: per-letter colors, a hop wave, hover effects, floating stars and bubbles.
- **Hover-only animations** on cards and buttons (tilt, spotlight, fill wipe, spin). Nothing animates on scroll.
- **Contact without a form:** a `mailto:` link, a Copy email button, and links to LinkedIn, Instagram and Upwork.
- **Custom SVG logo and favicon** (hexagon badge with an M and S and a spark).
- **Fully responsive** from small phones to ultra-wide monitors.
- **Accessible:** pointer cursor on every clickable element, visible focus states, ARIA labels, and support for "reduce motion".

## Tech stack

| Area      | Technology                                             |
| --------- | ------------------------------------------------------ |
| Framework | Next.js (App Router)                                   |
| Language  | TypeScript                                             |
| Styling   | Tailwind CSS v4                                        |
| Icons     | lucide-react (plus custom inline SVGs for brand icons) |
| Fonts     | Inter (via `next/font`)                                |
| Hosting   | Vercel (recommended)                                   |

No UI library and no animation library are used. All animations are plain CSS.

## Project structure

```
portfolio/
├── public/
│   ├── saif.jpeg              # Photo used in the About section
│   └── projects/              # (optional) project screenshots
├── src/
│   ├── app/
│   │   ├── globals.css        # Tailwind import, dark mode, all custom animations
│   │   ├── icon.svg           # Browser tab icon (MS logo)
│   │   ├── layout.tsx         # Root layout, theme + splash init script
│   │   └── page.tsx           # Page that assembles every section
│   └── components/
│       ├── About.tsx          # Story, stats, how I work, certificates
│       ├── Contact.tsx        # Contact section
│       ├── ContactLink.tsx    # Social card with fill-wipe hover
│       ├── CurrentYear.tsx    # Footer year (client component)
│       ├── EmailCard.tsx      # Email link and Copy button
│       ├── Footer.tsx         # Footer with floating bubbles
│       ├── Hero.tsx           # First screen
│       ├── icons.tsx          # GitHub, LinkedIn, Instagram icons
│       ├── Logo.tsx           # MS logo (navbar and footer)
│       ├── Navbar.tsx         # Fixed navbar with mobile menu
│       ├── Projects.tsx       # Filter and carousel
│       ├── SectionHeading.tsx # Shared animated heading for every section
│       ├── Services.tsx       # What I offer
│       ├── Skills.tsx         # Tech stack groups
│       ├── SplashScreen.tsx   # Intro animation
│       ├── SpotlightCard.tsx  # Card with cursor-following glow
│       ├── ThemeToggle.tsx    # Dark and light switch
│       └── TiltCard.tsx       # Card with 3D tilt on hover
├── package.json
└── tsconfig.json
```

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Create the project from scratch

```bash
npx create-next-app@latest portfolio --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd portfolio
npm install lucide-react
```

Then add the files from the structure above. Make sure the code lives in `src/app` and `src/components`, and that there is **no** second `app` folder at the project root (see [Troubleshooting](#troubleshooting)).

### Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command         | What it does                  |
| --------------- | ----------------------------- |
| `npm run dev`   | Starts the development server |
| `npm run build` | Creates the production build  |
| `npm run start` | Runs the production build     |
| `npm run lint`  | Checks the code with ESLint   |

## Customizing the content

Almost everything is a simple list or constant at the top of a file.

| What to change                     | File                              | Where                             |
| ---------------------------------- | --------------------------------- | --------------------------------- |
| Name, headline, intro text         | `Hero.tsx`                        | Heading and paragraph             |
| Social links in the hero           | `Hero.tsx`                        | `socials` list                    |
| Services                           | `Services.tsx`                    | `services` list                   |
| Projects                           | `Projects.tsx`                    | `projects` list                   |
| Skills                             | `Skills.tsx`                      | `groups` list                     |
| Story, stats, principles           | `About.tsx`                       | Paragraphs, `stats`, `principles` |
| Certificates and education         | `About.tsx`                       | `credentials` list                |
| Photo                              | `public/saif.jpeg`                | Replace the file (keep the name)  |
| Email address                      | `EmailCard.tsx` and `Footer.tsx`  | `EMAIL` constant                  |
| Social links in Contact and Footer | `Contact.tsx`, `Footer.tsx`       | Link props and `socials` list     |
| Navbar links                       | `Navbar.tsx`                      | `links` list                      |
| Logo                               | `Logo.tsx` and `src/app/icon.svg` | SVG paths and gradient colors     |
| Page title and description         | `layout.tsx`                      | `metadata`                        |

### Adding a project

Copy this block into the `projects` list in `Projects.tsx`:

```tsx
{
  title: "Project name",
  description: "One or two sentences on what it does and who it is for.",
  category: "Next.js", // filter buttons are built from the categories automatically
  tags: ["Next.js", "MongoDB"],
  gradient: "from-sky-500 to-indigo-600",
  image: "/projects/project-name.png", // optional screenshot in /public/projects
  live: "https://example.com", // optional
  github: "https://github.com/muhammadsaif1/repo-name", // optional
},
```

The carousel controls appear automatically when there are more projects than fit on screen.

### Colors

The theme uses Tailwind's `indigo`, `fuchsia` and `slate` palettes with hardcoded classes. Dark mode styles use the `dark:` prefix. The logo and the splash screen use the hex values `#4f46e5` (indigo) and `#c026d3` (fuchsia).

## How the main features work

### Theme (dark and light)

- Tailwind dark mode is class based: `globals.css` declares `@custom-variant dark (&:where(.dark, .dark *));`.
- A small script in `layout.tsx` runs before the page paints. It reads `localStorage` (`theme`) or the system preference, then adds or removes the `dark` class on `<html>`. This prevents a white flash.
- `ThemeToggle.tsx` toggles the class and saves the choice in `localStorage`.

### Splash screen

- The script in `layout.tsx` adds the `splash-active` class to `<html>` only if `sessionStorage` has no `splash-seen` key and the visitor has not asked for reduced motion.
- `SplashScreen.tsx` plays for about 4.3 seconds, then closes with an iris effect and removes the class. A Skip button ends it early.
- `sessionStorage` is cleared when the tab or browser is closed, so the intro plays again only after the site was fully closed. A refresh does not replay it.
- An 8-second safety timer in the script removes the splash if anything goes wrong.
- To see it again while developing, delete `splash-seen` under **DevTools > Application > Session Storage**, or open a new incognito window.
- To change the length, edit `PLAY_MS` in `SplashScreen.tsx` and the `4.2s` of `.splash-progress` in `globals.css`.

### Projects carousel

- A horizontal scroll container with CSS scroll snapping, so swiping works natively on touch screens.
- Card width is set by breakpoint: full width on phones, half from `sm`, one third from `lg`.
- The arrows, dots and keyboard arrows scroll by one card. The buttons disable at the ends.
- Changing the filter returns the carousel to the first project.

### Section headings

`SectionHeading.tsx` is the single component behind every section title. It takes `eyebrow`, `title` and an optional `description`. Change it once and every section updates.

### Animations

All keyframes live in `globals.css`, grouped by feature (`splash-*`, `heading-*`, `bubble-*`). Hover effects use Tailwind utilities. A global rule at the end of the file shortens animations for visitors who prefer reduced motion. Keep that rule last in the file.

## Design principles

These were the requirements the site was built around:

1. A proper theme that switches between dark and light.
2. No slow scroll-reveal animations. Motion happens on hover, and some parts stay calm so users are not irritated.
3. Different sections use different effects (tilt, spotlight, fill wipe, carousel), and some parts have features other than animation.
4. `cursor-pointer` on every clickable element.
5. 100% responsive for small phones, tablets, laptops and very large screens, so every user gets the same experience.
6. Attention to detail so visitors trust the work.

## Deployment

The easiest option is [Vercel](https://vercel.com), which is free for personal projects.

1. Push the project to a GitHub repository.
2. On Vercel, choose **Add New > Project** and import the repository.
3. Keep the default settings (Vercel detects Next.js) and click **Deploy**.
4. To use your own domain, open **Settings > Domains** in the Vercel project and follow the DNS instructions.

Before going live, check the site on a phone and on a large monitor, in both themes, and update the [to-do list](#to-do-list) items below.

## Troubleshooting

**The theme toggle does nothing.**
Check that `<html>` gains and loses the `dark` class when you click the button (DevTools > Elements). Make sure `globals.css` starts with `@import "tailwindcss";` and the `@custom-variant dark` line, restart the dev server, and hard refresh with `Ctrl + Shift + R`.

**My code changes have no effect, or the page shows the default Next.js layout.**
There are probably two `app` folders. Next.js uses the one at the project root and ignores `src/app`. Keep only one.

**Hydration warning mentioning `cz-shortcut-listen`.**
A browser extension (such as ColorZilla) modifies the page before React loads. It is harmless and is silenced by `suppressHydrationWarning` on `<body>`.

**Error pointing at `new Date()` in the footer.**
Current time must not be read while the page is pre-built. The footer uses `CurrentYear.tsx` (a client component) for this reason. Do not call `new Date()` directly in a server component.

**The tab still shows the old icon.**
Delete `src/app/favicon.ico`, keep `src/app/icon.svg`, restart the server, then hard refresh or use an incognito window. Browsers cache tab icons aggressively.

**The splash screen does not appear.**
It only plays once per session. Delete `splash-seen` from Session Storage, or use a new incognito window. It is also skipped when the system has "reduce motion" turned on.

**The photo does not show.**
The file must be at `public/saif.jpeg` (lowercase, exact name). On Vercel, file names are case sensitive.

## To-do list

- [ ] Add the web projects from GitHub to the carousel.
- [ ] Confirm the real stack and features of ReturnUs and update its card (category, tags, description).
- [ ] Add screenshots for each project in `public/projects/` and set the `image` field.
- [ ] Add `github` links for projects that have public repositories.
- [ ] Confirm the live links for PakFundora and CryoChain.
- [ ] Add issuer and year details for the certificates, and any extra certificates.
- [ ] Deploy to Vercel and connect a custom domain.
- [ ] Final check on phone, tablet and large screens in both themes.

## Contact

- **Email:** saif.shabir12@gmail.com
- **LinkedIn:** [linkedin.com/in/muhammad-saif-b86173260](https://www.linkedin.com/in/muhammad-saif-b86173260/)
- **GitHub:** [github.com/muhammadsaif1](https://github.com/muhammadsaif1)
- **Instagram:** [@saifmemon.dev](https://www.instagram.com/saifmemon.dev)
- **Upwork:** [Hire me on Upwork](https://www.upwork.com/freelancers/~01e9642ba39e91a333)

---

&copy; Muhammad Saif. All rights reserved.
