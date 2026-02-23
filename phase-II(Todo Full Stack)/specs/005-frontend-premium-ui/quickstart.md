# Quickstart: Premium Frontend UI Development

**Feature**: 005-frontend-premium-ui
**Date**: 2026-02-19
**Purpose**: Get developers up and running with the premium frontend UI quickly

---

## Prerequisites

Ensure you have the following installed before starting:

- **Node.js**: Version 18 or higher ([Download](https://nodejs.org/))
- **Package Manager**: npm (bundled with Node) or pnpm
- **Git**: For version control
- **Modern Browser**: Chrome, Firefox, Safari, or Edge
- **Code Editor**: VS Code recommended (with Tailwind CSS IntelliSense extension)

**Verify installation**:
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

---

## Quick Start (5 minutes)

### Step 1: Navigate to Frontend Directory

```bash
cd frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs:
- Next.js 16+ (React framework)
- React 18+ (UI library)
- Tailwind CSS 3.4+ (styling)
- Framer Motion (animations)
- TypeScript (type safety)

### Step 3: Environment Setup

```bash
# Copy example environment file
cp .env.example .env.local

# Edit .env.local if needed (defaults work for mock mode)
```

**Default `.env.local`**:
```env
NEXT_PUBLIC_MOCK_MODE=true
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Step 4: Start Development Server

```bash
npm run dev
```

Server starts on **http://localhost:3000**

### Step 5: Open in Browser

Navigate to **http://localhost:3000**

You should see:
- ✅ Gradient animated landing page
- ✅ "Sign Up" and "Sign In" buttons
- ✅ Smooth hover animations

---

## Development Workflow

### Hot Reload

Changes to files automatically refresh in browser:
- **Components**: Instant update (preserves state)
- **Styles**: Instant update
- **Pages**: Full reload

**No need to restart server** for most changes.

### Recommended Testing Flow

1. **Desktop First**: Develop on desktop browser (1920x1080)
2. **Mobile Check**: DevTools → Toggle Device Toolbar → iPhone 14 Pro
3. **Animation Test**: Hover all buttons, cards, inputs
4. **Theme Toggle**: Click sun/moon icon, verify smooth transition
5. **Performance**: DevTools → Lighthouse → Run audit (target: >90)

### Mobile View Testing

**Chrome DevTools**:
1. Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
2. Click device icon (📱) or press `Ctrl+Shift+M`
3. Select "iPhone 14 Pro" or "Pixel 7"
4. Test bottom navigation, touch targets, scrolling

**Breakpoints to test**:
- `sm:` (640px) - Large phones
- `md:` (768px) - Tablets
- `lg:` (1024px) - Small laptops
- `xl:` (1280px) - Desktops

---

## Available Scripts

```bash
# Development
npm run dev          # Start dev server (localhost:3000)

# Build & Production
npm run build        # Create production build
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler

# Testing (manual for now)
npm run test         # Run test suite (when implemented)
```

---

## Project Structure

```
frontend/
├── app/                 # Next.js App Router pages
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Landing page
│   ├── signin/          # Sign in route
│   ├── signup/          # Sign up route
│   └── tasks/           # Dashboard route
├── components/          # Reusable components
│   ├── ui/              # Generic UI (buttons, cards, inputs)
│   ├── task/            # Task-specific components
│   └── layout/          # Layout components (navbar, sidebar)
├── lib/                 # Utilities
│   ├── api.ts           # API mock (future: real calls)
│   ├── mock-data.ts     # Hardcoded task data
│   └── auth.ts          # Auth placeholders
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
├── public/              # Static assets
├── tailwind.config.ts   # Tailwind configuration
└── package.json         # Dependencies
```

---

## Testing Checklist

After setup, verify the following:

### Visual Quality
- [ ] Landing page gradient animates smoothly
- [ ] Buttons have hover scale + shine effect
- [ ] Cards show glassmorphism (backdrop blur, semi-transparent)
- [ ] Input fields have floating labels with focus glow
- [ ] Theme toggle switches between dark/light modes

### Responsiveness
- [ ] Desktop: Sidebar visible on left (≥768px)
- [ ] Mobile: Bottom navigation bar visible (<768px)
- [ ] All text readable without horizontal scrolling
- [ ] Touch targets ≥44px on mobile

### Performance
- [ ] Page loads in <2 seconds
- [ ] Animations run at 60fps (no stuttering)
- [ ] Lighthouse score >90 (Performance, Accessibility, Best Practices, SEO)

### Functionality (Mock Data)
- [ ] Can add new task via form
- [ ] Task appears in list with fade-in animation
- [ ] Can toggle task completion (checkmark animates)
- [ ] Can edit task in modal
- [ ] Can delete task with confirmation
- [ ] Filter buttons (All/Pending/Completed) work
- [ ] Sort dropdown (Created/Title) works

---

## Common Issues & Solutions

### Port 3000 Already in Use

**Error**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**:
```bash
# Use different port
npm run dev -- -p 3001

# Or kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

### Tailwind Styles Not Loading

**Error**: Page renders without styling

**Solution**:
```bash
# Delete cache and restart
rm -rf .next/
npm run dev
```

### TypeScript Errors

**Error**: Multiple TS errors in terminal

**Solution**:
```bash
# Check types explicitly
npm run type-check

# Fix errors or add @ts-ignore temporarily (not recommended)
```

### Module Not Found

**Error**: `Cannot find module 'framer-motion'`

**Solution**:
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Hot Reload Not Working

**Error**: Changes don't reflect in browser

**Solution**:
1. Check file is saved (no unsaved indicator in editor)
2. Restart dev server
3. Clear browser cache (hard refresh: `Ctrl+Shift+R` / `Cmd+Shift+R`)

---

## Next Steps

After successful setup:

1. **Read the spec**: `@specs/005-frontend-premium-ui/spec.md`
2. **Review the plan**: `@specs/005-frontend-premium-ui/plan.md`
3. **Start implementing tasks**: Wait for `/sp.tasks` command
4. **Implement one task at a time**: On user command

---

## Getting Help

If you encounter issues:

1. **Check this guide**: Common issues covered above
2. **Review error message**: Often self-explanatory
3. **Search Next.js docs**: [nextjs.org/docs](https://nextjs.org/docs)
4. **Search Tailwind docs**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
5. **Ask in chat**: Provide error message + what you were trying to do

---

## Constitution Compliance

This frontend implementation follows Phase II Constitution:
- ✅ **Principle V**: Agentic workflow (spec → plan → tasks → AI code gen)
- ✅ **Principle VII**: Next.js 16+ + TypeScript + Tailwind CSS
- ✅ **Principle VIII**: 5 core features represented in UI
- ⚠️ **Principle IV**: Mock data temporary (localStorage instead of Neon PostgreSQL)

**Note**: Mock data is acceptable for frontend-first milestone. Backend integration will replace mock with real Neon PostgreSQL via FastAPI.

---

**Ready to start developing!** 🚀

Run `npm run dev` and open http://localhost:3000
