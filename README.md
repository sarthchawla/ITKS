<div align="center">

<!-- Hero Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:111111,55:3A2E1F,100:B08D57&height=220&section=header&text=ITKS&fontSize=84&fontColor=F5EFE6&fontAlignY=35&desc=Infinity%20Turnkey%20Solutions%20%E2%80%A2%20Interiors%20%E2%80%A2%20Architecture%20%E2%80%A2%20Contracting&descSize=17&descColor=D8C7A8&descAlignY=56&animation=fadeIn" width="100%" alt="ITKS — Infinity Turnkey Solutions" />

<br />

<!-- Tagline -->
<p>
  <strong>Turnkey spaces, designed and delivered end to end.</strong><br />
  The official website of <strong>Infinity Turnkey Solutions</strong> — interiors, architecture,
  project management and contracting under one roof.
</p>

<!-- Live + Tech Badges -->
<p>
  <a href="https://itks.in"><img src="https://img.shields.io/badge/Live_itks.in-111111?style=for-the-badge&logo=googlechrome&logoColor=B08D57" alt="Live site: itks.in" /></a>
  <img src="https://img.shields.io/badge/Next.js_13-111111?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 13" />
  <img src="https://img.shields.io/badge/React_18-111111?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-111111?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_3-111111?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS 3" />
  <img src="https://img.shields.io/badge/Framer_Motion-111111?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

<!-- Status Badges -->
<p>
  <img src="https://img.shields.io/badge/status-live-B08D57?style=flat-square" alt="Status: live" />
  <img src="https://img.shields.io/badge/responsive-mobile_%2B_desktop-3A2E1F?style=flat-square" alt="Responsive: mobile and desktop" />
  <img src="https://img.shields.io/badge/deploy-GitHub_Pages-111111?style=flat-square&logo=github&logoColor=white" alt="Deploy: GitHub Pages" />
</p>

</div>

---

<br />

## Overview

This repository contains the company website for **ITKS — Infinity Turnkey Solutions**,
founded by **Amit Chawla**. ITKS is an interiors, architecture, project-management and
contracting firm: instead of handing a client between a designer, a project manager and a
contractor, the same team takes a space from first drawing to final handover.

The site presents the firm's services, its project portfolio across sectors, and a direct
route to enquire — built as a fast, fully static Next.js site so it loads quickly on the
phones most visitors arrive on.

