# Michael Vicenzino Portfolio

## Overview

A modern, cyberpunk-themed portfolio website showcasing professional work, art, CV, and contact information. The application features a full-page scroll navigation system with animated transitions, a particle-based canvas background, and a comprehensive content management system for projects, artworks, and CV entries.

Built as a full-stack TypeScript application using React for the frontend and Express for the backend, with PostgreSQL database for content persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, offering fast HMR and optimized production builds
- **Wouter** for client-side routing instead of React Router, providing a lightweight routing solution

**UI Component System**
- **shadcn/ui** components built on Radix UI primitives, providing accessible and customizable UI components
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Framer Motion** for declarative animations and page transitions
- Custom theming system using CSS variables for consistent cyberpunk aesthetic (primary cyan/teal colors, dark backgrounds)

**State Management**
- **TanStack Query (React Query)** for server state management, providing caching, background updates, and request deduplication
- Local React state for UI-specific concerns (expanded items, active tabs, form inputs)

**Navigation Pattern**
- Full-page scroll navigation with snap-to-section behavior
- Custom `ScrollNavigation` component managing wheel/touch events and smooth scrolling
- Sections rendered as a single-page app with hash-based routing simulation

**Key Design Decisions**
- Single-page architecture with scroll-based navigation instead of traditional page routing for a more fluid, app-like experience
- Particle canvas background (Hero component) persists across all sections, reducing re-renders and maintaining visual continuity
- Responsive breakpoints: mobile-first approach with specific handling for tablet (768px) and desktop layouts

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for the REST API
- Separate entry points for development (`index-dev.ts`) and production (`index-prod.ts`)
- Custom logging middleware for request tracking and debugging

**Development vs Production**
- **Development**: Vite middleware integration for HMR and instant feedback
- **Production**: Static file serving from pre-built `dist/public` directory
- Environment-based configuration using NODE_ENV

**API Design**
- RESTful endpoints following resource-based patterns:
  - `GET /api/projects` - Retrieve all projects
  - `POST /api/projects` - Create new project
  - `GET /api/artworks` - Retrieve all artworks
  - `POST /api/artworks` - Create new artwork
  - `GET /api/cv-entries` - Retrieve CV entries
  - `POST /api/cv-entries` - Create CV entry
  - `POST /api/contact` - Submit contact form
- Validation using Zod schemas shared between client and server
- Storage abstraction layer (`IStorage` interface) for potential future database swaps

**Static Asset Management**
- `/attached_assets` route serves uploaded images and files
- Images stored in filesystem with URL references in database

### Database Layer

**ORM & Schema**
- **Drizzle ORM** with PostgreSQL dialect for type-safe database operations
- **Neon Serverless** PostgreSQL driver with WebSocket support for serverless environments
- Schema-first approach with TypeScript types generated from database schema

**Database Schema**
- `users` - Authentication (username/password)
- `projects` - Work portfolio items with category, tags, images, and ordering
- `artworks` - Art gallery items with medium, description, and ordering
- `cvEntries` - CV/resume entries with type categorization (education/experience/skills)
- `contactMessages` - Contact form submissions

**Schema Validation**
- Zod schemas (`drizzle-zod`) for runtime validation matching database constraints
- Separate insert schemas omitting auto-generated fields (id, timestamps)
- Type safety maintained from database → API → frontend

**Migration Strategy**
- Migrations stored in `./migrations` directory
- Push-based deployment using `drizzle-kit push` for development
- Schema defined in `shared/schema.ts` for import consistency

### Cross-Cutting Concerns

**Type Safety**
- Shared TypeScript types between client and server via `@shared` path alias
- Zod schemas ensure runtime validation matches compile-time types
- Strict TypeScript configuration with no implicit any

**Path Aliases**
- `@/*` → Client source files
- `@shared/*` → Shared types and schemas
- `@assets/*` → Attached assets directory
- Configured in both tsconfig.json and vite.config.ts for consistency

**Error Handling**
- Client-side: Try-catch blocks with user-friendly error messages
- Server-side: HTTP status codes (400 for validation, 500 for server errors)
- Query client configured to throw on 401 unauthorized

## External Dependencies

**Database**
- **Neon Serverless PostgreSQL** - Managed PostgreSQL with serverless driver
- Connection via `DATABASE_URL` environment variable
- WebSocket-based connection for compatibility with serverless environments

**UI Component Libraries**
- **Radix UI** - Accessible component primitives (30+ packages for dialogs, dropdowns, tooltips, etc.)
- **Lucide Icons** - Icon library for consistent iconography
- **shadcn/ui** - Pre-built component system built on Radix

**Styling & Animation**
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for page transitions and interactive elements
- **Embla Carousel** - Touch-enabled carousel component

**Form Management**
- **React Hook Form** - Performant form state management
- **Hookform Resolvers** - Zod integration for form validation

**Development Tools**
- **Replit Plugins** - Dev banner, cartographer, and runtime error overlay for Replit environment
- **tsx** - TypeScript execution for development server
- **esbuild** - Fast bundler for production server build

**Session Management**
- **connect-pg-simple** - PostgreSQL session store for Express sessions (though authentication not fully implemented in current codebase)