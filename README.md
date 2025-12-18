# CRDT Agents App

Next.js frontend for the CRDT Agents platform - AI-powered business analytics.

## Overview

This is the frontend application for CRDT Agents, providing:
- Integration marketplace (connect Stripe, PostgreSQL, etc.)
- Real-time findings dashboard
- Agent status monitoring
- Indicator threshold configuration

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment

```bash
cp .env.local.example .env.local
# Edit .env.local with your Clerk keys
```

Required environment variables:
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - Clerk publishable key
- `CLERK_SECRET_KEY` - Clerk secret key
- `NEXT_PUBLIC_API_URL` - Backend API URL (default: http://localhost:8000)

### 3. Start Development Server

```bash
npm run dev
```

App will be available at http://localhost:3000

## Project Structure

```
app/
├── (auth)/          # Sign-in, sign-up pages
├── (dashboard)/     # Protected dashboard pages
components/
├── ui/              # shadcn/ui components
├── findings/        # Finding-related components
lib/
├── api.ts           # Backend API client
├── hooks/           # SWR data hooks
types/
└── index.ts         # TypeScript definitions
```

## Development

```bash
# Run development server
npm run dev

# Type check
npm run typecheck

# Lint
npm run lint

# Build for production
npm run build
```

## Related

- [crdt-agents-api](../crdt-agents-api) - Python/FastAPI backend

## License

MIT
