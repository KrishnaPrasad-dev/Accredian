# Accredian Enterprise Page Clone

This project recreates the Accredian Enterprise landing experience using Next.js App Router, reusable React components, and Tailwind CSS.

## Live Scope Implemented

- Full landing page flow (hero to footer)
- Sticky navigation with active section highlighting
- Responsive layout for mobile, tablet, and desktop
- Reusable section components and shared data config
- FAQ category switch + accordion interaction
- Testimonial and CTA sections
- Lead capture form integrated with a mock API route (`/api/enquiry`)

## Tech Stack

- Next.js 16 (App Router)
- React 19 functional components + hooks
- Tailwind CSS 4
- TypeScript

## Project Structure

- `app/page.tsx`: Page entry
- `components/enterprise/enterprise-page.tsx`: Main UI composition and interactions
- `components/enterprise/enterprise-data.ts`: Reusable content/data for all sections
- `components/enterprise/use-active-section.ts`: Hook for active nav highlighting
- `app/api/enquiry/route.ts`: Mock API integration for lead form

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Build and Lint

```bash
npm run lint
npm run build
```

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository into Vercel.
3. Keep default framework settings (Next.js).
4. Deploy.

## Approach Taken

- Broke page into semantic sections matching the provided screenshots.
- Kept content-driven UI by storing repeated values (cards, FAQs, metrics, steps) in one data file.
- Implemented section-aware sticky navigation using `IntersectionObserver` in a custom hook.
- Added a mock API endpoint and connected it to a real submit flow in the footer enquiry form.

## AI Usage Explanation

### Where AI helped

- Bootstrapping project structure and component architecture
- Converting screenshot layout into reusable React/Tailwind sections
- Generating initial content/data models for repeatable cards and FAQs
- Creating API route and form submission flow scaffolding
- Refining responsive behavior and spacing consistency

### What was modified/improved manually

- Section ordering and content tuning to align with screenshot flow
- UI hierarchy, spacing, and typography adjustments for readability
- Final wording and structure in README for submission completeness
- Manual review and cleanup for consistent naming and component reuse

## Improvements With More Time

- Exact visual parity with original imagery/icons by adding curated local assets
- Advanced animations and transitions between section states
- Server-side persistence for enquiries (database + dashboard)
- Form validation with schema library and richer error states
- Lighthouse optimization pass and visual regression checks