**Live site:** [itks.in](https://itks.in)

<br />

## What ITKS Does

| Service | What it covers |
|---|---|
| **Interior Design** | Space planning, finishes, furniture and styling for homes, offices and hospitality spaces |
| **Architecture Design** | Building and spatial design, from concept through to working drawings |
| **Project Management** | Planning, coordination, budgeting and on-site supervision through delivery |
| **Contracting** | Execution on site, including MEP, finishing and general contracting |

### Sectors & Selected Projects

Projects listed on the site span four sectors:

| Sector | Examples listed on the site |
|---|---|
| **Residential** | Orris Infrastructure apartment interiors (Gurgaon), Palam Vihar |
| **Commercial** | Bentex Office, Godrej GCRG Office, Rozana Mart |
| **Hospitality & Entertainment** | Neemrana Hotel, Zythos Loft Bar and Brew, Blast (Entertainland Mall / JMD) |
| **Healthcare** | Apollo Hospital, Sector 28 |

> Project names above are as listed in the site's portfolio. Photography and project
> details on the live site are being progressively replaced with verified, first-party
> material.

<br />

## Site Sections

| Route | Page | Description |
|---|---|---|
| `/` | **Home** | Hero, services overview, featured work and enquiry call-to-action |
| `/about` | **About** | Company story, founder and values |
| `/services` | **Services** | The four service lines, process and what each engagement includes |
| `/projects` | **Projects** | Portfolio, filterable by sector category |
| `/contact` | **Contact** | Enquiry form, phone, email and working hours |
| `/privacy` | **Privacy** | Privacy policy |

<br />

## Tech Stack

<div align="center">

| Layer | Technology |
|---|---|
| **Framework** | Next.js 13.5 (App Router, static export) |
| **Language** | TypeScript 5 + React 18 |
| **Styling** | Tailwind CSS 3.3, PostCSS (nesting, autoprefixer), Tailwind Typography |
| **Animation** | Framer Motion 10 |
| **Icons** | Lucide React |
| **Content** | Contentlayer + MDX (`@next/mdx`, remark-gfm, rehype slug/autolink/pretty-code) |
| **Typography** | Inter + CalSans (display) |
| **Tooling** | Rome (lint/format), pnpm |
| **Hosting** | GitHub Pages (custom domain via `CNAME`) |

</div>

<br />

## Project Structure

```
ITKS/
├── app/
│   ├── page.tsx                  # Home
│   ├── layout.tsx                # Root layout (fonts, metadata, nav/footer)
│   ├── about/page.tsx            # About the company & founder
│   ├── services/page.tsx         # Services & process
│   ├── projects/page.tsx         # Portfolio (filterable by category)
│   ├── contact/page.tsx          # Enquiry form & contact details
│   ├── privacy/page.tsx          # Privacy policy
│   ├── components/
│   │   ├── nav.tsx               # Site navigation
│   │   ├── hero.tsx              # Home hero
│   │   ├── card.tsx              # Generic card
│   │   ├── service-card.tsx      # Service summary card
│   │   ├── project-card.tsx      # Portfolio project card
│   │   ├── testimonial.tsx       # Testimonial block
│   │   ├── particles.tsx         # Animated background particles
│   │   ├── theme-toggle.tsx      # Light/dark toggle
│   │   └── mdx.tsx               # MDX rendering components
│   └── context/
│       └── theme-context.tsx     # Theme state
├── public/
│   ├── favicon.png
│   └── fonts/CalSans-SemiBold.ttf
├── types/mdx.d.ts
├── util/mouse.ts
├── contentlayer.config.js        # Contentlayer document types
├── mdx-components.tsx
├── next.config.mjs               # output: "export" (static site)
├── tailwind.config.js
├── global.css
├── CNAME                         # Custom domain: itks.in
└── .github/workflows/nextjs.yml  # Build & deploy to GitHub Pages
```

<br />

## Getting Started

### Prerequisites

- **Node.js** 20 (as used by the deployment workflow)
- **pnpm** 9

### Install & Run

```bash
# Clone the repository
git clone https://github.com/sarthchawla/ITKS.git
cd ITKS

# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

```bash
# Production build — static export to ./out
pnpm build

# Format / lint (Rome)
pnpm fmt
```

> The site is configured with `output: "export"` in `next.config.mjs`, so `pnpm build`
> produces a fully static site in `./out` that can be served by any static host.
> `pnpm start` is available from the default Next.js scripts, but the exported `./out`
> folder is what gets deployed.

<br />

## Deployment

The site deploys to **GitHub Pages** on the custom domain **itks.in**:

1. A push to `main` (or a manual run from the Actions tab) triggers
   `.github/workflows/nextjs.yml` — *Deploy Next.js site to Pages*.
2. The workflow sets up pnpm 9 + Node 20, runs `pnpm install` and `pnpm build`,
   and uploads the static export (`./out`) as the Pages artifact.
3. `actions/deploy-pages` publishes it; the `CNAME` file at the repo root binds the
   deployment to `itks.in`.

A `dev` deploy mode is also available via workflow dispatch, which builds unminified
JavaScript with source maps for debugging.

<br />

## Contact

For project enquiries, reach ITKS directly:

<div align="center">

<p>
  <a href="https://itks.in"><img src="https://img.shields.io/badge/itks.in-111111?style=for-the-badge&logo=googlechrome&logoColor=B08D57" alt="Website: itks.in" /></a>
  <a href="mailto:info@itks.in"><img src="https://img.shields.io/badge/info@itks.in-111111?style=for-the-badge&logo=gmail&logoColor=B08D57" alt="Email: info@itks.in" /></a>
  <a href="tel:+919999207909"><img src="https://img.shields.io/badge/%2B91--9999--207--909-111111?style=for-the-badge&logo=whatsapp&logoColor=B08D57" alt="Phone: +91-9999-207-909" /></a>
</p>

</div>

<br />

## Licence

This repository is distributed under the terms in [`LICENSE`](./LICENSE) (MIT).
Company name, branding and project content belong to Infinity Turnkey Solutions.

---

<div align="center">

<br />

**ITKS — Infinity Turnkey Solutions** · Interiors · Architecture · Project Management · Contracting

<br />

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:B08D57,55:3A2E1F,100:111111&height=100&section=footer" width="100%" alt="" />

</div>
