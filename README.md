# AI Nexus Labs — Company Website

A premium, animated, responsive website for **AI Nexus Labs**, built with Next.js 15, TypeScript, Tailwind CSS v4, and Framer Motion.

Tagline: *From Idea to Deployment.*

## Tech Stack

- **Next.js 15** (App Router, TypeScript, `src/` directory)
- **Tailwind CSS v4** — design tokens defined in `src/app/globals.css`
- **Framer Motion** — scroll reveals, hero animations, counters
- **Lucide React** — icon set
- Fonts: **Poppins** (display) + **Inter** (body) via `next/font/google`

## Pages

`/` Home · `/services` · `/projects` · `/technologies` · `/pricing` · `/about` · `/testimonials` · `/faq` · `/contact` · `/blog`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

> Note: `next/font/google` fetches font files at build time and requires
> internet access. This is available on any normal machine or hosting
> provider (Vercel, Netlify, your laptop) — it was only unavailable inside
> the sandboxed environment this project was generated in.

## Project Structure

```
src/
  app/                 Route segments (one folder per page) + layout, metadata, sitemap, robots
  components/
    layout/            Navbar, Footer, PageHero, FloatingActions (WhatsApp/back-to-top), Preloader
    home/               Hero, Stats, Services, Domains, Process, Technologies, FeaturedProjects, WhyChooseUs, Testimonials, CTA
    projects/           Client-side searchable/filterable project gallery
    contact/            Contact form
    faq/                Accordion
    ui/                 Reusable primitives: Button, GlassCard, SectionHeading, AnimatedCounter, Reveal
  data/                 All site content (services, domains, process, technologies, projects, pricing, testimonials, faq, blog, site config)
  lib/                  cn() className helper
```

## Editing Content

Almost all text content lives in `src/data/*.ts` — edit those files rather than
the components to update services, projects, pricing, testimonials, FAQs, or
blog posts.

Contact details (phone, email, WhatsApp, location, social links) are centralized
in `src/data/site.ts`.

## Design Tokens

Defined in `src/app/globals.css`:

| Token | Value |
|---|---|
| `--color-navy` | `#071426` |
| `--color-royal` | `#0f4c81` |
| `--color-electric` | `#2d8cff` |
| `--color-gold` | `#f4c542` |

## Deploying

This project deploys cleanly to **Vercel** (recommended), Netlify, or any
Node.js host that supports Next.js 15.
