# Research & Technical Decisions: Premium Frontend UI

**Feature**: 005-frontend-premium-ui
**Date**: 2026-02-19
**Purpose**: Document all technical decisions made during Phase 0 research to resolve NEEDS CLARIFICATION items

---

## Decision 1: Next.js 16+ App Router Architecture

**What was chosen**: Use Next.js 16+ with `app/` directory structure, Server Components by default, Client Components for interactivity

**Why chosen**:
- Latest stable Next.js pattern (future-proof)
- Better performance with automatic code splitting
- Server Components reduce bundle size
- App Router provides better nested layout support

**Alternatives considered**:
- Pages router (legacy, being deprecated)
- Mixed approach (too complex for team)

**Impact**: All pages use `app/` directory structure with `layout.tsx` and `page.tsx` files

---

## Decision 2: Animation Strategy (Tailwind + Framer Motion)

**What was chosen**: Tailwind CSS utilities for simple hovers/transitions (80%), Framer Motion for complex animations (20%)

**Why chosen**:
- Tailwind: Performant, zero-config, consistent
- Framer Motion: Smooth complex sequences (modal overlays, checkmark fills, particle effects)
- Balance between performance and animation quality

**Alternatives considered**:
- Pure Tailwind (rejected - limited animation capabilities)
- Pure Framer Motion (rejected - overkill, larger bundle)
- Custom CSS keyframes (rejected - violates "Tailwind only" rule)

**Implementation**:
```bash
npm install framer-motion
```

**Tailwind config additions**:
```typescript
animation: {
  'gradient-flow': 'gradient-flow 3s ease infinite',
  'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  'spin-slow': 'spin 3s linear infinite',
}
```

---

## Decision 3: Glassmorphism Implementation

**What was chosen**: Pure Tailwind utility classes

**Pattern**:
```typescript
className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl"
```

**Why chosen**:
- Tailwind-native (no custom CSS)
- Performant (GPU-accelerated backdrop-filter)
- Consistent across modern browsers
- Easy to adjust opacity/blur values

**Alternatives considered**:
- Custom CSS with `backdrop-filter` (rejected - violates constitution)
- PNG background images (rejected - not responsive, not dynamic)
- SVG filters (rejected - complex, browser support issues)

**Browser support**: Chrome 76+, Firefox 103+, Safari 9+, Edge 79+

---

## Decision 4: Gradient Animation Technique

**What was chosen**: CSS `background-position` animation with custom `@keyframes` in Tailwind config

**Implementation**:
```typescript
// tailwind.config.ts
theme: {
  extend: {
    animation: {
      'gradient-flow': 'gradient-flow 3s ease infinite',
    },
    keyframes: {
      'gradient-flow': {
        '0%, 100%': { 'background-position': '0% 50%' },
        '50%': { 'background-position': '100% 50%' },
      },
    },
    backgroundSize: {
      '200%': '200%',
    },
  },
}
```

**Usage**:
```typescript
className="bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-600 
           bg-[length:200%_200%] animate-gradient-flow"
```

**Why chosen**:
- Smooth, GPU-accelerated
- No JavaScript overhead
- Works with Tailwind utility classes

**Alternatives considered**:
- JavaScript animation with requestAnimationFrame (rejected - janky, CPU-intensive)
- SVG gradient animation (rejected - complex, not reusable)
- Video backgrounds (rejected - overkill, performance issues)

---

## Decision 5: Mobile Navigation Pattern

**What was chosen**: Bottom navigation bar on mobile (<768px), sidebar on desktop (≥768px)

**Why chosen**:
- Thumb-friendly on mobile devices
- Familiar pattern (Instagram, Twitter, etc.)
- Preserves screen real estate for content
- Easy to implement with Tailwind responsive utilities

**Alternatives considered**:
- Hamburger menu (rejected - hides navigation, extra click)
- Responsive sidebar that collapses (rejected - awkward transition, takes too much space)
- Top navigation bar (rejected - less thumb-friendly on large phones)

**Implementation**:
```typescript
// Hidden on mobile, visible on md+
<Sidebar className="hidden md:flex" />
// Visible on mobile, hidden on md+
<BottomNav className="md:hidden fixed bottom-0" />
```

---

