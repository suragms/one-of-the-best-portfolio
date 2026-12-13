# CLAUDE.md — Surag's Portfolio

Personal developer portfolio for **Surag M S** — full-stack developer and founder of Surag Dev Studio.

**Live Site**: Firebase Hosting
**Admin**: `/adminsurag2026`

---

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (port 8080) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint check |
| `npm run favicon` | Generate favicon assets |

---

## Tech Stack

- **Build**: Vite 5 + React 18 + TypeScript
- **Routing**: React Router DOM 6
- **Styling**: Tailwind CSS 3.4 + shadcn/ui
- **Animation**: Framer Motion
- **State**: TanStack Query
- **Icons**: Lucide React
- **Theme**: next-themes (dark default)

---

## Architecture

```
src/
├── pages/           # Route components (Index, About, Projects, etc.)
├── components/      # Reusable UI + page sections
│   └── ui/          # shadcn/ui components
├── data/            # Static data (projects, skills, experience, etc.)
├── lib/             # Utilities (cn(), analyticsStore)
└── hooks/           # Custom React hooks
public/              # Static assets, images
```

---

## Key Files

| File | Purpose |
|------|---------|
| `src/App.tsx` | Root component, route definitions |
| `src/main.tsx` | Entry point |
| `vite.config.ts` | Vite config with `@` alias to `./src` |
| `tailwind.config.ts` | Custom theme colors (portfolio-primary, portfolio-dark) |
| `src/data/projects.ts` | Project portfolio data |
| `src/data/skills.ts` | Skills with proficiency levels |
| `src/lib/analyticsStore.ts` | Page view + session tracking |

---

## Code Style

- **Components**: Functional components with hooks only
- **Exports**: Default exports for pages/components
- **Naming**: PascalCase for components, camelCase for utilities
- **Styling**: Tailwind classes, use `cn()` helper for conditionals
- **Types**: TypeScript strict mode, explicit return types on utilities
- **Lazy loading**: Use `React.lazy()` for Blog and ProjectDetail pages

---

## Routing

| Route | Component | Notes |
|-------|-----------|-------|
| `/` | Index | Homepage |
| `/about` | About | About + Experience + Education |
| `/projects` | Projects | Project gallery |
| `/projects/:slug` | ProjectDetail | **Lazy loaded** |
| `/blog` | Blog | **Lazy loaded** |
| `/contact` | Contact | Contact form |
| `/feedback` | Feedback | Feedback form |
| `/resources` | Resources | Resources page |
| `/adminsurag2026` | Admin | Analytics dashboard (hidden) |

---

## Styling Conventions

### Custom Colors (in `tailwind.config.ts`)
- `portfolio-primary`: #1A56A4
- `portfolio-dark`: #0F172A
- `portfolio-card`: #1E293B
- `portfolio-accent`: #3B82F6
- `portfolio-success`: #22C55E

### Theme
- **Default**: Dark mode (`defaultTheme="dark"` in App.tsx)
- **Animations**: Use `animate-fade-in`, `animate-blob`, or Framer Motion
- **Responsive**: Mobile-first with Tailwind breakpoints

---

## Data Patterns

Static data lives in `src/data/*.ts`:
- `projects.ts` — Project items with slug, title, description, tags
- `skills.ts` — Technical skills with proficiency %
- `experience.ts` — Work history
- `education.ts` — Academic background
- `certifications.ts` — Professional certs
- `site.ts` — Site metadata, social links

Import and iterate in components — keep UI separate from data.

---

## Gotchas

1. **Dark theme default** — Always test UI changes in dark mode first
2. **Admin route is hidden** — Don't expose `/adminsurag2026` in navigation
3. **Analytics tracking** — Every page view auto-tracks via `AnalyticsTracker` in App.tsx (except admin)
4. **Images** — Store in `public/` folder, reference with root path (e.g., `/hero.jpg`)
5. **Lazy loaded routes** — Blog and ProjectDetail use `React.lazy()` + Suspense
6. **Build output** — Goes to `dist/` (firebase.json serves `dist`)

---

## Deployment

**Platform**: Firebase Hosting

```bash
npm run build
firebase deploy
```

Build output directory: `dist/` (matches firebase.json)

---

## Adding New Features

### New Page
1. Create `src/pages/PageName.tsx`
2. Add route in `src/App.tsx`
3. Use `PageHero` component for consistent headers
4. Wrap content in `<main className="min-h-screen">`

### New Section Component
1. Create `src/components/SectionName.tsx`
2. Use Framer Motion for scroll animations
3. Import data from `src/data/`

### New Data
1. Add to appropriate `src/data/*.ts` file
2. Export interface for type safety
3. Import into consuming component
