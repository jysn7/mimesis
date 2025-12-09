# Mimesis Codebase Instructions

## Project Overview

**Mimesis** is a Next.js fullstack portfolio platform showcasing programming projects across multiple domains (networking, web development, microcontrollers, data science, mobile, AI/ML, security). It uses the **T3 Stack** with Drizzle ORM for database management and features dynamic filtering, pagination, and smooth animations.

## Architecture

### Core Structure
- **Frontend**: Next.js 15 with React 19, using client-side state (useState) for filtering
- **Database**: LibSQL (Turso) with Drizzle ORM for type-safe schema and migrations
- **Styling**: Tailwind CSS v4 with PostCSS, custom geometric animations via Framer Motion
- **Type Safety**: Strict TypeScript configuration with path aliases (`mimesiss/*` → `./src/*`)

### Key Components
- `src/app/page.tsx` - Main listing page with category/search/tech filters and pagination
- `src/components/hero/` - ProjectCard (reusable), ProjectGrid, Pagination, CategoryFilter components
- `src/data/project.ts` - Centralized project definitions with type exports (Project interface, Category union)
- `src/server/db/` - Database initialization and schema (currently has placeholder `posts` table)

## Critical Developer Workflows

### Database Operations
```bash
# Generate migration files after schema changes
npm run db:generate

# Push schema changes to database
npm run db:push

# Interactive database viewer
npm run db:studio

# See drizzle.config.ts for URL/auth configuration
```

### Development & Quality
```bash
npm run dev              # Start with Turbo (hot reload)
npm run check            # Full validation: lint + typecheck
npm run format:write     # Auto-format all files with Prettier
npm run lint:fix         # Fix ESLint issues automatically
```

### Build & Deployment
```bash
npm run build            # Production build (required before start)
npm run preview          # Build + start production server
npm run start            # Run production build
```

## Code Patterns & Conventions

### State Management
- Uses `useMemo` for expensive computations (e.g., `filteredProjects` in page.tsx)
- State filters: `activeCategory`, `currentPage`, `searchQuery`, `selectedTechs`
- Always reset pagination when filters change (design decision evident in line 77 of page.tsx)

### Component Design
- **Client Components**: Marked with `"use client"` at top (Hero, ProjectCard, CategoryFilter)
- **Animations**: Framer Motion `motion` elements with consistent easing `[0.16, 1, 0.3, 1]` and staggered delays (0.1s per index)
- **Styling**: Use Tailwind's `clamp()` for responsive sizing (e.g., `text-[clamp(5rem,18vw,14rem)]`), semantic color classes (foreground, muted-foreground, card)

### Data Structure
```typescript
// From src/data/project.ts
interface Project {
  id: string;
  title: string;
  description: string;
  category: Category;  // Literal type from categories array
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  technologies: string[];
  features: string[];
  learningOutcomes: string[];
  timeEstimate: string;
}
```
- Categories are compile-time constants with type extraction: `type Category = typeof categories[number]`
- No direct API calls; projects imported from `src/data/project.ts`

### Type Imports & Exports
- Strict import style enforced by ESLint: `import type { TypeName } from "module"`
- Inline type syntax required: `type Props = { x: Type }`
- Unused variables with `_` prefix are ignored (e.g., `_value`)

### Database Patterns
- Drizzle ORM enforces WHERE clauses on DELETE/UPDATE via ESLint rule (not optional)
- Table names auto-prefixed with `mimesis_` via `createTable` factory
- Global database client cached in development to prevent HMR connection leaks (see `src/server/db/index.ts`)

### Environment Variables
- **Server-only**: `DATABASE_URL` (required), `NODE_ENV` (defaults to "development")
- Validated via Zod schema at build time in `src/env.js`
- Use `env.DATABASE_URL` in server code; no client-side database access

## Integration Points

### External Dependencies
- **@libsql/client**: SQLite database driver for Turso
- **drizzle-orm**: Type-safe schema and query builder
- **framer-motion**: Declarative animation library (motion.div, motion.h1, etc.)
- **lucide-react**: Icon library (ArrowUpRight, Clock used in ProjectCard)
- **zod**: Runtime type validation for env vars and form data
- **@t3-oss/env-nextjs**: Environment variable factory with build-time validation

### Drizzle Plugin Rules
- ESLint enforces safe delete/update: both `db` and `ctx.db` object names recognized
- Run `npm run db:generate` → `npm run db:push` workflow when modifying schema

## Project-Specific Notes

1. **Import Alias**: Always use `mimesiss/*` instead of relative imports (e.g., `import { projects } from "mimesiss/data/project"`)
2. **Filtering Logic**: Multi-criteria filtering in page.tsx uses `array.filter()` chaining, not separate data fetches
3. **Pagination**: 9 projects per page constant; manual offset calculation (not a library)
4. **No API Routes**: Currently no `/api/*` routes; all data is client-side from TypeScript files
5. **Future Database**: Schema exists but only placeholder `posts` table; projects table migration not yet generated

## Common Tasks

- **Add new project**: Edit `src/data/project.ts`, add to `Projects` array with all required fields
- **New category**: Add to `categories` const, type system auto-updates via `Category` union
- **Styling changes**: Modify Tailwind classes directly; v4 uses `@import "tailwindcss"` (not @tailwind directives)
- **Database queries**: Add to schema in `src/server/db/schema.ts`, generate, push, then implement queries (no endpoint yet)
