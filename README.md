<h1 align="center" id="header">
  Mohammad Mohagheghian Portfolio
</h1>

<a href="https://mghn.info">
<img src=".github/assets/banner.jpg" alt="The home page of mghn.info: the name Mohammad Mohagheghian in large condensed type">
</a>

<div align="center">
<br/>
<a href="https://mghn.info">
<img src="app/icon.svg" alt="Logo" width="96" height="96">
</a>
<h4 align="center"><strong><a href="https://mghn.info">Software engineer, founder and product builder</a></strong></h4>
<p align="center">
  An editorial portfolio in English and Persian, with a 3D scroll journey and a CMS built in.
</p>
<p align="center">
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#roadmap">Roadmap</a> •
  <a href="#get-started">Get Started</a> •
  <a href="#documentation">Documentation</a> •
  <a href="#contact">Contact</a>
</p>
</div>

<h2 id="tech-stack">
🤖 Tech Stack
</h2>

<p>
<img src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,pnpm,vercel,docker,figma,git,github" alt="Next.js, React, TypeScript, Tailwind CSS, pnpm, Vercel, Docker, Figma, Git, GitHub">
</p>

<p>
<img alt="Sanity" src="https://img.shields.io/badge/Sanity-F03E2F?style=for-the-badge&logo=sanity&logoColor=white" />
<img alt="GSAP" src="https://img.shields.io/badge/GSAP-0AE448?style=for-the-badge&logo=greensock&logoColor=black" />
<img alt="Lenis" src="https://img.shields.io/badge/Lenis-151412?style=for-the-badge" />
<img alt="next-intl" src="https://img.shields.io/badge/next--intl-ff5a1f?style=for-the-badge" />
</p>

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Sanity for content (the panel runs on the site at `/studio`), GSAP and Lenis for motion, and next-intl for English and Persian (RTL).

<p align="right"><a href="#header">back to top</a></p>

<h2 id="roadmap">
🛣️ Roadmap
</h2>

