# Premium Frontend UI Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-02-19

## Active Technologies

**Frontend Stack** (from plan.md):
- **Next.js 16+**: App Router architecture with `app/` directory
- **React 18+**: Server Components by default, Client Components for interactivity
- **TypeScript 5.x**: Strict mode, type-safe components
- **Tailwind CSS 3.4+**: Utility-first styling, custom animations
- **Framer Motion**: Complex animations (modals, checkmarks, transitions)

**Development Tools**:
- **npm**: Package manager
- **Vite**: Not used (Next.js built-in dev server)
- **ESLint**: Code linting
- **Prettier**: Code formatting (if configured)

**State Management**:
- **React Context**: Tasks, Auth, Theme contexts
- **localStorage**: Mock data persistence (temporary until backend integration)

**Testing**:
- Manual testing via browser DevTools
- Lighthouse for performance audits
- Mobile emulation for responsive testing

## Project Structure

```text
frontend/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx            # Root layout with providers
│   ├── page.tsx              # Landing/home page
│   ├── signin/
│   │   └── page.tsx          # Sign in page
│   ├── signup/
│   │   └── page.tsx          # Sign up page
│   ├── tasks/
│   │   ├── page.tsx          # Tasks dashboard
│   │   └── [id]/
│   │       └── page.tsx      # Task detail/edit
│   └── globals.css           # Global styles + Tailwind
├── components/
│   ├── ui/                   # Generic reusable components
│   │   ├── GradientButton.tsx
│   │   ├── GlassCard.tsx
│   │   ├── FloatingInput.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── EmptyState.tsx
│   ├── task/                 # Task-specific components
│   │   ├── TaskCard.tsx
│   │   ├── TaskList.tsx
│   │   ├── TaskForm.tsx
│   │   ├── StatusBadge.tsx
│   │   └── TaskModal.tsx
│   └── layout/               # Layout components
│       ├── Navbar.tsx
│       ├── Sidebar.tsx
│       └── ThemeToggle.tsx
├── lib/
│   ├── api.ts                # Mock API calls (future: real backend)
│   ├── mock-data.ts          # Hardcoded tasks array
│   ├── auth.ts               # Better Auth placeholders
│   └── utils.ts              # Helper functions
├── hooks/
│   ├── useTasks.ts           # Task state management
│   ├── useAuth.ts            # Auth state management
│   └── useTheme.ts           # Theme toggle persistence
├── types/
│   └── index.ts              # TypeScript type definitions
├── public/
│   └── images/
│       └── empty-state.svg   # Placeholder illustration
├── tailwind.config.ts        # Tailwind config with custom animations
├── tsconfig.json             # TypeScript strict config
└── package.json              # Dependencies
```

## Commands

```bash
# Development
npm run dev          # Start dev server (localhost:3000)

# Build & Production
npm run build        # Create production build
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler
```

## Code Style

**TypeScript**:
- Strict mode enabled
- Explicit return types on functions
- Interface over type for object shapes
- Const over let (immutability preference)

**React Components**:
- Functional components with TypeScript interfaces
- Named exports for components
- Destructured props with inline interface
- Server Components by default, `'use client'` for interactivity

**Tailwind CSS**:
- Utility classes only (no custom CSS files)
- Responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`
- State prefixes: `hover:`, `focus:`, `active:`, `group-hover:`
- Custom animations in `tailwind.config.ts`

**File Naming**:
- Components: PascalCase (e.g., `TaskCard.tsx`)
- Utilities: camelCase (e.g., `utils.ts`)
- Pages: `page.tsx` (Next.js convention)
- Layouts: `layout.tsx` (Next.js convention)

**Component Structure**:
```typescript
interface Props {
  // Props definition
}

export function ComponentName({ prop1, prop2 }: Props) {
  // Component implementation
  return <div>...</div>;
}
```

## Recent Changes

**005-frontend-premium-ui** (2026-02-19):
- Added Next.js 16+ with App Router
- Added Tailwind CSS with custom gradient animations
- Added Framer Motion for complex animations
- Created premium UI specification with glassmorphism theme
- Defined mock data strategy with localStorage persistence
- Prepared API contracts for future backend integration

<!-- MANUAL ADDITIONS START -->
<!-- Add any manual notes, team conventions, or project-specific guidance here -->
<!-- MANUAL ADDITIONS END -->
