# Mimesis Project Overview

## Executive Summary

Mimesis is a modern, full-stack portfolio platform designed for technology professionals to discover, showcase, and share innovative project ideas across multiple domains. Built with the T3 Stack and deployed on contemporary cloud infrastructure, the platform provides an intuitive interface for browsing curated projects and contributing new ideas to the community.

## Project Vision

The platform serves as a centralized hub for IT sector professionals to:
- Browse categorized projects spanning networking, web development, microcontrollers, data science, mobile development, AI/ML, and security
- Filter projects by category, technology stack, and difficulty level
- Submit new project ideas for community review and inclusion
- Access detailed project information including features, learning outcomes, and time estimates

## Core Technology Stack

### Frontend
- **Next.js 15** with React 19 and Turbopack for development
- **Tailwind CSS v4** with PostCSS for responsive, theme-aware styling
- **Framer Motion** for sophisticated animation and transitions
- **TypeScript** for comprehensive type safety and IDE support

### Backend & Database
- **LibSQL (Turso)** SQLite-compatible cloud database
- **Drizzle ORM** for type-safe database queries and migrations
- **Zod** for runtime type validation and environment variables

### Styling & Theme
- **CSS Variables** for dynamic light/dark mode switching
- **next-themes** for persistent theme management with system preference detection
- **Tailwind CSS v4** with inline CSS variable integration

### Additional Libraries
- **lucide-react** for consistent icon library
- **Framer Motion** for declarative animation patterns
- **next-auth** for authentication scaffolding

## Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Main project listing page
│   ├── layout.tsx               # Root layout with theme provider
│   ├── add-project/page.tsx     # Form for project submission
│   ├── submit-idea/page.tsx     # Alternative submission interface
│   └── project-detail/page.tsx  # Individual project view (scaffolded)
│
├── components/
│   ├── Header.tsx               # Fixed navigation header
│   ├── Footer.tsx               # Site footer with links
│   ├── GeometricBgProps.tsx     # Animated background component
│   ├── ThemeToggle.tsx          # Light/dark mode switcher
│   ├── hero/
│   │   ├── Hero.tsx             # Main section component
│   │   ├── ProjectCard.tsx      # Individual project display
│   │   ├── ProjectGrid.tsx      # Grid layout component
│   │   ├── Pagination.tsx       # Page navigation
│   │   └── CategoryFilter.tsx   # Filter controls
│   └── ThemeProvider.tsx        # Next-themes wrapper
│
├── data/
│   └── project.ts               # Centralized project definitions
│
├── server/
│   └── db/
│       ├── index.ts             # Database client initialization
│       └── schema.ts            # Drizzle ORM schema definitions
│
└── styles/
    └── globals.css              # Global styles and CSS variables
```

## Key Features

### 1. Project Discovery
- Browse all projects or filter by category (All, Networking, Web Development, Microcontrollers, Data Science, Mobile, AI/ML, Security)
- Search functionality across project titles and descriptions
- Multi-criteria filtering by technology stack
- Pagination with configurable items per page (9 projects)

### 2. Theme System
- Automatic light/dark mode detection based on system preferences
- Manual theme toggle with elegant fade transition animation
- Persistent theme selection using localStorage
- Theme-aware CSS variables for all UI components
- Smooth color transitions between modes

### 3. Project Submission
- Comprehensive form for submitting new project ideas
- Fields for title, description, category, difficulty level, and time estimate
- Dynamic input for technologies, features, and learning outcomes
- Form validation with user-friendly error messages
- Success confirmation with redirect to home page

### 4. Responsive Design
- Mobile-first approach using Tailwind CSS responsive utilities
- Clamp functions for fluid typography scaling
- Adaptive grid layouts for varying screen sizes
- Optimized navigation for touch and desktop devices

### 5. Animations & Interactions
- Framer Motion-powered entrance animations for all components
- Smooth hover effects with spring physics
- Sophisticated button animations with background fills and slide effects
- Animated geometric background with grid lines
- Decorative elements that fade in on scroll

### 6. Accessibility
- Semantic HTML structure
- Proper ARIA labels on interactive elements
- Keyboard navigation support through Link components
- Focus-visible styles for form inputs
- Color contrast compliance for theme modes

## Database Schema

### Projects Table (Planned)
```sql
CREATE TABLE mimesis_projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  technologies TEXT NOT NULL,
  features TEXT NOT NULL,
  learningOutcomes TEXT NOT NULL,
  timeEstimate TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Current schema contains placeholder tables pending migration generation.

## Development Workflow

### Local Development
```bash
npm run dev              # Start development server with Turbo
```

### Code Quality
```bash
npm run check            # Full validation: lint + typecheck
npm run lint:fix         # Fix ESLint issues automatically
npm run format:write     # Auto-format files with Prettier
```

### Database Operations
```bash
npm run db:generate     # Generate migration files
npm run db:push         # Apply schema changes to database
npm run db:studio       # Open interactive database viewer
```

### Production Build
```bash
npm run build            # Compile production bundle
npm run preview          # Test production build locally
npm run start            # Run production server
```

## Environment Configuration

### Required Variables
- `DATABASE_URL` - LibSQL connection string for Turso database
- `NODE_ENV` - Execution environment (development/production)

### Validation
Environment variables are validated at build time using Zod schema in `src/env.js`. Build will fail if required variables are missing.

## Color Palette

### Dark Mode (Default)
- Background: #0A0A0A
- Foreground (Text): #F5F3F0
- Primary: #E8E4DF
- Border: #333333
- Muted: #262626

### Light Mode
- Background: #E8E4DF
- Foreground (Text): #1A1A1A
- Primary: #2D2D2D
- Border: #C4BFB8
- Muted: #B5AFA6

## Animation Easing

All animations use a consistent easing curve for brand cohesion:
```
cubic-bezier(0.16, 1, 0.3, 1)
```

This creates a smooth, slightly bouncy feel that conveys premium quality and interactivity.

## Import Conventions

All imports use path aliases for cleaner code:
```typescript
import { projects } from "mimesis/data/project"
import { ProjectCard } from "mimesis/components/hero/ProjectCard"
```

Alias mapping: `mimesis/*` → `./src/*`

## Future Enhancements

- User authentication and profiles
- Project review and approval system
- Advanced search and filtering capabilities
- Community comments and ratings
- Export functionality for project data
- API endpoints for programmatic access
- Mobile application
- Collaborative project workspaces

## Performance Considerations

- Turbopack for near-instant hot module replacement
- Static generation for project listings
- Optimized image delivery through Next.js Image component
- CSS-in-JS minimized through Tailwind's purging
- Lazy loading of decorative components
- Efficient database queries via Drizzle ORM

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Mobile browsers with equivalent version support.

## Deployment

The application is configured for deployment on Vercel with automatic deployments from Git commits. Environment variables must be configured in the deployment platform's dashboard.

## Contributing

Contributions are welcome through the project submission form or direct pull requests to the repository. All code must pass linting, type checking, and formatting validation before merge.

## License

Project details and licensing information to be specified.