See the open [issues](https://github.com/mohammad-mghn/portfolio/issues) for proposed features and known issues.

<p align="right"><a href="#header">back to top</a></p>

<h2 id="get-started">
🚀 Get Started
</h2>

Clone the repository:

```bash
git clone https://github.com/mohammad-mghn/portfolio.git
cd portfolio
```

Install the dependencies (the project uses [pnpm](https://pnpm.io)):

```bash
pnpm install
```

Start the dev server:

```bash
pnpm dev
```

Then open [http://localhost:3001](http://localhost:3001). The Persian site is at `/fa` and the content panel at `/studio`. Without a Sanity project the site runs on the typed seed content in `content/seed/`, so it works right after cloning.

Other commands:

```bash
pnpm build        # production build
pnpm preview      # production build served on http://localhost:3002 (measure speed here)
pnpm lint && pnpm typecheck
pnpm seed:check   # the seed content fits the CMS schema
pnpm cms:check    # the CMS path shows the same content as the seed, in both languages
```

<p align="right"><a href="#header">back to top</a></p>

<h2 id="documentation">
📖 Documentation
</h2>

### How content works

| Sanity connected? | The site reads from |
| --- | --- |
| No (`NEXT_PUBLIC_SANITY_PROJECT_ID` empty) | The typed seed in `content/seed/*.ts` |
| Yes | The Sanity dataset, updated live while a page is open |

Both go through the same interface in `lib/content/`, so the site always builds, with or without a CMS.

What lives where:

| Content | In the panel | In the seed |
| --- | --- | --- |
| Name, roles, links, booking link, SEO | Site settings | `site.ts` |
| Bio, "What I do", beliefs, quotes, numbers, education | About | `site.ts` |
| Each page's statement and closing contact text | Page texts | `pages.ts` |
| Jobs and roles (word for word from LinkedIn) | Experience | `journey.ts` |
| Projects and case studies | Projects | `projects.ts` |
| Co-founded products and their story | Ventures | `founding.ts` |
| The home-page journey | Journey | `journey.ts` |
| Recommendations, with portraits | Recommendations | `site.ts` |

Small interface strings (buttons, menu labels, table headers) live in `messages/en.json` and `messages/fa.json`.

#### The career model

- **Full-time jobs** (Nobar, RCOINX, Pishgaman Farda) are *Experience*, never projects.
- A **project** is one of: a product I co-founded, a client project, or open source / personal work. A client project points at the role it was built in (**Built at**), which is what shows as "Built at Pishgaman Farda" or "Freelance".
- The **journey** is a list of stops that only point at roles, ventures and projects. On the home page it has one stop per job or venture, oldest first, closing on a "Now" note; project cards are an optional small stop the panel still offers. Names, dates and covers are read from what a stop points at, so nothing is typed twice.

#### Editing in two languages

Every text field in the panel has English and فارسی side by side. English is required; where the Persian is empty the Persian site shows the English. Recommendations stay in their original English, with optional Persian translation fields.

### Connecting Sanity (one time)

1. Create a free project at [sanity.io/manage](https://www.sanity.io/manage) (or `pnpm sanity login`, then `pnpm sanity projects create`). Keep the `production` dataset **public**.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. Allow the panel's origins (with credentials):
   ```bash
   pnpm sanity cors add http://localhost:3001 --credentials
   pnpm sanity cors add https://YOUR-DOMAIN --credentials
   ```
4. Create an **Editor** token (Manage → API → Tokens), put it in `.env.local` as `SANITY_API_WRITE_TOKEN`, then:
   ```bash
   pnpm seed           # uploads images and adds every document that is missing
   ```
   `pnpm seed` never overwrites what you changed in the panel. `pnpm seed --force` replaces everything with the seed.
5. Open `http://localhost:3001/studio` and sign in.
6. For the live site: Manage → API → Webhooks → `POST https://YOUR-DOMAIN/api/revalidate` on create, update and delete, with a secret equal to `SANITY_REVALIDATE_SECRET`. Open pages update by themselves; the webhook refreshes everything else, including the resume PDF.

Persian copy was drafted for you: documents carry a **Needs review** checkbox in the panel.

### Deploying to Vercel

Import the repo in Vercel (framework: Next.js, package manager: pnpm) and set:

| Variable | Notes |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | optional; a production build uses `https://mghn.info` without it (set it if the main address is the `www` one). Canonical URLs, sitemap, share images |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | leave empty to ship on the seed |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2026-11-01` |
| `SANITY_REVALIDATE_SECRET` | same as the webhook secret |

The panel ships with the site at `https://YOUR-DOMAIN/studio`. Never add `SANITY_API_WRITE_TOKEN` to Vercel: it is only for `pnpm seed` on your machine.

### Running in Docker

```bash
docker compose up --build      # http://localhost:3001
```

`docker-compose.yml` reads the same variables from your shell or a `.env` file next to it. The `NEXT_PUBLIC_*` values are compiled into the site, so changing them means building again. The build needs network access (dependencies, and Sanity when a project is set); fonts are hosted in `public/fonts`. The container is self-contained: one Node process on port 3000, no database. Content still lives in Sanity's cloud, or in the seed when no project is set.

### Map

```
app/[locale]/            root layout (lang/dir, header, menu, Lenis), home and every page
app/[locale]/@modal/     intercepted /work/[slug] → case study overlay
app/studio/              the Sanity panel (own root layout)
app/api/revalidate/      webhook that refreshes the site after a publish
components/journey/      3D scroll journey (CSS 3D world + canvas thread, GSAP-scrubbed camera)
components/home/         home sections
components/work/         work list, case study, overlay
components/chrome/       header, menu, progress rail
content/seed/            typed seed content (from LinkedIn and the products' own sites)
sanity/                  schema, panel structure, client
lib/content/             content interface, both sources, the journey builder
scripts/                 seed, and the two offline checks
```

### Notes

- `package.json` (the `pnpm.overrides` field) pins `@sentry/*` to 11.12.0: `sanity@6.23` pulls `@sentry/react@11.13.0`, whose `@sentry/core@11.13.0` was never published. Remove the override once npm is fixed.
- Turbopack runs Tailwind only on non-module CSS (`next.config.ts`), so `*.module.css` keeps its scoping.
- The journey falls back to a plain grouped list for `prefers-reduced-motion` and before the page is interactive.
- Persian has its own type scale ("Persian type" in `app/globals.css`): Estedad for headings and text, Markazi Text for accent words, and the English faces for Latin words inside Persian text. Fonts and their licences are listed in `public/fonts/LICENSES.md`.
- Content marked `data-reveal` / `data-split` is visible without JavaScript; the motion code only hides what is still below the screen (`components/motion/ScrollReveals.tsx`).
- Measure speed on `pnpm preview`, never on `pnpm dev`: the dev server sends unminified code with debugging tools, so Lighthouse reports a slow LCP, Speed Index and TBT there that the real site does not have. Use an Incognito window, because browser extensions add to TBT.
- Two hover effects, both written for this site with no library and loaded on the first hover: the portrait ripples like cloth (`lib/effects/cloth.ts`, WebGL) and the contact title shears into colour-fringed tiles (`lib/effects/displace-text.ts`, plain DOM). Touch screens and reduced-motion users get the still versions.
- The "click me :)" box on the home page starts the agent build mode (`lib/swarm/`, loaded on the first click): as the visitor scrolls, agent cursors rebuild the page. It builds the blocks marked `data-reveal`, `data-split` or `data-swarm` (a kind, or `skip`); a new section is only part of it if it carries one of those. It hides content with browser animations only, never by changing the page. The agents work like designers in a design tool, on copies laid over the page (`lib/swarm/recipes.ts`): boxes are drawn as grey rectangles and styled, text is typed plain (with the odd typo) and then given its font, size, case and colour, heading lines and alike siblings (list items, chips, cards) are duplicated and retyped, pictures are dragged in.
- If a local production build shows old styles, the Turbopack build cache is stale: delete `.next/cache/turbopack` and build again (Vercel builds are not affected).
- Section spacing comes from two tokens in `app/globals.css`: `--space-section` (every light section pads with it, top and bottom) and `--space-band` (dark bands).

<p align="right"><a href="#header">back to top</a></p>

<h2 id="contact">
🦜 Contact
</h2>

<a href="https://mghn.info" target="_blank"><img alt="Website" src="https://img.shields.io/badge/mghn.info-ff5a1f?style=for-the-badge&logo=googlechrome&logoColor=white" /></a> <a href="mailto:vito.mohagheghian@gmail.com" target="_blank"><img alt="Email" src="https://img.shields.io/badge/Email-151412?style=for-the-badge&logo=gmail&logoColor=white" /></a> <a href="https://www.linkedin.com/in/mohammad-mohagheghian/" target="_blank"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" /></a> <a href="https://github.com/mohammad-mghn" target="_blank"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" /></a> <a href="https://x.com/mohammadmghn" target="_blank"><img alt="X" src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white" /></a> <a href="https://www.youtube.com/@mohammadmghn" target="_blank"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" /></a> <a href="https://www.instagram.com/mohammad.mohaghghian/" target="_blank"><img alt="Instagram" src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white" /></a> <a href="https://t.me/mohammadmghn" target="_blank"><img alt="Telegram" src="https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" /></a>

<p align="right"><a href="#header">back to top</a></p>
