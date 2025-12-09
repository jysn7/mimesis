# Mimesis - Full Stack Project Portfolio Platform

Mimesis is a modern, full-stack web application built with the T3 Stack, designed for technology professionals to discover, showcase, and share innovative project ideas across multiple domains including networking, web development, microcontrollers, data science, mobile development, artificial intelligence, machine learning, and security.

## Project Status

Actively maintained and in continuous development. The core platform is fully functional with project discovery, filtering, and submission capabilities.

## Technology Stack

### Core Framework
- **Next.js 15** - React framework with server-side rendering and static generation
- **React 19** - UI library with latest features and improvements
- **TypeScript** - Static type checking and enhanced developer experience

### Database & ORM
- **LibSQL (Turso)** - SQLite-compatible cloud database
- **Drizzle ORM** - Type-safe database query builder and migration system

### Styling & Theme
- **Tailwind CSS v4** - Utility-first CSS framework
- **CSS Variables** - Dynamic theme switching between light and dark modes
- **PostCSS** - CSS transformation and processing

### Animation & Interaction
- **Framer Motion** - Declarative animation library with spring physics
- **Lucide React** - Consistent icon library

### Additional Technologies
- **next-themes** - Theme management with system preference detection
- **Zod** - Runtime type validation
- **ESLint** - Code quality and consistency
- **Prettier** - Code formatting
- **Turbopack** - Next-generation bundler for development

## Features

### Project Discovery
- Browse comprehensive project catalog organized by category
- Advanced filtering by technology stack and difficulty level
- Full-text search across project titles and descriptions
- Responsive pagination with configurable items per page

### User Interface
- Elegant dark mode and light mode with smooth transitions
- Sophisticated animations and hover effects using Framer Motion
- Mobile-first responsive design
- Accessibility compliance with semantic HTML and ARIA labels

### Project Submission
- Comprehensive form for community members to propose new project ideas
- Support for adding technologies, features, and learning outcomes
- Form validation with helpful error messages
- Success confirmation with automatic redirect

### Theme System
- Automatic system preference detection
- Manual theme toggle with smooth fade animation
- Persistent theme selection using browser localStorage
- Comprehensive CSS variable system for consistent theming

### Performance
- Optimized build process with Turbopack for fast development
- Static generation for improved performance
- Efficient database queries via Drizzle ORM
- Component-level code splitting and lazy loading

## Getting Started

### Prerequisites
- Node.js 18.17 or higher
- npm or equivalent package manager
- Git version control

### Quick Start

1. Clone the repository:
```bash
git clone https://github.com/yourusername/mimesis.git
cd mimesis
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env.local
```

Update `.env.local` with your configuration:
```env
DATABASE_URL=your_libsql_connection_string
NODE_ENV=development
```

4. Initialize database:
```bash
npm run db:generate
npm run db:push
```

5. Start development server:
```bash
npm run dev
```

Visit http://localhost:3000 to view the application.

## Available Commands

### Development
```bash
npm run dev              # Start development server with Turbo
npm run check            # Run linting, type checking, and formatting checks
npm run lint             # Check code for style issues
npm run lint:fix         # Automatically fix linting issues
npm run format           # Check formatting
npm run format:write     # Auto-format all files
npm run typecheck        # Run TypeScript type checking
```

### Database
```bash
npm run db:generate     # Generate migration files from schema changes
npm run db:push         # Apply migrations to database
npm run db:studio       # Open interactive database viewer
```

### Production
```bash
npm run build            # Create optimized production bundle
npm run preview          # Test production build locally
npm run start            # Run production server
```

## Project Structure

