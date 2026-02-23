# Implementation Plan: Premium Frontend UI for Multi-User Todo App

**Branch**: `005-frontend-premium-ui` | **Date**: 2026-02-19 | **Spec**: [specs/005-frontend-premium-ui/spec.md](../spec.md)
**Input**: Premium Frontend UI specification with glassmorphism, purple-blue-violet gradients, micro-animations, and responsive design

## Summary

Build a complete, stunning Next.js 16+ frontend for the multi-user todo app with premium aesthetics before backend integration. The technical approach focuses on:
- **Visual Excellence**: Purple-blue-violet gradients (from-violet-600 via-indigo-500 to-blue-600), glassmorphism cards, animated hovers
- **User Experience**: Smooth 60fps animations, mobile-first responsive design, dark/light theme toggle
- **Mock Data Strategy**: Hardcoded task arrays with centralized `/lib/api.ts` for easy backend swap
- **Component Architecture**: Reusable components (GradientButton, GlassCard, TaskCard, etc.) with consistent styling
- **Authentication Placeholders**: Better Auth integration points prepared but not implemented

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode)
**Primary Dependencies**: Next.js 16+, React 18+, Tailwind CSS 3.4+, Framer Motion (for advanced animations)
**Storage**: Browser localStorage (theme preference, mock user session)
**Testing**: Manual testing via `npm run dev` + browser dev tools (Lighthouse, mobile emulation)
**Target Platform**: Web browsers (Chrome, Firefox, Safari, Edge) - desktop and mobile
**Project Type**: Frontend-only (web application with mock data)
**Performance Goals**: 60fps animations, <2s page load on 3G, Lighthouse score >90
**Constraints**: Tailwind CSS only (no custom CSS files), mobile-first breakpoints, WCAG AA contrast
**Scale/Scope**: 8 pages, 10+ reusable components, 2 theme variants (dark/light)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Principle Compliance

- ✅ **I. Evolution-First**: Frontend-first approach aligns with Phase II web app transition. Backend integration deferred but architecture prepared.
- ✅ **II. Multi-User Isolation**: Mock data simulates single-user context. Auth placeholders will enforce user isolation when integrated.
- ✅ **III. Auth Bridge**: Better Auth integration points prepared (JWT token storage, Authorization header attachment). JWKS verification deferred to backend phase.
- ⚠️ **IV. Persistence Required**: Mock data uses localStorage only. Neon PostgreSQL integration deferred to backend phase (acceptable for frontend-first milestone).
- ✅ **V. Agentic Workflow Only**: Plan follows spec → plan → tasks → AI code gen workflow. No manual coding.
- ✅ **VI. REST API Design**: `/lib/api.ts` prepared with exact endpoint structure from constitution. Mock responses match API contract.
- ✅ **VII. Frontend-Backend Contract**: Next.js 16+ + TypeScript + Tailwind CSS matches constitution. Better Auth placeholder aligns with JWT bridge.
- ✅ **VIII. Testable MVP**: All 5 core features represented in UI (Create, List, View, Update, Delete + Toggle). Mock data enables full UI testing.

**Gate Status**: PASSED (⚠️ warning accepted - localStorage temporary for frontend milestone)

## Project Structure

### Documentation (this feature)

```text
specs/005-frontend-premium-ui/
├── plan.md              # This file
├── research.md          # Phase 0 output (resolved clarifications)
├── data-model.md        # Phase 1 output (mock data schemas)
├── quickstart.md        # Phase 1 output (setup & run instructions)
├── contracts/           # Phase 1 output (API interface definitions)
│   └── api-types.ts     # TypeScript interfaces for API mock
└── tasks.md             # Phase 2 output (task breakdown)
```

### Source Code (frontend directory)

