# Israel K. Nicodemus (`@izzytech254`) — Software Engineer Portfolio

Personal portfolio for **Israel K. Nicodemus (`@izzytech254`)** — Full-Stack & AI Software Engineer, UI/UX Designer, Tech Content Creator, and Marketing Lead at [Teclaws](https://teclaws.com), based in Nairobi, Kenya (BSc Computer Science, University of Eldoret).

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, **GSAP**, **Lenis**, and live **GitHub API** synchronization.

---

## Highlights & Features

- **Editorial Parallax Hero & Proof Metrics**: Multi-layered photo collage with subtle cursor depth, GSAP masked typography reveals, and animated proof counters across hackathon wins, Zindi global ranking, and shipped work.
- **3D WebGL Fly-Through Event Gallery**: Interactive Three.js / React Three Fiber 3D corridor showcasing community conferences, hackathons, and volunteering (GDG DevFest Nairobi, Kenya Tourism Board & Konza Technopolis Hackathon, PayHero UoE event, Standard Chartered Marathon, and Teclaws), complete with a **2D Grid fallback** for mobile/reduced-motion devices and a multi-photo/video **Lightbox**.
- **Live GitHub Repository Sync (`/api/github`)**: Automatically pulls live repository metadata (stars, forks, languages, homepages, push timestamps) from `github.com/Izzytech254` with server-side ISR caching and curated fallback data, plus interactive **Star**, **Fork**, **Share** (Web Share API + clipboard fallback), and expandable **Architecture & Notes** drawers.
- **Interactive Journey & Sticky Competitions Track**: Vertical milestone timeline (`#journey`) and a sticky horizontal scroll track (`#competitions`) highlighting Zindi (`#2` Public Leaderboard on Financial Stress Prediction), Kaggle, and hackathon wins (`HealthLens`, `LingoLens`, `Nandi Verse`).
- **Interactive Physics Skills Stage**: Cursor-repelling free-float stack arena on desktop with instant category filtering (`Frontend`, `Backend & Data`, `AI / ML`, `Cloud & DevOps`, `Design`, `Other`).
- **Search Engine Optimization (SEO)**: Dynamic `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, Open Graph & Twitter metadata, and Schema.org JSON-LD (`ProfilePage`, `Person`, `WebSite`, `ItemList`, `FAQPage`) targeting `Israel Nicodemus`, `izzytech254`, and `Software Engineer`.

---

## Featured Projects

| Project | Stack | Summary | Links |
| :--- | :--- | :--- | :--- |
| **MajiFlow** | TypeScript, PostgreSQL (Neon) | Drinking-water refill marketplace with station storefronts, SMS/email auth, and delivery/pickup tracking | [GitHub](https://github.com/Izzytech254/majiflow) |
| **Bias-Break** | TypeScript, Next.js | Interactive cognitive-bias and perspective-shift simulation aligned with UN SDG 5 | [GitHub](https://github.com/Izzytech254/Bias-Break) · [Live](https://biasbreak.vercel.app) |
| **Financial-Stress-Prediction** | Python, Machine Learning | Zindi challenge pipeline predicting customer financial stress (`0.7449` public score, `#2` leaderboard) | [GitHub](https://github.com/Izzytech254/Financial-Stress-Prediction) |
| **FixLens (`flex-lens`)** | TypeScript, Gemini Vision | Camera/screenshot Windows troubleshooter diagnosing error screens in plain English | [GitHub](https://github.com/Izzytech254/flex-lens) |
| **LingoLens** | Next.js, TypeScript, Amazon Nova, TTS | **Amazon Nova AI Hackathon Prize Winner** — camera-first object translation & pronunciation app | [GitHub](https://github.com/Izzytech254/Lingolens) · [Devpost](https://devpost.com/software/lingolens-ig5q7s) |
| **HealthLens** | React, TypeScript, Gemini 2.0 Flash | **Puffadders Hack Day Winner (Best Use of Gemini API)** — medication & food allergen scanner | [GitHub](https://github.com/dhecaptain/HealthLens) · [Live](https://health-lens-kappa.vercel.app/) |

---

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **3D & Motion**: [Three.js](https://threejs.org/), `@react-three/fiber`, `@react-three/drei`, [GSAP](https://gsap.com/), [Lenis](https://lenis.darkroom.engineering/), [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Project Structure

```text
├── app/
│   ├── api/github/route.ts    # Live GitHub repo API endpoint with fallback merge
│   ├── globals.css            # Tailwind v4 setup & custom utility animations
│   ├── layout.tsx             # Root metadata, fonts, and Schema.org JSON-LD
│   ├── manifest.ts            # Web App Manifest
│   ├── page.tsx               # Server entry fetching live GitHub projects (ISR 30m)
│   ├── robots.ts              # Dynamic robots.txt
│   └── sitemap.ts             # Dynamic XML sitemap
├── components/                # Modular UI, 3D scene, lightbox, and scroll sections
├── data/
│   └── portfolio.ts           # Single source of truth for bio, events, milestones & copy
├── hooks/                     # Accessibility & reduced-motion hooks
├── lib/
│   ├── github.ts              # GitHub REST API client & fallback merger
│   └── seo.ts                 # Dynamic site URL resolution & SEO helpers
└── public/                    # Static photos, event videos, and project illustrations
```

---

## Getting Started

### Prerequisites

- Node.js `20+`
- `npm` (or `bun`)

### Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on http://localhost:3000
npm run dev
```

### Production Build & Lint

```bash
npm run build
npm run lint
npm run start
```

### Environment Variables

All core features run out of the box with zero required secrets. Optional variables can be configured in `.env.local` (see `.env.example`):

- `APP_URL` / `NEXT_PUBLIC_SITE_URL` — Canonical deployment URL for SEO metadata, `sitemap.xml`, and `robots.txt`.
- `GEMINI_API_KEY` — Server-only key if extending AI endpoints.
- `INSTAGRAM_ACCESS_TOKEN` / `INSTAGRAM_USER_ID` — Optional Instagram Graph API credentials.

---

## Deploying to Vercel

1. Push this repository to GitHub (`github.com/Izzytech254/...`).
2. Import the repository in [Vercel](https://vercel.com/) with the **Next.js** framework preset.
3. Keep the default build command (`npm run build`) and deploy. Set `NEXT_PUBLIC_SITE_URL` if using a custom domain.

---

## Connect

- **Email**: [israelnicodemus10@gmail.com](mailto:israelnicodemus10@gmail.com)
- **GitHub**: [github.com/Izzytech254](https://github.com/Izzytech254)
- **Instagram**: [instagram.com/izzytech254](https://instagram.com/izzytech254)
- **X / Twitter**: [x.com/izzytech254](https://x.com/izzytech254)
- **Zindi**: [zindi.world/users/izzytech254](https://zindi.world/users/izzytech254)
- **Kaggle**: [kaggle.com/izzytech254](https://www.kaggle.com/izzytech254)
- **Devpost**: [devpost.com/Izzytech254](https://devpost.com/Izzytech254)
- **Company**: [teclaws.com](https://teclaws.com)