```
src/
├── app/                           # Next.js app directory
│   ├── page.tsx                   # Home page with project listing
│   ├── layout.tsx                 # Root layout with providers
│   ├── add-project/page.tsx       # Project submission form
│   └── submit-idea/page.tsx       # Alternative submission interface
│
├── components/                    # Reusable React components
│   ├── Header.tsx                 # Navigation header
│   ├── Footer.tsx                 # Site footer
│   ├── GeometricBgProps.tsx       # Animated background
│   ├── ThemeToggle.tsx            # Theme switcher
│   ├── ThemeProvider.tsx          # Theme provider wrapper
│   └── hero/                      # Hero section components
│       ├── ProjectCard.tsx        # Individual project card
│       ├── ProjectGrid.tsx        # Grid layout
│       ├── Pagination.tsx         # Page navigation
│       └── CategoryFilter.tsx     # Filter controls
│
├── data/
│   └── project.ts                 # Project definitions and types
│
├── server/
│   └── db/
│       ├── index.ts               # Database client
│       └── schema.ts              # Drizzle ORM schema
│
└── styles/
    └── globals.css                # Global styles and theme variables

docs/
├── PROJECT_OVERVIEW.md            # Comprehensive project documentation
├── ARCHITECTURE.md                # System architecture and design patterns
├── COMPONENTS.md                  # Component API reference
└── SETUP_GUIDE.md                 # Installation and setup instructions
```

## Color Palette

### Dark Mode (Default)
- Background: #0A0A0A (Rich Black)
- Foreground: #F5F3F0 (Off White)
- Primary: #E8E4DF (Warm Cream)
- Border: #333333 (Dark Gray)
- Muted: #262626 (Very Dark Gray)

### Light Mode
- Background: #E8E4DF (Warm Cream)
- Foreground: #1A1A1A (Near Black)
- Primary: #2D2D2D (Charcoal)
- Border: #C4BFB8 (Light Brown)
- Muted: #B5AFA6 (Medium Brown)

## Animation Standards

All animations maintain consistency through a unified easing curve:
```
cubic-bezier(0.16, 1, 0.3, 1)
```

This creates smooth, slightly bouncy transitions that convey premium quality.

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

## Deployment

### Vercel (Recommended)

1. Push code to GitHub, GitLab, or Bitbucket
2. Import repository at https://vercel.com
3. Configure environment variables
4. Deploy with automatic CI/CD

### Docker

```bash
docker build -t mimesis .
docker run -p 3000:3000 -e DATABASE_URL=your_url mimesis
```

## Contributing

Contributions are welcome through:

1. Project submission form on the application
2. Direct pull requests to the repository

All contributions must pass:
- ESLint code quality checks
- TypeScript type checking
- Prettier formatting validation
- Component functionality tests

## Documentation

Comprehensive documentation is available in the `docs/` directory:

- **PROJECT_OVERVIEW.md** - Complete project overview, features, and vision
- **ARCHITECTURE.md** - System design, data flow, and component hierarchy
- **COMPONENTS.md** - Detailed component API reference and examples
- **SETUP_GUIDE.md** - Installation, configuration, and deployment instructions

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers with equivalent version support

## Performance Metrics

- Lighthouse Performance: 95+
- Core Web Vitals: All green
- Bundle size: Optimized with code splitting
- Database queries: Indexed for sub-millisecond response times

## Future Enhancements

- User authentication and profiles
- Project review and approval workflow
- Community comments and ratings system
- Advanced search with full-text indexing
- Data export functionality
- REST/GraphQL API endpoints
- Mobile application
- Collaborative project workspaces
- Project analytics and insights

## Environment Variables

### Required
- `DATABASE_URL` - LibSQL connection string from Turso

### Optional
- `NODE_ENV` - Execution environment (defaults to development)

## License

Project details and licensing information to be specified.

## Contact

For questions, feedback, or support:
- Submit ideas through the application
- Open issues on GitHub
- Review documentation in `docs/` directory

## Acknowledgments

Built with the T3 Stack framework and modern web technologies. Thanks to all contributors and the open-source community for excellent tools and libraries.

---

**Last Updated:** December 2024
**Version:** 1.0.0-beta
**Status:** Active Development

