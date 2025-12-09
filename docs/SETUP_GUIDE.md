# Setup and Installation Guide

## Prerequisites

Before beginning the setup process, ensure your system meets the following requirements:

- Node.js version 18.17 or higher
- npm version 9.0 or higher (or yarn/pnpm equivalent)
- Git version control system
- A code editor (VSCode recommended)
- Internet connection for package downloads

### System Verification

Verify installed versions:
```bash
node --version
npm --version
git --version
```

## Environment Setup

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/mimesis.git
cd mimesis
```

### 2. Install Dependencies

Using npm:
```bash
npm install
```

Using yarn:
```bash
yarn install
```

Using pnpm:
```bash
pnpm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.example .env.local
```

Update the file with your configuration:

```env
DATABASE_URL=your_libsql_connection_string
NODE_ENV=development
```

#### Getting DATABASE_URL

1. Visit Turso dashboard: https://app.turso.io/
2. Create or select your database
3. Copy the connection URL
4. Paste into `DATABASE_URL` in `.env.local`

### 4. Database Initialization

Generate and apply database migrations:

```bash
npm run db:generate
npm run db:push
```

Verify database connection:
```bash
npm run db:studio
```

This opens the interactive Drizzle Studio in your browser.

## Development Workflow

### Starting Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

Turbopack provides fast hot module replacement for development. Changes to components reflect immediately without full page reload.

### Code Quality Checks

Lint code for issues:
```bash
npm run lint
```

Fix auto-fixable issues:
```bash
npm run lint:fix
```

Format code with Prettier:
```bash
npm run format
```

Check format without making changes:
```bash
npm run format:check
```

Run type checking:
```bash
npm run typecheck
```

Run all checks together:
```bash
npm run check
```

## Building for Production

### Create Production Build

```bash
npm run build
```

This generates optimized bundles in the `.next` directory.

### Preview Production Build

Before deployment, test the production build locally:

```bash
npm run preview
```

Or manually:
```bash
npm run build
npm run start
```

### Production Environment Variables

For production deployment, configure these environment variables in your deployment platform:

- `DATABASE_URL` - Production database connection string
- `NODE_ENV` - Set to "production"

## IDE Configuration

### VSCode Setup

#### Recommended Extensions

1. **TypeScript Vue Plugin** (for TypeScript support)
2. **ESLint** (for linting)
3. **Prettier** (for code formatting)
4. **Tailwind CSS IntelliSense** (for Tailwind autocomplete)
5. **PostCSS Language Support** (for CSS)

#### VSCode Settings

Add to `.vscode/settings.json`:

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "tailwindCSS.experimental.classRegex": [
    ["clsx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

## Directory Structure Setup

The project uses path aliases for cleaner imports. The setup is pre-configured in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "mimesis/*": ["./src/*"]
    }
  }
}
```

Usage:
```typescript
// Instead of relative imports
import { ProjectCard } from "../../../../components/hero/ProjectCard"

// Use path aliases
import { ProjectCard } from "mimesis/components/hero/ProjectCard"
```

## Database Management

### Creating Migrations

After modifying schema in `src/server/db/schema.ts`:

```bash
npm run db:generate
```

This creates a new migration file in the `drizzle/` directory.

### Applying Migrations

Push schema changes to the database:

```bash
npm run db:push
```

Review changes before pushing:
```bash
npm run db:studio
```

### Resetting Database

Warning: This deletes all data. Use only in development:

```bash
npm run db:reset
```

## Git Workflow

### Initial Commit

```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
git add .
git commit -m "Initial project setup"
```

### Branch Strategy

Create feature branches for new work:

```bash
git checkout -b feature/your-feature-name
```

Make commits:
```bash
git add .
git commit -m "descriptive commit message"
```

Push and create pull request:
```bash
git push origin feature/your-feature-name
```

## Deployment Setup

### Vercel Deployment

1. Push code to GitHub/GitLab/Bitbucket
2. Visit https://vercel.com
3. Import your repository
4. Configure environment variables in Vercel dashboard
5. Click Deploy

Vercel automatically redeploys on git push to main branch.

### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t mimesis .
docker run -p 3000:3000 -e DATABASE_URL=your_url mimesis
```

## Troubleshooting

### Port Already in Use

If port 3000 is occupied, specify a different port:

```bash
npm run dev -- -p 3001
```

### Database Connection Issues

Verify connection string:
1. Check `.env.local` has correct `DATABASE_URL`
2. Ensure Turso account is active
3. Verify network connectivity
4. Check credentials haven't expired

### Build Failures

Clear cache and reinstall:

```bash
rm -rf node_modules .next
npm install
npm run build
```

### Type Errors

Run type checker to identify issues:

```bash
npm run typecheck
```

Update types if needed in `src/types/` or relevant component files.

## Development Best Practices

### Code Organization

- Keep components in `src/components/`
- Store data in `src/data/`
- Place pages in `src/app/` following Next.js conventions
- Use `src/server/` for backend logic

### Import Order

```typescript
// 1. External packages
import { useState } from "react"
import { motion } from "framer-motion"

// 2. Internal imports using path aliases
import { ProjectCard } from "mimesis/components/hero/ProjectCard"
import { projects } from "mimesis/data/project"

// 3. Type imports
import type { Project } from "mimesis/types"
```

### Type Safety

Always use TypeScript for new files:
- Use `.tsx` for React components
- Use `.ts` for utilities and non-React code
- Define interfaces and types explicitly
- Avoid `any` type

### Component Structure

```typescript
"use client"  // If using client-side features

import { useState } from "react"
import { motion } from "framer-motion"
import type { ComponentProps } from "react"

interface Props {
  title: string
  description?: string
}

export default function MyComponent({ title, description }: Props) {
  const [state, setState] = useState("")

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Component JSX */}
    </motion.div>
  )
}
```

## Performance Tips

### Image Optimization

Always use Next.js Image component:

```typescript
import Image from "next/image"

<Image
  src="/project.png"
  alt="Project preview"
  width={400}
  height={300}
  priority  // For above-the-fold images
/>
```

### Code Splitting

Use dynamic imports for large components:

```typescript
import dynamic from "next/dynamic"

const HeavyComponent = dynamic(
  () => import("mimesis/components/HeavyComponent"),
  { loading: () => <div>Loading...</div> }
)
```

### Database Queries

Always use Drizzle ORM with proper indexes:

```typescript
import { eq } from "drizzle-orm"

const project = await db
  .select()
  .from(projects)
  .where(eq(projects.id, id))
  .limit(1)
  .execute()
```

## Next Steps

After setup is complete:

1. Review `docs/PROJECT_OVERVIEW.md` for project details
2. Read `docs/ARCHITECTURE.md` for system design
3. Check `docs/COMPONENTS.md` for component API reference
4. Start the dev server: `npm run dev`
5. Visit http://localhost:3000 to see the application
6. Begin making contributions!

## Support and Resources

- Next.js Documentation: https://nextjs.org/docs
- Drizzle ORM: https://orm.drizzle.team
- Framer Motion: https://www.framer.com/motion
- Tailwind CSS: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs
