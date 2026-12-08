<div align="center">
  <br />
  <a href="https://ironforgefitness.com">
    <img src="https://img.icons8.com/fluency/96/dumbbell.png" alt="IronForge Fitness Logo" width="80" />
  </a>
  <br />
  <h1>IronForge Fitness</h1>
  <p>
    <strong>Fitness Website & Management API — React + TypeScript + Express</strong>
  </p>
  <p>
    <a href="#features">Features</a> ·
    <a href="#tech-stack">Tech Stack</a> ·
    <a href="#getting-started">Getting Started</a> ·
    <a href="#project-structure">Structure</a> ·
    <a href="#backend">Backend API</a>
  </p>
  <br />
</div>

## Overview

IronForge Fitness is a modern, high-performance landing page for a premium fitness studio. Built with React and TypeScript, it features smooth animations powered by Framer Motion, a responsive design system using Tailwind CSS, and a Node.js/Express backend for fitness management workflows.

The design emphasizes a dark, bold aesthetic with red accents, glassmorphism cards, and scroll-triggered animations — creating an immersive brand experience.

## Features

- **Single-page layout** with 13 fluid sections and hash-based anchor navigation
- **Animated hero section** with staggered entrance animations and live stat counters
- **Interactive BMI calculator** with real-time health status feedback
- **Membership toggle** (monthly/yearly) with dynamic pricing
- **Trainer showcase** grid with hover effects
- **Weekly class schedule** filterable by day
- **Image gallery** with Swiper carousel and lightbox
- **Testimonials carousel** with autoplay
- **FAQ accordion** with smooth expand/collapse
- **Contact form** with validation (connected to backend API)
- **Scroll-triggered reveals** using Intersection Observer
- **Responsive design** — mobile-first with a slide-out navigation menu
- **Glassmorphism UI** — frosted glass cards, glow effects, gradient buttons
- **Backend API** with MongoDB, JWT auth, and file uploads

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| [React 18](https://reactjs.org/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion 12](https://www.framer.com/motion/) | Animations & transitions |
| [Swiper 14](https://swiperjs.com/) | Carousels & sliders |
| [React Router DOM 7](https://reactrouter.com/) | Hash-based anchor routing |
| [React Icons](https://react-icons.github.io/react-icons/) | Icon library (Feather Icons) |

### Backend

| Technology | Purpose |
|---|---|
| [Node.js](https://nodejs.org/) | Runtime |
| [Express](https://expressjs.com/) | Web framework |
| [MongoDB Atlas](https://www.mongodb.com/atlas) | Database |
| [Mongoose](https://mongoosejs.com/) | ODM |
| [JWT](https://jwt.io/) | Authentication |
| [bcryptjs](https://github.com/dcodeIO/bcrypt.js) | Password hashing |
| [Multer](https://github.com/expressjs/multer) | File uploads |
| [Nodemailer](https://nodemailer.com/) | Email service |
| [Swagger](https://swagger.io/) | API documentation |

## Design System

### Colors

| Token | Value | Usage |
|---|---|---|
| `dark` | `#090909` | Page background |
| `card` | `#111111` | Card backgrounds |
| `primary` | `#ff3b30` | Buttons, accents, highlights |
| `accent` | `#ffd54f` | Secondary accent (gold) |

### Typography

| Font | Usage |
|---|---|
| [Outfit](https://fonts.google.com/specimen/Outfit) | Headings |
| [Poppins](https://fonts.google.com/specimen/Poppins) | Body text |
| [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | Display/text accents |

### Effects

- **Glass cards**: `bg-white/5` + `backdrop-blur-xl` + `border-white/[0.06]`
- **Button gradient**: `linear-gradient(135deg, #ff3b30, #ff6b35)`
- **Glow shadow**: `0 0 20px rgba(255,59,48,0.3)`
- **Animations**: float, pulse-glow, slide-up, slide-down, fade-in, scale-in, shimmer

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Frontend

```bash
# Clone the repository
git clone https://github.com/Daniel-code69/gym-website.git
cd gym-website

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

### Backend Setup

See the [Backend Documentation](./server/README.md) for detailed setup instructions including MongoDB configuration, environment variables, and seed data.

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and secrets
npm install
npm run seed
npm run dev
```

The API will be available at `http://localhost:5000/api`.

## Project Structure

```
gym-website/
├── public/                        # Static assets
├── src/
│   ├── components/
│   │   ├── layout/                # Navbar, MobileMenu, Footer, LoadingScreen, ScrollToTop
│   │   ├── sections/              # Hero, About, Membership, Trainers, Gallery, Contact, etc.
│   │   └── ui/                    # Button, GlassCard, SectionTitle, AnimatedCounter, ScrollReveal
│   ├── data/                      # Static content (plans, trainers, classes, gallery, etc.)
│   ├── hooks/                     # Custom hooks (useCounter, useScrollReveal)
│   ├── pages/                     # Home (lazy-loads all sections)
│   ├── styles/                    # Global CSS with Tailwind directives
│   └── utils/                     # Animation variants, helper functions
├── server/                        # Backend API (Express + MongoDB)
│   ├── config/                    # Database, env, Swagger config
│   ├── controllers/               # Route handlers
│   ├── middleware/                # Auth, validation, error handling
│   ├── models/                    # Mongoose schemas
│   ├── routes/                    # API routes
│   ├── services/                  # Business logic
│   ├── utils/                     # Utilities
│   ├── validators/                # express-validator rules
│   └── uploads/                   # Image uploads
├── index.html                     # Entry HTML
├── vite.config.ts                 # Vite configuration
├── tailwind.config.js             # Tailwind theme
├── tsconfig.json                  # TypeScript configuration
└── package.json
```

## Backend

The backend is a complete REST API with:

- **Authentication** — Register, login, JWT (access + refresh tokens), forgot/reset password
- **User management** — Profile update, membership approval, role-based access (user/admin)
- **Trainers** — CRUD with image upload
- **Classes** — Weekly schedule with day filtering
- **Membership plans** — CRUD with featured plan support
- **Bookings** — Book classes or trainers with capacity validation
- **Contact** — Form submissions with admin read/unread management
- **Gallery** — Image management
- **Announcements** — Site announcements
- **Dashboard** — Admin stats (user counts, booking status distribution, recent activity)

### API Documentation

Full interactive Swagger docs available at `/api-docs` when the server is running:

```
http://localhost:5000/api-docs
```

### API Endpoints Overview

| Resource | Endpoints | Auth |
|---|---|---|
| **Health** | `GET /api/health` | Public |
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/profile`, `PUT /api/auth/change-password`, `POST /api/auth/forgot-password`, `PUT /api/auth/reset-password/:token` | Mixed |
| **Users** | `GET /api/users`, `PUT /api/users/:id`, `DELETE /api/users/:id`, `PUT /api/users/:id/approve-membership` | Admin |
| **Trainers** | `GET /api/trainers`, `POST /api/trainers`, `PUT /api/trainers/:id`, `DELETE /api/trainers/:id` | Mixed |
| **Classes** | `GET /api/classes`, `POST /api/classes`, `PUT /api/classes/:id`, `DELETE /api/classes/:id` | Mixed |
| **Memberships** | `GET /api/memberships`, `POST /api/memberships`, `PUT /api/memberships/:id`, `DELETE /api/memberships/:id` | Mixed |
| **Bookings** | `GET /api/bookings`, `POST /api/bookings`, `PUT /api/bookings/:id/cancel`, `DELETE /api/bookings/:id` | User |
| **Contact** | `POST /api/contact`, `GET /api/contact`, `PUT /api/contact/:id/read` | Mixed |
| **Gallery** | `GET /api/gallery`, `POST /api/gallery`, `DELETE /api/gallery/:id` | Mixed |
| **Announcements** | `GET /api/announcements`, `POST /api/announcements`, `PUT /api/announcements/:id`, `DELETE /api/announcements/:id` | Mixed |
| **Dashboard** | `GET /api/dashboard/stats`, `GET /api/dashboard/recent-activity` | Admin |

See the [complete backend README](./server/README.md) for detailed API documentation.

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | TypeScript check + Vite production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run seed` | (Server) Seed database with sample data |

## Deployment

### Frontend (Static Hosting)

```bash
npm run build
# Deploy the dist/ folder to any static host:
#   Vercel:  vercel --prod
#   Netlify: netlify deploy --prod
#   GitHub Pages: gh-pages -d dist
```

### Backend (Docker)

```bash
cd server
docker compose up -d
```

### Environment Variables

Copy `server/.env.example` to `server/.env` and configure:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/gym-website
JWT_SECRET=your_secure_secret
JWT_REFRESH_SECRET=your_secure_refresh_secret
CLIENT_URL=http://localhost:5173
```

## Project status

Development portfolio project. Review environment configuration, dependency security, authentication and authorization before deployment. Builds, automated tests and live deployment have not been independently verified for this documentation update.

## License

See repository licensing information before reusing the code.

---

<div align="center">
  <sub>Developer portfolio project · <a href="https://github.com/Daniel-code69">GitHub profile</a></sub>
</div>
