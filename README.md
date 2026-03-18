# MedDash — B2B Healthcare Operations Dashboard

A modern B2B Healthcare SaaS dashboard for managing patient records, monitoring operational metrics, and tracking clinical analytics.

**Live Demo:** [Deployed Link]
**Demo Credentials:** `demo@meddash.com` / `Demo@1234`

---

## Features

- **Authentication** — Firebase email/password login with session persistence, protected routes, and error handling
- **Dashboard** — Operational overview with 8 metric cards, recent activity feed, and quick actions
- **Analytics** — Interactive charts (Line, Bar, Pie/Donut, Area) powered by Recharts
- **Patient Management** — 25 patient records with Grid/List view toggle, search/filter, and view persistence across navigation
- **Notifications** — Service Worker with browser notification support, in-app notification dropdown, and fallback banner
- **Error Handling** — Error Boundaries, loading skeletons, empty states, and error-with-retry on every page
- **Responsive** — Fully responsive across desktop, tablet, and mobile with collapsible sidebar

## Tech Stack

| Category | Choice |
|----------|--------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite 5 |
| State Management | Zustand |
| Routing | React Router v6 |
| Styling | Tailwind CSS 3 |
| Charts | Recharts |
| Auth | Firebase Authentication |
| Icons | Lucide React |
| Deployment | Vercel |

## Architecture

```
src/
├── app/           → App root with auth initialization
├── components/    → Shared reusable UI components (17 components)
├── config/        → Firebase configuration
├── features/      → Feature modules (auth, dashboard, analytics, patients)
├── hooks/         → Custom React hooks
├── layouts/       → Page layout shells (AuthLayout, MainLayout)
├── mocks/         → Realistic mock data (25 patients, metrics, charts)
├── routes/        → Route definitions + ProtectedRoute guard
├── services/      → Data access layer (Firebase, mock services)
├── store/         → Zustand stores (auth, patients)
├── types/         → Shared TypeScript interfaces
└── utils/         → Utility functions
```

### Key Design Decisions

1. **Feature-based modular structure** — Each feature (auth, dashboard, analytics, patients) is self-contained with its own components. This architecture is micro-frontend ready — any module can be extracted into an independently deployable unit using Module Federation or Single-SPA.

2. **Service layer abstraction** — All data access goes through service functions (e.g., `patientService.getPatients()`). Mock data sits behind async service calls with simulated delay, making it trivial to swap with real API calls later.

3. **Zustand over Redux** — Chose Zustand for minimal boilerplate and excellent TypeScript support. Auth and patient state is global (shared across pages); dashboard and analytics data is page-local (only needed on one page).

4. **Lazy-loaded routes** — Dashboard, Analytics, and Patients pages are code-split via `React.lazy`. This reduces initial bundle size — analytics with Recharts loads only when visited.

5. **Service Worker strategy** — Raw Service Worker (no Workbox) for clarity. Triggers local notifications for patient follow-ups with in-app fallback banner if permission is denied.

## Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with Email/Password authentication enabled

### Setup

```bash
# Clone the repository
git clone <repo-url>
cd meddash

# Install dependencies
npm install

# Configure environment (optional — defaults are provided for demo)
cp .env.example .env
# Edit .env with your Firebase config values

# Start development server
npm run dev
```

### Firebase Setup

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable **Authentication → Email/Password** provider
3. Create a test user: `demo@meddash.com` / `Demo@1234`
4. Copy the Firebase config values to your `.env` file

### Build

```bash
npm run build       # Production build
npm run preview     # Preview production build locally
```

## Deployment (Vercel)

1. Push code to a GitHub repository
2. Import the repo at [vercel.com](https://vercel.com)
3. Add environment variables from `.env.example` in Vercel project settings
4. Deploy — Vercel auto-detects Vite and configures the build

## Performance

- **Route-level code splitting** — Each page loads on demand via `React.lazy`
- **Memoized list items** — `PatientCard` and `PatientRow` use `React.memo`
- **Optimized bundle** — Initial load ~125KB gzipped (analytics charts load separately)
- **Skeleton loading** — Every data fetch shows placeholder UI, never a blank screen

## Scalability Notes

This architecture is designed to grow into a production system:

- **Real APIs** — Replace mock service implementations with `fetch()` calls; zero component changes needed
- **Advanced Filters / Pagination** — Basic search is implemented; extend with status filters, sorting, and server-side pagination
- **Role-based access control** — Extend `User` type with `role`, add permission checks to `ProtectedRoute`
- **Patient detail page** — Add `/patients/:id` route with detail view or slide-in drawer
- **Real push notifications** — Integrate Firebase Cloud Messaging; SW already handles `notificationclick`
- **Micro-frontend extraction** — Each `features/` module is self-contained and can become an independent MFE

## Trade-offs & Assumptions

| Decision | Trade-off | Rationale |
|----------|-----------|-----------|
| Mock data over real API | No live data updates | Frontend-focused assignment; service layer makes API swap straightforward |
| Zustand over Redux | Smaller ecosystem | Faster development, less boilerplate, sufficient for 4 pages |
| Tailwind over CSS Modules | Utility classes in JSX | Rapid styling, consistent design tokens, smaller CSS bundle |
| Local notifications (not push) | No real-time server push | Demonstrates Service Worker capability without backend infra |
| No patient CRUD | Display-only | Assignment scope is "display patient data" in grid/list views |
| Inline Firebase config fallback | Config visible in source | Firebase client keys are safe to expose — security is enforced by Firebase Security Rules |
# meddash
