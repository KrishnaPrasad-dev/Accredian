# Accredian Enterprise Page — Assignment Submission

A partial clone of [enterprise.accredian.com](https://enterprise.accredian.com/) built as part of the Accredian Full Stack Developer Intern assignment.

**Live Demo:** https://accredian-assignment-omega.vercel.app/  
**GitHub:** https://github.com/KrishnaPrasad-dev/Accredian

---

## Overview

This project recreates the Accredian Enterprise landing page using Next.js App Router with a focus on clean component architecture, reusability, and responsive design. The goal was not pixel-perfect replication but a well-structured, maintainable implementation that reflects real production thinking.

---

## What's Built

| Section | Status |
|---|---|
| Sticky Navbar with active section highlight | ✅ |
| Hero with CTAs | ✅ |
| Stats / Track Record | ✅ |
| Partner Logo Strip | ✅ |
| Accredian Edge + Domain Expertise + Course Segmentation | ✅ |
| CAT Framework | ✅ |
| How It Works (3-step delivery) | ✅ |
| FAQ with category tabs + accordion | ✅ |
| Testimonials | ✅ |
| Lead Capture Form + `/api/enquiry` route | ✅ (Bonus) |
| Footer | ✅ |
| Fully Responsive (mobile + desktop) | ✅ |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Deployment:** Vercel

---

## Project Structure

```
├── app/
│   ├── page.tsx                  # Entry point
│   └── api/enquiry/route.ts      # Lead capture API route
├── components/
│   └── enterprise/
│       ├── enterprise-page.tsx   # Main page composition + state
│       ├── enterprise-data.ts    # Single source of truth for all content
│       ├── use-active-section.ts # IntersectionObserver hook for nav
│       ├── sections/             # One file per section component
│       └── ui/                   # Shared primitives (Card, SectionHeading)
```

---

## Setup Instructions

```bash
# 1. Clone the repo
git clone https://github.com/KrishnaPrasad-dev/Accredian.git
cd Accredian

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
http://localhost:3000
```

```bash
# Build for production
npm run build

# Lint
npm run lint
```

---

## Approach Taken

**Component architecture first** — before writing any UI, I mapped the reference site into discrete sections and planned the component tree. Every section is isolated, every repeated value lives in `enterprise-data.ts`.

**Data-driven UI** — FAQs, stats, domains, testimonials, partners are all driven from a single data file. Changing content means changing one place, not hunting through JSX.

**Custom hook for nav** — built `useActiveSection` using `IntersectionObserver` to highlight the correct nav item as the user scrolls, without any scroll event listeners.

**Bonus feature** — implemented the lead capture form with a real Next.js API route at `/api/enquiry` that validates and processes form submissions. Easy to wire to MongoDB or any database with minimal changes.

---

## AI Usage

I used AI tools actively throughout this project as required. Here's an honest breakdown:

### Cursor (Claude Haiku) — primary AI tool
- Generated initial section components from screenshots of the reference site
- Scaffolded the API route and form submission logic
- Suggested responsive Tailwind class combinations for complex layouts

### GitHub Copilot — secondary
- Autocomplete while editing and tweaking components
- Helped with TypeScript type definitions

### What I manually did
- **Restructured** AI-generated monolithic components into the reusable `sections/` + `ui/` architecture
- **Fixed** a critical icon rendering bug — Cursor generated `{ICON_MAP[domain.icon]}` which rendered the component object instead of JSX. Fixed by extracting into a capitalized `const Icon` variable
- **Debugged** FAQ category mismatch where AI used hardcoded tab labels instead of pulling from the data file
- **Fixed** testimonials only rendering 2 out of 4 entries
- **Added** graceful L&T logo fallback since the asset was unavailable
- **Wrote** all data in `enterprise-data.ts` manually to match the reference site content
- **Reviewed and cleaned** every AI-generated file for naming consistency, unused imports, and code structure

> AI was the labor. Architecture, debugging, and decisions were mine.

---

## Improvements With More Time

- **Framer Motion animations** — scroll-triggered fade-ins, staggered card entrances, counter animation on stats
- **MongoDB integration** — persist lead form submissions with a proper schema instead of the current mock handler
- **Form validation** — Zod schema + react-hook-form for proper error states and UX
- **Closer visual parity** — source original assets and fonts to match the reference more precisely
- **Lighthouse audit** — optimize images, improve CLS and LCP scores
- **Testing** — basic component tests with Jest + React Testing Library

---

## Notes

- Next.js version shown as 16.2.4 in build output is the Turbopack internal version — the actual Next.js version is 15
- All images either sourced from the original site assets or Unsplash for placeholder purposes
