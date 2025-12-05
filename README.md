# Michael Vicenzino Portfolio

A modern, cyberpunk-themed portfolio website showcasing my dual identity as an **AI & Data Strategy Leader** and **Artist**.

## Live Site

Visit: [www.michaelvicenzino.com](https://www.michaelvicenzino.com)

## Features

- **Dark Future/Cybernetic Aesthetic** - Neon cyan/teal accents with dark backgrounds
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Work Portfolio** - Showcasing professional projects in AI, Analytics, and Product Management
- **Art Gallery** - Featuring both AI-generated artwork and original hand-drawn pieces
- **Interactive CV** - Professional experience timeline
- **Contact Form** - Direct messaging functionality

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Framer Motion for animations
- shadcn/ui component library
- Wouter for routing

### Backend
- Express.js with TypeScript
- PostgreSQL database (Neon Serverless)
- Drizzle ORM for type-safe database operations

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components (Home, Work, Art, CV, Contact)
│   │   └── lib/           # Utilities and helpers
├── server/                 # Backend Express application
│   ├── routes.ts          # API endpoints
│   ├── storage.ts         # Database operations
│   └── seed.ts            # Database seeding
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Drizzle database schema
└── attached_assets/        # Images and media files
```

## Sections

### Home
Landing page with animated particle background and navigation to all sections.

### Work (01)
Professional portfolio featuring projects like:
- Kindora Family OS Apps
- Enterprise Analytics Platform
- PersonaIQ Communication Coach
- Mobile Games Collection

### Art & Creativity (02)
Dual-tab gallery showcasing:
- **AI Generated** - Digital and AI-assisted artwork
- **Original Art** - Hand-drawn sketches, portraits, and illustrations

### CV (03)
Professional timeline including roles at:
- Snowflake (Product Owner, GTM CX Analytics and AI)
- SiriusXM (Director, Product Management)
- Credit Suisse (Vice President, Client Technology)

### Contact (04)
Direct contact form and social links to LinkedIn and GitHub.

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Author

**Michael Vicenzino**
- Email: mvicenzino@gmail.com
- LinkedIn: [linkedin.com/in/mvicenzino](https://www.linkedin.com/in/mvicenzino/)
- GitHub: [github.com/mvicenzino](https://github.com/mvicenzino)