```text
frontend/
├── app/
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Landing/home page
│   ├── signin/
│   │   └── page.tsx         # Sign in page
│   ├── signup/
│   │   └── page.tsx         # Sign up page
│   ├── tasks/
│   │   ├── page.tsx         # Tasks dashboard
│   │   └── [id]/
│   │       └── page.tsx     # Task detail/edit (or modal)
│   └── globals.css          # Global styles + Tailwind
├── components/
│   ├── ui/
│   │   ├── GradientButton.tsx
│   │   ├── GlassCard.tsx
│   │   ├── FloatingInput.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── EmptyState.tsx
│   ├── task/
│   │   ├── TaskCard.tsx
│   │   ├── TaskList.tsx
│   │   ├── TaskForm.tsx
│   │   ├── StatusBadge.tsx
│   │   └── TaskModal.tsx
│   └── layout/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── ThemeToggle.tsx
├── lib/
│   ├── api.ts               # Mock API calls (future real backend)
│   ├── mock-data.ts         # Hardcoded tasks array
│   ├── auth.ts              # Better Auth placeholders
│   └── utils.ts             # Helper functions (classNames, etc.)
├── hooks/
│   ├── useTasks.ts          # Task state management
│   ├── useAuth.ts           # Auth state management
│   └── useTheme.ts          # Theme toggle persistence
├── types/
│   └── index.ts             # TypeScript type definitions
├── public/
│   └── images/
│       └── empty-state.svg  # Placeholder illustration
├── tailwind.config.ts       # Tailwind config with custom animations
├── tsconfig.json            # TypeScript strict config
└── package.json             # Dependencies
```

**Structure Decision**: Monorepo with `/frontend/` directory at repository root. Next.js 16+ App Router structure with `app/` directory. Components organized by domain (ui, task, layout).

## Complexity Tracking

> **Justification for Frontend-First Approach**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Frontend before backend | Hackathon judges need visual "wow" factor first; UI polish requires iteration time | Building backend first would delay visual polish; judges evaluate aesthetics early |
| Mock data instead of real API | Enables rapid UI iteration without backend dependencies; easy to swap later | Waiting for backend would block frontend progress; mock data is standard practice |
| Framer Motion for animations | Tailwind animations insufficient for complex sequences (modal overlays, checkmark fills) | Pure Tailwind would limit micro-animation quality; Framer Motion is lightweight |
| 10+ reusable components | Consistency across 8 pages requires component library; reduces duplication | Copy-paste styling would create maintenance nightmare; inconsistent animations |

## Phase 0: Research & Technical Decisions

### Research Topics

1. **Next.js 16+ App Router Best Practices**
   - Decision: Use `app/` directory with Server Components by default, Client Components where interactivity needed
   - Rationale: Latest stable Next.js pattern; better performance; future-proof
   - Alternatives: Pages router (rejected - legacy), mixed approach (rejected - complexity)

2. **Tailwind CSS Animation Strategy**
   - Decision: Tailwind utilities for simple hovers/transitions; Framer Motion for complex animations
   - Rationale: Balance performance with animation quality; Tailwind for 80%, Framer for 20%
   - Alternatives: Pure Tailwind (rejected - limited), pure Framer (rejected - overkill)

3. **Glassmorphism Implementation**
   - Decision: `backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl` pattern
   - Rationale: Tailwind-native; performant; consistent across browsers
   - Alternatives: Custom CSS (rejected - violates constitution), images (rejected - not responsive)

4. **Gradient Animation Techniques**
   - Decision: CSS `background-position` animation with `@keyframes` in Tailwind config
   - Rationale: Smooth, performant, GPU-accelerated
   - Alternatives: JavaScript animation (rejected - janky), SVG gradients (rejected - complex)

5. **Mobile Navigation Pattern**
   - Decision: Bottom navigation bar on mobile (<768px), sidebar on desktop
   - Rationale: Thumb-friendly on mobile; familiar pattern; preserves screen real estate
   - Alternatives: Hamburger menu (rejected - hidden navigation), responsive sidebar (rejected - awkward on small screens)

**Output**: `research.md` created with all decisions documented

## Phase 1: Design & Contracts

### Data Model (Mock Data)

**Task Entity** (matches constitution schema):
```typescript
interface Task {
  id: number;              // Auto-increment (mock)
  user_id: string;         // From JWT (mock: "user-1")
  title: string;           // Required, max 200 chars
  description?: string;    // Optional, max 1000 chars
  completed: boolean;      // Default false
  created_at: string;      // ISO 8601 datetime
  updated_at: string;      // ISO 8601 datetime
}
```

