# Mimesis Architecture Documentation

## System Architecture Overview

Mimesis follows a modern full-stack architecture pattern with clear separation of concerns, utilizing Next.js as the framework foundation to enable both client-side and server-side rendering capabilities.

## Component Architecture

### Layered Application Structure

```
┌─────────────────────────────────────────────────────────┐
│                  User Interface Layer                    │
│  (React Components, Framer Motion Animations)            │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────┐
│                   State Management Layer                │
│  (React Hooks, Context, Local Storage)                  │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────┐
│                    Service Layer                        │
│  (API Routes, Fetch Operations)                         │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────┐
│                  Data Access Layer                      │
│  (Drizzle ORM, Database Queries)                        │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────┐
│                   Database Layer                        │
│  (LibSQL/Turso)                                         │
└─────────────────────────────────────────────────────────┘
```

## Component Hierarchy

### Main Application Layout

```
RootLayout
├── ThemeProvider
│   └── ClientProvider
├── Header
│   ├── Logo Link
│   ├── ThemeToggle
│   │   └── AnimatedOverlay
│   └── Add Project Button
├── Main Content Area
│   ├── GeometricBackground (Decorative)
│   └── Page-specific Content
│       ├── page.tsx (Home)
│       │   ├── Hero
│       │   ├── CategoryFilter
│       │   ├── ProjectGrid
│       │   │   └── ProjectCard (Repeating)
│       │   └── Pagination
│       │
│       ├── add-project/page.tsx
│       │   ├── Form Inputs
│       │   ├── Dynamic Field Arrays
│       │   └── SubmitButton
│       │
│       └── submit-idea/page.tsx
│           ├── Simple Form
│           ├── Status Messages
│           └── Submit Handler
│
└── Footer
    ├── Brand Section
    ├── Navigation Links
    ├── Social Links
    └── Copyright
```

## State Management Strategy

### Page-Level State (React Hooks)

**Implemented in `src/app/page.tsx`:**
- `activeCategory` - Current category filter
- `currentPage` - Pagination offset
- `searchQuery` - Search input value
- `selectedTechs` - Array of selected technologies

**Implemented in `src/app/add-project/page.tsx`:**
- `formData` - Form field values
- `technologies` - Dynamic array of added technologies
- `features` - Dynamic array of project features
- `learningOutcomes` - Dynamic array of learning outcomes

**Filtering Logic:**
```typescript
const filteredProjects = useMemo(() => {
  return projects
    .filter(p => activeCategory === "ALL" || p.category === activeCategory)
    .filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(p => selectedTechs.length === 0 || 
                 selectedTechs.every(tech => p.technologies.includes(tech)))
}, [activeCategory, searchQuery, selectedTechs, currentPage])
```

### Global Theme State (next-themes)

Theme state persists across page navigation and browser sessions:
- System preference detection via `@media (prefers-color-scheme:)`
- localStorage persistence with key `app-theme`
- Real-time updates across all components via context

## Data Flow Patterns

### Project Discovery Flow

```
User Browser
    │
    ├─→ Initial Page Load
    │   ├─→ RootLayout applies ThemeProvider
    │   ├─→ ThemeProvider initializes from localStorage or system preference
    │   └─→ Page renders with current theme variables
    │
    ├─→ Projects Load
    │   ├─→ Projects array imported from src/data/project.ts
    │   └─→ Rendered in ProjectGrid with Framer Motion animations
    │
    ├─→ User Filters Projects
    │   ├─→ CategoryFilter onChange → setState(activeCategory)
    │   ├─→ useMemo recalculates filteredProjects
    │   ├─→ setCurrentPage(0) resets pagination
    │   └─→ ProjectGrid re-renders filtered results
    │
    └─→ User Navigates
        ├─→ Pagination.onClick → setState(currentPage)
        └─→ ProjectGrid shows different page of filtered results
```

### Project Submission Flow

```
User Form Submission (add-project/page.tsx)
    │
    ├─→ Form Validation
    │   ├─→ Check required fields (title, description)
    │   ├─→ Verify technology array length > 0
    │   ├─→ Verify features array length > 0
    │   └─→ Verify learning outcomes array length > 0
    │
    ├─→ API Request
    │   ├─→ fetch("/api/ideas", POST)
    │   ├─→ Body: JSON.stringify(projectData)
    │   └─→ Headers: Content-Type: application/json
    │
    ├─→ Server Processing
    │   ├─→ API route validates input with Zod
    │   ├─→ Database insertion via Drizzle ORM
    │   └─→ Response: success or error
    │
    └─→ Client Response Handling
        ├─→ Success: Show success message, redirect to home
        └─→ Error: Display error message, maintain form state
```

### Theme Switching Flow

```
User Clicks Theme Toggle
    │
    ├─→ toggleTheme() executes
    │   ├─→ setTheme(newTheme)  # Immediate state change
    │   └─→ Triggers useTheme context update
    │
    ├─→ Animation Overlay Creates
    │   ├─→ New div element created with old theme color
    │   ├─→ Positioned fixed, full screen, z-index 9999
    │   └─→ Opacity set to 1
    │
    ├─→ CSS Variables Update
    │   ├─→ Document root :root or [data-theme] updates
    │   ├─→ All components using var(--colorName) respond
    │   └─→ Colors change instantly behind overlay
    │
    ├─→ Animation Executes
    │   ├─→ Overlay animates opacity 1 → 0 over 400ms
    │   ├─→ Cubic-bezier easing for smooth transition
    │   └─→ Fade effect reveals new theme
    │
    └─→ Cleanup
        ├─→ Overlay removed from DOM
        ├─→ setIsAnimating(false)
        └─→ ThemeToggle becomes interactive again
```

