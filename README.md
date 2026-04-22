# Vite React Production Boilerplate

A production-ready React boilerplate with modern tooling.

## Stack

| Tool | Purpose |
|------|---------|
| Vite | Build tool & dev server |
| React 18 | UI library |
| React Router v6 | Client-side routing |
| Tailwind CSS v3 | Utility-first CSS |
| shadcn/ui | Accessible component primitives |
| Framer Motion | Animations |
| React Query | Server-state management |
| Zustand | Client-state management |
| React Hook Form + Zod | Form handling & validation |
| Axios | HTTP client |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/          # shadcn/ui primitives (Button, Card, Input…)
│   ├── layout/      # Navbar, RootLayout
│   └── common/      # PageWrapper, ErrorBoundary, Spinner
├── pages/           # Route-level page components
├── hooks/           # Custom React hooks
├── lib/             # utils, api client, constants
├── store/           # Zustand stores
├── services/        # API service functions
└── types/           # TypeScript types (if needed)
```

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```
VITE_API_BASE_URL=http://localhost:8000/api
```

## Adding shadcn/ui Components

```bash
npx shadcn@latest add <component-name>
```