**User Entity** (simplified for mock):
```typescript
interface User {
  id: string;              // UUID (mock)
  name: string;            // Display name
  email: string;           // For signin
  avatar?: string;         // Placeholder URL
}
```

**State Management**:
- Tasks: React Context + localStorage persistence (mock)
- Auth: React Context + localStorage (mock session)
- Theme: React Context + localStorage (persistent preference)

**Output**: `data-model.md` with full entity definitions and validation rules

### API Contracts (TypeScript Interfaces)

**File**: `contracts/api-types.ts`

```typescript
// Request/Response types matching constitution REST API
interface TaskCreateRequest {
  title: string;
  description?: string;
}

interface TaskUpdateRequest {
  title?: string;
  description?: string;
  completed?: boolean;
}

interface TaskResponse {
  id: number;
  user_id: string;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

interface ListTasksParams {
  status?: 'all' | 'pending' | 'completed';
  sort?: 'created' | 'title';
}

// API interface (mock implementation now, real later)
interface TaskAPI {
  listTasks(params: ListTasksParams): Promise<TaskResponse[]>;
  createTask(data: TaskCreateRequest): Promise<TaskResponse>;
  getTask(id: number): Promise<TaskResponse>;
  updateTask(id: number, data: TaskUpdateRequest): Promise<TaskResponse>;
  deleteTask(id: number): Promise<void>;
  toggleComplete(id: number): Promise<TaskResponse>;
}
```

**Output**: `contracts/api-types.ts` with full TypeScript definitions

### Quickstart Guide

**File**: `quickstart.md`

```markdown
# Quickstart: Premium Frontend Development

## Prerequisites
- Node.js 18+ installed
- npm or pnpm package manager
- Modern browser (Chrome/Firefox/Edge)

## Setup
1. Navigate to frontend: `cd frontend`
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` (if needed)
4. Start dev server: `npm run dev`
5. Open http://localhost:3000

## Development Workflow
- Hot reload enabled - changes reflect instantly
- Check mobile view: DevTools → Toggle Device Toolbar
- Test animations: Hover buttons, cards, inputs
- Verify theme toggle: Click sun/moon icon

## Testing Checklist
- [ ] Landing page loads with gradient animation
- [ ] Sign in/up forms have floating labels
- [ ] Dashboard shows task cards with hover effects
- [ ] Mobile navigation works (bottom bar)
- [ ] Theme toggle persists on refresh
- [ ] All animations run at 60fps

## Common Issues
- **Port 3000 in use**: Run `npm run dev -- -p 3001`
- **Tailwind not loading**: Delete `.next/` and restart
- **TypeScript errors**: Run `npm run type-check`
```

## Constitution Check (Post-Design)

*Re-evaluation after Phase 1 design completion*

- ✅ All principles remain compliant
- ✅ Mock data strategy documented as temporary
- ✅ API contracts match constitution REST endpoints
- ✅ Component structure supports future auth integration

**Final Gate Status**: PASSED - Ready for task breakdown

## Implementation Tasks Overview

**Total Tasks**: 15 (sequential with some parallel opportunities)

### Phase 1: Foundation (Tasks 1-3)
1. Project initialization + Tailwind config
2. Root layout + global styles + theme provider
3. Navigation sidebar (desktop) + bottom bar (mobile)

### Phase 2: Auth Pages (Tasks 4-6)
4. Landing page with hero + gradient CTA buttons
5. Sign in page with glassmorphism card
6. Sign up page with name + confirm password

### Phase 3: Dashboard Core (Tasks 7-10)
7. Tasks dashboard layout + header with avatar
8. TaskCard component with hover animations
9. TaskList component + filtering UI
10. Add task form + modal

### Phase 4: Interactions (Tasks 11-13)
11. Toggle complete animation (checkmark fill)
12. Edit task modal with blur overlay
13. Delete confirmation + fade-out animation

### Phase 5: Polish (Tasks 14-15)
14. Empty state illustration + loading skeletons
15. Responsive audit + performance optimization

**Next Step**: Run `/sp.tasks` to break these into detailed, implementable tasks with file paths and acceptance criteria.
