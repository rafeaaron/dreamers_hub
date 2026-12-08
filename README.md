# Dreamers Hub

A hub for dreamers to post what they've built, showcase designs and product ideas, and test them in a real-world setting. It also doubles as a portfolio for finished projects.

## Stack

- Next.js (App Router) with React and TypeScript
- Tailwind CSS v4 with shadcn/ui components (Base UI primitives)
- SF Pro Display and SF Mono, loaded from local font files
- next-themes for light and dark mode

## Structure

```
app/                     Routes (App Router). Root layout, home, 404, and page folders.
  portfolio/overview/    Route: /portfolio/overview
components/
  home/                  Home page sections
  layout/                Site header and footer
  shared/                Shared page components
  theme/                 Theme provider and toggle
  ui/                    shadcn/ui components
lib/
  fonts.ts               Font configuration
  projects.ts            Seed data for projects on the hub
  utils.ts               Shared helpers (cn)
styles/
  globals.css            Color tokens (palette, light and dark mode)
  tokens.css             Non-color tokens (typography, radius, layout, elevation)
  fonts/                 SF Pro and SF Mono font files
```

Route convention: pages live at `app/<feature>/<page>/page.tsx`, giving URLs of the form `/<feature>/<page>`.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `pnpm dev`: start the development server
- `pnpm build`: create a production build
- `pnpm start`: run the production build
- `pnpm lint`: run ESLint