## Decision 6: Color Palette (Purple-Blue-Violet Gradients)

**What was chosen**: Strict gradient palette from constitution

**Primary gradient**:
```typescript
'from-violet-600 via-indigo-500 to-blue-600'
```

**Background (dark mode)**:
```typescript
'bg-gradient-to-br from-gray-950 via-indigo-950 to-purple-950'
```

**Accents**:
- Buttons: `violet-500`, `indigo-400`, `blue-400`
- Hover: `violet-400`, `indigo-300`, `blue-300`
- Text (dark): `white`, `gray-100`
- Text (light): `gray-900`, `gray-800`

**Why chosen**:
- Matches 2025 modern design trends
- Gradients pop better on dark backgrounds
- Purple-blue-violet is distinctive (not generic blue)

**Alternatives considered**:
- Green-teal gradient (rejected - too common)
- Red-orange gradient (rejected - aggressive, not calming)
- Monochrome (rejected - boring for hackathon)

---

## Decision 7: Component Library Structure

**What was chosen**: Domain-based organization (`ui/`, `task/`, `layout/`)

**Structure**:
```
components/
├── ui/           # Generic reusable components
├── task/         # Task-specific components
└── layout/       # Layout components (navbar, sidebar)
```

**Why chosen**:
- Clear separation of concerns
- Easy to find components
- Scales well as project grows

**Alternatives considered**:
- Atomic design (atoms/molecules/organisms) - rejected - overkill for this scope
- Single flat directory - rejected - hard to navigate with 10+ components
- Feature-based (Auth/, Tasks/, Settings/) - rejected - too much duplication

---

## Decision 8: State Management Strategy

**What was chosen**: React Context + localStorage for mock data

**Contexts**:
- `TasksContext`: Task list, CRUD operations
- `AuthContext`: User session, signin/signout
- `ThemeContext`: Dark/light mode preference

**Why chosen**:
- Simple, no external dependencies
- localStorage persists across refreshes
- Easy to swap for real API later

**Alternatives considered**:
- Redux Toolkit (rejected - overkill for mock data)
- Zustand (rejected - external dependency)
- React Query (rejected - unnecessary for mock data)

**Future migration**: Replace Context providers with React Query when backend is ready

---

## Decision 9: Form Validation Approach

**What was chosen**: HTML5 validation + custom error messages

**Implementation**:
```typescript
<input
  required
  minLength={3}
  pattern="[a-zA-Z0-9 ]+"
  className="peer"
/>
<div className="hidden peer-invalid:peer-focus:block text-red-500">
  Title must be at least 3 characters
</div>
```

**Why chosen**:
- No external validation library needed
- Accessible (browser-native)
- Works without JavaScript

**Alternatives considered**:
- React Hook Form (rejected - overkill for simple forms)
- Zod + manual validation (rejected - adds complexity)
- Custom validation logic (rejected - reinventing the wheel)

---

## Decision 10: Loading States & Skeletons

**What was chosen**: Gradient skeleton screens for loading states

**Pattern**:
```typescript
<div className="animate-pulse">
  <div className="h-4 bg-gradient-to-r from-violet-600/20 via-indigo-500/20 to-blue-600/20 rounded"></div>
</div>
```

**Why chosen**:
- Matches gradient theme
- Better UX than spinner alone
- Perceived performance improvement

**Alternatives considered**:
- Simple gray skeletons (rejected - boring, doesn't match theme)
- Spinner only (rejected - less informative)
- Progress bars (rejected - can't estimate mock API timing)

---

## Summary of Resolved Clarifications

All `NEEDS CLARIFICATION` items from Technical Context have been resolved:

| Clarification | Resolution |
|---------------|------------|
| Next.js version | 16+ with App Router |
| Animation library | Tailwind + Framer Motion |
| Glassmorphism technique | Pure Tailwind backdrop-blur |
| Gradient animation | CSS background-position keyframes |
| Mobile navigation | Bottom bar on mobile, sidebar on desktop |
| Color palette | Purple-blue-violet (strict) |
| Component organization | Domain-based (ui/, task/, layout/) |
| State management | React Context + localStorage |
| Form validation | HTML5 + custom messages |
| Loading states | Gradient skeletons |

**Status**: Phase 0 complete - all research decisions documented