## Type System Architecture

### Type Definitions

**Located in `src/data/project.ts`:**

```typescript
interface Project {
  id: string
  title: string
  description: string
  category: Category
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  technologies: string[]
  features: string[]
  learningOutcomes: string[]
  timeEstimate: string
}

type Category = typeof categories[number]  // Union type auto-generated
```

All types use strict TypeScript configuration with `noImplicitAny: true`.

## CSS Architecture

### CSS Variable System

**Two-mode theme variables in `src/styles/globals.css`:**

Dark Mode (Default - `:root`):
```css
:root {
  --background: #0A0A0A;
  --foreground: #F5F3F0;
  --border: #333333;
  /* Additional 20+ theme variables */
}
```

Light Mode (`[data-theme="light"]`):
```css
[data-theme="light"] {
  --background: #E8E4DF;
  --foreground: #1A1A1A;
  --border: #C4BFB8;
  /* Additional 20+ theme variables */
}
```

### Responsive Design Approach

Tailwind CSS v4 with responsive utilities:
- Mobile-first cascade
- Breakpoints: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
- Fluid typography using `clamp(min, preferred, max)`

Example:
```css
text-[clamp(1.5rem, 5vw, 3rem)]  /* Responsive font size */
```

## Animation System

### Framer Motion Patterns

All animations use consistent patterns for brand cohesion:

**Entrance Animations:**
```typescript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
```

**Hover Animations:**
```typescript
whileHover={{
  scale: 1.05,
  transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
}}
whileTap={{ scale: 0.95 }}
```

**Spring Physics:**
```typescript
transition={{
  type: 'spring',
  stiffness: 300,
  damping: 20
}}
```

## Database Architecture

### Drizzle ORM Setup

Connection initialized in `src/server/db/index.ts`:
```typescript
import { drizzle } from 'drizzle-orm/libsql'
const db = drizzle(client)
```

Connection caches in development to prevent HMR connection leaks.

### Schema Definition

Located in `src/server/db/schema.ts`:
- Table names auto-prefixed with `mimesis_`
- All tables use `createTable` factory function
- Foreign key relationships enforced
- Timestamps automatically managed

### Migration Process

```bash
npm run db:generate  # Creates migration files in drizzle/
npm run db:push      # Applies changes to live database
```

## Performance Optimization

### Build-Time Optimizations
- Tree-shaking of unused code
- CSS purging for Tailwind classes
- Static generation where applicable
- Next.js Image optimization for assets

### Runtime Optimizations
- Component-level code splitting
- Lazy loading of non-critical components
- Memoization of expensive computations
- Efficient re-render prevention with React.memo

### Animation Performance
- GPU-accelerated transforms (scale, rotate, opacity)
- Avoiding layout-triggering properties
- Framer Motion's optimized DOM updates
- Throttled scroll events

## Error Handling

### Client-Side Error Boundaries
Form submissions catch and display errors:
```typescript
try {
  const response = await fetch('/api/ideas', { method: 'POST', ... })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
} catch (error) {
  setStatus('error')
  setMessage(error.message)
}
```

### Server-Side Validation
API routes validate with Zod before processing:
```typescript
const schema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  // ... additional validations
})
```

## Security Considerations

### Content Security
- No inline script execution
- Sanitized user input through Zod validation
- Database parameterized queries via Drizzle ORM
- Environment variables never exposed to client

### Authentication (Scaffolded)
- next-auth integration ready
- JWT session management configured
- Protected API routes pattern established

## Scalability Patterns

### Horizontal Scaling
- Stateless Next.js application
- CloudFlare or CDN for static asset delivery
- Database connection pooling via Turso
- API endpoints horizontally scalable

### Vertical Scaling Readiness
- Efficient database queries via Drizzle indexes
- Component-level code splitting
- Image optimization with Next.js
- Bundle analysis tools integrated

## Deployment Architecture

### Vercel Deployment
- Automatic deployments from Git
- Environment variables configured in dashboard
- Serverless function execution
- Edge caching for assets
- Automatic SSL certificates

### Database Connection
- LibSQL connection string from Turso dashboard
- Connection pooling managed by Turso
- Automatic backups and disaster recovery
- Regional replication options available

## API Design

### Endpoint Structure

Planned endpoints:
- `POST /api/ideas` - Submit new project idea
- `GET /api/projects` - List projects with filters
- `GET /api/projects/[id]` - Fetch single project
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Remove project

### Response Format

Standard JSON responses:
```json
{
  "success": true,
  "data": { /* response payload */ },
  "error": null
}
```

Error responses:
```json
{
  "success": false,
  "data": null,
  "error": "Error message"
}
```

## Development Environment Setup

### Prerequisites
- Node.js 18.17+
- npm or yarn package manager
- Git for version control

### Initial Setup
```bash
git clone <repository>
cd mimesis
npm install
npm run db:push
npm run dev
```

### Development Tools
- VSCode recommended editor
- TypeScript extensions installed
- ESLint for code quality
- Prettier for code formatting
- Drizzle Studio for database management
