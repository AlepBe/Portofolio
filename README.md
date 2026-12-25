# Alif Salsabil Salam — Web Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Portfolio-portofolio--alifsalsabilsalam.vercel.app-2463EB?style=flat&logo=vercel&logoColor=white)](https://portofolio-alifsalsabilsalam.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-080D18?style=flat&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-080D18?style=flat&logo=react&logoColor=78B7FF)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-080D18?style=flat&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-080D18?style=flat&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-080D18?style=flat&logo=framer&logoColor=white)](https://www.framer.com/motion/)

Personal Web Developer portfolio website for **Alif Salsabil Salam**, an Informatics Engineering student at **Sriwijaya University** (est. 2025).

**Live Website:** [https://portofolio-alifsalsabilsalam.vercel.app](https://portofolio-alifsalsabilsalam.vercel.app)

Designed with a **Creative Developer / Editorial Tech** dark navy blueprint aesthetic, the site presents authentic technical capabilities, academic foundation, professional & community experience, and in-depth case studies for two featured full-stack web projects—each preserving its own native brand identity.

---

## Table of Contents

- [Highlights](#highlights)
- [Featured Projects](#featured-projects)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration & Content Editing](#configuration--content-editing)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Contact](#contact)

---

## Highlights

- **Editorial Typography System**: Pairs **Bricolage Grotesque** for expressive display headlines, **IBM Plex Sans** for readable interface copy, and **IBM Plex Mono** for technical indices, coordinates, and stack metadata.
- **Technical Blueprint Aesthetic**: Layered dark navy surfaces (`#080D18`–`#192B42`), subtle 12-column blueprint grid overlays, crosshair registration markers, and fine grain texture.
- **Smooth & Accessible Motion**: Powered by Framer Motion with scroll-triggered reveals, animated blueprint lines, rolling stat counters, shared `layoutId` tab transitions, magnetic CTA interactions, and full `prefers-reduced-motion` compliance (`<MotionConfig reducedMotion="user">`).
- **Authentic Project Branding**:
  - **TELLINTERN** preserves its **Red (`#D60000`) & Dark Navy (`#071A2D`)** attendance platform identity.
  - **SIGAP UMKM** preserves its **Blue (`#416B9D` / `#6D9BCA`) & Deep Navy (`#08172B`)** fintech ecosystem identity with a gold competition recognition accent.
- **Dedicated Interactive Case Studies**: Full-page case studies (`/projects/tellintern` and `/projects/sigap-umkm`) featuring desktop/mobile screenshot galleries, device filter tabs, and a keyboard-accessible full-screen Lightbox viewer.
- **Responsive & Accessible**: Built for desktop (`1440px`), tablet (`1024px`), and mobile (`390px`) viewports with semantic landmarks, skip-to-content navigation, visible focus states, and zero horizontal overflow.

---

## Featured Projects

| Project | Description | Core Stack | Recognition / Live Link |
| :--- | :--- | :--- | :--- |
| **TELLINTERN** | Web-based internship attendance management platform featuring GPS office radius validation, QR Code check-in, face enrollment & recognition API integration, attendance history filtering, and progress monitoring. | Next.js, TypeScript, Supabase, Python API, Vercel | [Live Demo](https://absensi-magangbs.vercel.app/) |
| **SIGAP UMKM** | Digital financial ecosystem concept supporting UMKM digital bookkeeping, transaction data transformation, alternative credit readiness scoring & simulator, financial literacy modules, and a financing marketplace. | Next.js 14.1, React 18, TypeScript 5, PostgreSQL, Prisma 5, NextAuth.js 4, Zod, Tailwind CSS 3, Radix UI, Recharts | **2nd Place — National Essay Competition**, The 10th National Economics and Management Olympiad, IPB University (2026) · [Live Demo](https://sigap-umkm.vercel.app/) |

---

## Tech Stack

| Category | Technology |
| :--- | :--- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Library | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion |
| Icons | Lucide React + Custom Brand SVGs |
| Fonts | `next/font/google` (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono) |
| Linting | ESLint (`eslint-config-next`) |

---

## Project Structure

```text
.
├── public/
│   └── images/
│       ├── alif-cutout.png              # Transparent portrait cutout
│       ├── tellintern/                  # TELLINTERN desktop & mobile documentation
│       └── sigap/                       # SIGAP UMKM desktop & mobile documentation
├── src/
│   ├── app/
│   │   ├── globals.css                  # Theme tokens, blueprint grid & grain utilities
│   │   ├── layout.tsx                   # Fonts, viewport metadata, scroll progress & MotionProvider
│   │   ├── page.tsx                     # Main portfolio landing page
│   │   └── projects/
│   │       ├── tellintern/page.tsx      # TELLINTERN dedicated case study route
│   │       └── sigap-umkm/page.tsx      # SIGAP UMKM dedicated case study route
│   ├── components/
│   │   ├── Navbar.tsx                   # Sticky navigation bar + mobile drawer
│   │   ├── Hero.tsx                     # Asymmetrical editorial hero
│   │   ├── AboutMe.tsx                  # Personal profile & static developer profile card
│   │   ├── Statistics.tsx               # Four-column animated counters
│   │   ├── TechnicalSkills.tsx          # 12-column Bento skills grid
│   │   ├── DevelopmentFocus.tsx         # 3x2 Areas of Development matrix
│   │   ├── EducationJourney.tsx         # Horizontal/vertical education timeline
│   │   ├── ExperienceSection.tsx        # Professional & Development Experience timeline
│   │   ├── FeaturedProjects.tsx         # TELLINTERN & SIGAP UMKM interactive showcase cards
│   │   ├── DevelopmentApproach.tsx      # Editorial 3-step sequential ledger
│   │   ├── ContactCTA.tsx               # Wide navy/blue collaboration banner
│   │   ├── ContactSection.tsx           # Direct contact channels with copy-email support
│   │   ├── Footer.tsx                   # 4-column editorial footer + oversized watermark
│   │   ├── TellInternCaseStudy.tsx      # TELLINTERN detailed case study view
│   │   ├── SigapCaseStudy.tsx           # SIGAP UMKM detailed case study + recognition section
│   │   ├── ProjectGallery.tsx           # Responsive screenshot gallery & keyboard lightbox
│   │   ├── BlueprintMotion.tsx          # Scroll progress bar, blueprint backdrop & cursor layer
│   │   ├── MotionPrimitives.tsx         # Reusable Framer Motion reveal & interaction primitives
│   │   └── SocialIcons.tsx              # Vector brand icons (GitHub, LinkedIn, Instagram)
│   └── data/
│       ├── portfolio.ts                 # Centralized editable identity, skills, education & experience
│       └── projects.ts                  # Centralized TELLINTERN & SIGAP UMKM case study data
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/AlepBe/Portofolio.git
cd Portofolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

---

## Configuration & Content Editing

All portfolio copy, links, experience periods, and project details are stored in centralized TypeScript data files:

- **`src/data/portfolio.ts`**:
  - Personal identity, navigation links, social URLs, skills, areas of development, education timeline, and `experienceEntries` (update `[ADD INTERNSHIP PERIOD]` and `[ADD EVENT PERIOD]` when exact dates are finalized).
- **`src/data/projects.ts`**:
  - Project overviews, tech stack tables, screenshot inventories, `personalContribution` editable fields for both TELLINTERN and SIGAP UMKM, and `sigapProject.recognition` (including optional `evidenceImage` for attaching an official award screenshot).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack. |
| `npm run build` | Creates an optimized production build and statically prerenders all routes. |
| `npm run start` | Serves the production build locally. |
| `npm run lint` | Runs ESLint across the codebase. |

---

## Deployment

This project is statically prerendered (`/`, `/projects/tellintern`, `/projects/sigap-umkm`) and ready for zero-configuration deployment on **Vercel**:

1. Push the repository to GitHub.
2. Import `AlepBe/Portofolio` in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`) and click **Deploy**.

---

## Contact

- **Email**: [alifsalsabil2@gmail.com](mailto:alifsalsabil2@gmail.com)
- **GitHub**: [github.com/AlepBe](https://github.com/AlepBe)
- **LinkedIn**: [linkedin.com/in/alif-salsabilsalam-223562349](https://www.linkedin.com/in/alif-salsabilsalam-223562349/)
- **Instagram**: [instagram.com/alif.salsabil](https://www.instagram.com/alif.salsabil/)

---

© 2026 **Alif Salsabil Salam**. All Rights Reserved.
