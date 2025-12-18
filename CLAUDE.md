# CLAUDE.md - crdt-agents-app

## Project Overview

Next.js 14+ frontend for the CRDT Agents platform. Provides the user interface for:
- Connecting data source integrations (Stripe, PostgreSQL)
- Viewing AI-generated findings and insights
- Running and monitoring analysis agents
- Configuring alert thresholds

**Related Repository**: `crdt-agents-api` (Python/FastAPI backend)

## Tech Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| Framework | Next.js 14 | React with App Router |
| Auth | Clerk | OAuth, email/password auth |
| Styling | Tailwind CSS | Utility-first CSS |
| Components | shadcn/ui | Pre-built accessible components |
| Data Fetching | SWR | Caching, revalidation |
| Types | TypeScript | Type safety |

## Skills Required

| Skill | Level | Purpose |
|-------|-------|---------|
| React | Expert | Component development |
| Next.js App Router | Strong | Server/Client components |
| TypeScript | Strong | Strict type definitions |
| Tailwind CSS | Intermediate | Responsive design |
| Clerk | Intermediate | Auth hooks, middleware |

## Project Structure

```
app/
├── layout.tsx              # Root layout with ClerkProvider
├── page.tsx                # Landing page (public)
├── globals.css             # Global styles
├── (auth)/                 # Auth pages (public)
│   ├── sign-in/[[...sign-in]]/page.tsx
│   └── sign-up/[[...sign-up]]/page.tsx
└── (dashboard)/            # Protected dashboard
    ├── layout.tsx          # Dashboard layout with sidebar
    ├── page.tsx            # Dashboard home
    ├── findings/page.tsx   # Findings list
    ├── integrations/       # Integration marketplace
    ├── agents/page.tsx     # Agent management
    └── settings/           # User settings

components/
├── ui/                     # shadcn/ui components
│   ├── button.tsx
│   ├── card.tsx
│   └── badge.tsx
├── dashboard/              # Dashboard-specific
├── findings/               # Finding cards, lists
│   └── FindingCard.tsx
└── integrations/           # Integration cards

lib/
├── api.ts                  # Backend API client
├── utils.ts                # Utility functions
└── hooks/                  # SWR data hooks
    ├── useFindings.ts
    ├── useIntegrations.ts
    └── useAgentStatus.ts

types/
└── index.ts                # TypeScript type definitions
```

## Key Files

| File | Purpose |
|------|---------|
| app/layout.tsx | ClerkProvider, global fonts |
| app/(dashboard)/layout.tsx | Sidebar navigation |
| lib/api.ts | Backend API client with auth |
| lib/hooks/*.ts | SWR hooks for data fetching |
| middleware.ts | Clerk route protection |
| types/index.ts | TypeScript interfaces |

## Environment Variables

```bash
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Commands

```bash
# Development
npm run dev

# Build
npm run build

# Start production
npm start

# Type check
npm run typecheck

# Lint
npm run lint
```

## Routes

| Route | Access | Purpose |
|-------|--------|---------|
| / | Public | Landing page |
| /sign-in | Public | Clerk sign-in |
| /sign-up | Public | Clerk sign-up |
| /dashboard | Protected | Main dashboard |
| /integrations | Protected | Integration marketplace |
| /findings | Protected | All findings list |
| /agents | Protected | Agent management |
| /settings | Protected | User settings |

## Authentication Flow

1. User visits protected route
2. Clerk middleware checks for session
3. If no session, redirect to /sign-in
4. User signs in via Clerk
5. Clerk sets session cookie
6. API calls include session token via credentials: "include"
7. Backend verifies Clerk JWT

## API Communication

```typescript
// lib/api.ts
const response = await fetch(`${API_BASE}${endpoint}`, {
  headers: { "Content-Type": "application/json" },
  credentials: "include", // Include Clerk session cookie
});
```

## Code Standards

- TypeScript strict mode enabled
- Server Components by default
- Use 'use client' only when needed (hooks, interactivity)
- shadcn/ui for consistent UI components
- SWR for client-side data fetching
- Never store secrets in frontend code
- Use relative imports with @/ alias

## Component Patterns

### Server Component (default)
```tsx
// app/(dashboard)/page.tsx
export default async function DashboardPage() {
  // Fetch data on server
  return <div>...</div>;
}
```

### Client Component (for interactivity)
```tsx
// components/FindingCard.tsx
"use client";

import { useState } from "react";

export function FindingCard({ finding }) {
  const [expanded, setExpanded] = useState(false);
  return <div onClick={() => setExpanded(!expanded)}>...</div>;
}
```

## Interaction with Backend

The frontend communicates with `crdt-agents-api` via REST:

1. **Auth**: Clerk handles authentication; backend verifies JWT
2. **Integrations**: List marketplace, connect/disconnect
3. **Findings**: Query with filters, pagination
4. **Agents**: Check status, trigger runs
5. **Indicators**: View/update thresholds

All API calls go through `lib/api.ts` which handles:
- Adding auth credentials
- Error handling
- Response parsing
