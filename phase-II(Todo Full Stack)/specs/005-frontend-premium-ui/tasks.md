# Tasks: Premium Frontend UI for Multi-User Todo App

**Input**: Design documents from `/specs/005-frontend-premium-ui/`
**Prerequisites**: plan.md ✓, spec.md ✓, research.md ✓, data-model.md ✓, contracts/ ✓

**Tests**: NOT requested - Manual testing via browser DevTools and Lighthouse audits

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app (frontend)**: `frontend/` directory at repository root
- Components: `frontend/components/`, Pages: `frontend/app/`, Utils: `frontend/lib/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create frontend project structure: `frontend/`, `frontend/app/`, `frontend/components/`, `frontend/lib/`, `frontend/hooks/`, `frontend/types/`, `frontend/public/`
- [x] T002 [P] Initialize Next.js 16+ project with TypeScript in `frontend/package.json`: Next.js 16+, React 18+, Tailwind CSS 3.4+, Framer Motion
- [x] T003 [P] Configure Tailwind CSS in `frontend/tailwind.config.ts`: Add custom animations (gradient-flow, pulse-slow), extend colors with violet/indigo/blue palette
- [x] T004 [P] Setup TypeScript config in `frontend/tsconfig.json`: Strict mode enabled, path aliases (@/components, @/lib, @/hooks)
- [x] T005 Create global styles in `frontend/app/globals.css`: Tailwind directives, CSS variables for theme colors, gradient background defaults

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 [P] Create TypeScript types in `frontend/types/index.ts`: Task, User, AuthResponse, APIError interfaces matching constitution API contract
- [x] T007 [P] Create mock data in `frontend/lib/mock-data.ts`: MOCK_TASKS array (3 sample tasks), MOCK_USER object, mock JWT token
- [x] T008 [P] Create API mock utility in `frontend/lib/api.ts`: TaskAPI interface with listTasks, createTask, updateTask, deleteTask, toggleComplete (all with 200ms artificial delay)
- [x] T009 [P] Create auth placeholder in `frontend/lib/auth.ts`: signin, signup, signout functions (mock implementation, stores token in localStorage)
- [x] T010 Create ThemeContext in `frontend/contexts/ThemeContext.tsx`: Dark/light mode state, toggle function, localStorage persistence
- [x] T011 Create AuthContext in `frontend/AuthContext.tsx`: User session state, signin/signout, token management
- [x] T012 Create TasksContext in `frontend/contexts/TasksContext.tsx`: Task list state, CRUD operations, filter/sort state

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Landing & Authentication (Priority: P1) 🎯 MVP

**Goal**: Users can discover the app through a stunning landing page and create an account or sign in with premium, trustworthy experience

**Independent Test**: User can land on homepage, click "Sign Up", create account with email/password, and be redirected to dashboard with welcome message

### Implementation for User Story 1

- [x] T013 [P] [US1] Create root layout in `frontend/app/layout.tsx`: Wrap with ThemeProvider and AuthProvider, add metadata, gradient background
- [x] T014 [P] [US1] Create GradientButton component in `frontend/components/ui/GradientButton.tsx`: Animated hover (scale-105), gradient flow on hover, shine effect with pseudo-element
- [x] T015 [P] [US1] Create GlassCard component in `frontend/components/ui/GlassCard.tsx`: backdrop-blur-xl, bg-white/10, border border-white/20, shadow-2xl
- [x] T016 [P] [US1] Create FloatingInput component in `frontend/components/ui/FloatingInput.tsx`: Floating label animation, focus ring gradient, error state styling
- [x] T017 [US1] Create landing page in `frontend/app/page.tsx`: Hero section with gradient heading "Todo - Elevate Your Productivity", animated subtitle, GradientButton CTAs for Sign Up/Sign In
- [x] T018 [US1] Create sign in page in `frontend/app/signin/page.tsx`: GlassCard container, FloatingInput for email/password, GradientButton submit, "Forgot Password?" link, "Sign Up instead" link
- [x] T019 [US1] Create sign up page in `frontend/app/signup/page.tsx`: GlassCard container, FloatingInput for name/email/password/confirm-password, GradientButton submit, "Sign In instead" link
- [x] T020 [US1] Implement auth form validation in `frontend/lib/auth.ts`: Email regex validation, password min 6 chars, password match check, return error messages
- [x] T021 [US1] Add redirect logic to auth pages: After successful signin/signup, redirect to `/tasks` dashboard with user data in AuthContext

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently - users can land, sign up, sign in, and reach dashboard

---

## Phase 4: User Story 2 - Task Dashboard with Premium UI (Priority: P1) 🎯 MVP

**Goal**: Logged-in users can view, add, and manage tasks in beautiful, responsive dashboard with glassmorphism cards, gradient accents, and smooth animations

**Independent Test**: User can log in, see task list (mock data), add new task via animated form, and see it appear in list with smooth animation

### Implementation for User Story 2

- [x] T022 [P] [US2] Create StatusBadge component in `frontend/components/task/StatusBadge.tsx`: Rounded badge, gradient bg (green for completed, gray for pending), animated color transition
- [x] T023 [P] [US2] Create TaskCard component in `frontend/components/task/TaskCard.tsx`: GlassCard base, hover lift effect (translate-y-1), gradient border glow on hover, checkbox, title, description (truncated), StatusBadge, edit/delete icons
- [x] T024 [P] [US2] Create TaskForm component in `frontend/components/task/TaskForm.tsx`: FloatingInput for title/description, GradientButton submit, validation (title required), clear form on success
- [x] T025 [P] [US2] Create Sidebar component in `frontend/components/layout/Sidebar.tsx`: Logo, navigation links (All Tasks, Completed, Pending, Settings, Logout), gradient hover effect, collapsible on mobile
- [x] T026 [P] [US2] Create BottomNav component in `frontend/components/layout/BottomNav.tsx`: Mobile-only bottom navigation, icons + labels, gradient active state, fixed position
- [x] T027 [US2] Create tasks dashboard page in `frontend/app/tasks/page.tsx`: Sidebar (desktop) / BottomNav (mobile), welcome header with avatar, TaskForm, TaskList grid, filter/sort controls
- [x] T028 [US2] Create TaskList component in `frontend/components/task/TaskList.tsx`: Grid layout (responsive), map over tasks, render TaskCard for each, empty state if no tasks
- [x] T029 [US2] Create EmptyState component in `frontend/components/ui/EmptyState.tsx`: Beautiful illustration placeholder, encouraging message "No tasks yet — add one!", gradient accent
- [x] T030 [US2] Implement task filtering in TasksContext: Filter by status (all/pending/completed), smooth transition animation when filtering
- [x] T031 [US2] Implement task sorting in TasksContext: Sort by created_at or title, animated reordering with Framer Motion

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently - full MVP with auth + task management

---

## Phase 5: User Story 3 - Task Interactions & Micro-Animations (Priority: P2)

**Goal**: Users can toggle task completion, edit task details, and delete tasks with satisfying micro-interactions and visual feedback

**Independent Test**: User can click checkbox to complete task (with animated checkmark), click edit to open modal, save changes, and delete with confirmation

### Implementation for User Story 3

- [x] T032 [P] [US3] Create TaskModal component in `frontend/components/task/TaskModal.tsx`: Blur overlay, centered GlassCard, form pre-filled with task data, GradientButton save, close button
- [x] T033 [P] [US3] Create LoadingSpinner component in `frontend/components/ui/LoadingSpinner.tsx`: Gradient rotating spinner, backdrop-blur center overlay, smooth animation
- [x] T034 [US3] Implement checkbox animation in TaskCard: Custom checkbox with animated checkmark fill (Framer Motion), strikethrough text on completed, StatusBadge color transition
- [x] T035 [US3] Implement edit modal in `frontend/app/tasks/page.tsx`: Open TaskModal on edit icon click, pre-fill form, save updates to TasksContext, close modal on success
- [x] T036 [US3] Implement delete confirmation in `frontend/app/tasks/page.tsx`: Confirm dialog on delete icon click, fade-out animation on confirm (Framer Motion), remove from TasksContext
- [x] T037 [US3] Add save button pulse animation in TaskModal: When form dirty (changes made), GradientButton pulses gently (animate-pulse-slow)
- [x] T038 [US3] Add hover effects to icons in TaskCard: Edit/delete icons scale-125 on hover, color change (violet-400 → indigo-400), smooth transition

**Checkpoint**: All user stories should now be independently functional - premium micro-interactions complete

---

## Phase 6: User Story 4 - Responsive Mobile Experience (Priority: P2)

**Goal**: Users on mobile devices get optimized experience with collapsible sidebar (bottom nav), touch-friendly targets, and preserved animations

**Independent Test**: On mobile viewport (<640px), sidebar becomes bottom navigation, task cards stack vertically, all interactions remain smooth

### Implementation for User Story 4

- [x] T039 [P] [US4] Implement responsive Sidebar/BottomNav switch: Sidebar hidden on mobile (hidden md:flex), BottomNav visible on mobile (flex md:hidden), test at 375px, 640px, 768px
- [x] T040 [P] [US4] Make TaskCard mobile-responsive: Stack vertically on mobile (flex-col), full-width cards, large touch targets (min 44px height)
- [x] T041 [P] [US4] Make TaskForm mobile-responsive: Full-screen modal on mobile, large inputs (min 44px height), keyboard-friendly (proper input types)
- [x] T042 [US4] Test mobile scrolling performance: Smooth 60fps scroll in task list, no layout shift, use will-change CSS property if needed
- [x] T043 [US4] Add mobile gesture support: Swipe left on TaskCard to delete (optional enhancement), tap outside modal to close
- [x] T044 [US4] Verify mobile accessibility: Proper viewport meta tag, font sizes readable (min 16px), no horizontal scroll

**Checkpoint**: Mobile experience complete - judges can test on phones with full functionality

---

## Phase 7: User Story 5 - Dark Mode & Theme Polish (Priority: P3)

**Goal**: Users can toggle between dark and light themes, with dark mode showcasing purple-blue-violet gradients most effectively

**Independent Test**: User clicks theme toggle, entire app transitions smoothly with preserved gradient effects and proper contrast ratios

### Implementation for User Story 5

- [x] T045 [P] [US5] Create ThemeToggle component in `frontend/components/layout/ThemeToggle.tsx`: Sun/moon icon button, gradient hover, smooth transition (duration-300)
- [x] T046 [P] [US5] Implement dark mode colors in Tailwind config: Extend colors for dark mode variants, ensure gradient visibility in both modes
- [x] T047 [US5] Apply theme classes throughout app: Use dark: prefixes for all components, test contrast ratios (WCAG AA) in both modes
- [x] T048 [US5] Add theme persistence in ThemeContext: Save to localStorage on toggle, load from localStorage on mount, prevent flash of wrong theme
- [x] T049 [US5] Verify gradient visibility in light mode: Adjust gradient opacity if needed, ensure branding remains consistent

**Checkpoint**: Theme system complete - users can switch between dark/light modes with full visual polish

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T050 [P] Add 404 error page in `frontend/app/not-found.tsx`: Beautiful gradient background, "Page Not Found" message, link back to home
- [x] T051 [P] Add loading skeletons: Create gradient skeleton components for task cards, use during mock API delay
- [ ] T052 [P] Run Lighthouse audit: Target score >90 for Performance, Accessibility, Best Practices, SEO; fix any issues
- [ ] T053 [P] Test all animations at 60fps: Use DevTools Performance tab, optimize any janky animations with will-change or reduce complexity
- [ ] T054 [P] Verify WCAG AA contrast: Use accessibility inspector, ensure all text meets 4.5:1 ratio (normal) / 3:1 (large)
- [ ] T055 [P] Add error toasts: Create ToastContext, show error messages for failed operations (mock errors), auto-dismiss after 3s
- [ ] T056 [P] Final responsive audit: Test on iPhone 14 Pro, Pixel 7, iPad, desktop (1920x1080), verify all breakpoints work correctly

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phases 3-7)**: All depend on Foundational phase completion
  - User stories can proceed in parallel (if staffed)
  - Or sequentially in priority order: P1 (US1, US2) → P2 (US3, US4) → P3 (US5)
- **Polish (Phase 8)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - Independent of US1
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - Integrates with US2 components
- **User Story 4 (P2)**: Can start after Foundational (Phase 2) - Responsive refinements
- **User Story 5 (P3)**: Can start after Foundational (Phase 2) - Theme system overlays all stories

### Within Each User Story

- Models before services (where applicable)
- Core components before integration
- Story complete before moving to next priority
- Commit after each task or logical group

### Parallel Opportunities

**Setup Phase** (all can run in parallel):
- T001, T002, T003, T004, T005

**Foundational Phase** (all can run in parallel):
- T006, T007, T008, T009, T010, T011, T012

**User Story 1** (parallel within story):
- T013, T014, T015, T016 (components can be built in parallel)

**User Story 2** (parallel within story):
- T022, T023, T024, T025, T026 (components can be built in parallel)

**User Story 3** (parallel within story):
- T032, T033 (components can be built in parallel)

**User Story 4** (parallel within story):
- T039, T040, T041 (responsive tasks can run in parallel)

**User Story 5** (parallel within story):
- T045, T046 (theme tasks can run in parallel)

---

## Parallel Example: User Story 2

```bash
# Launch all component creation for User Story 2 together:
Task: "Create StatusBadge component in frontend/components/task/StatusBadge.tsx"
Task: "Create TaskCard component in frontend/components/task/TaskCard.tsx"
Task: "Create TaskForm component in frontend/components/task/TaskForm.tsx"
Task: "Create Sidebar component in frontend/components/layout/Sidebar.tsx"
Task: "Create BottomNav component in frontend/components/layout/BottomNav.tsx"

# These can all run in parallel - different files, no dependencies
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 2 Only)

1. Complete Phase 1: Setup (T001-T005)
2. Complete Phase 2: Foundational (T006-T012)
3. Complete Phase 3: User Story 1 (T013-T021)
4. Complete Phase 4: User Story 2 (T022-T031)
5. **STOP and VALIDATE**: Test landing, auth, dashboard independently
6. Deploy/demo MVP to judges

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add User Story 1 → Landing + Auth works → Deploy/Demo (MVP Part 1!)
3. Add User Story 2 → Dashboard + Task CRUD works → Deploy/Demo (MVP Complete!)
4. Add User Story 3 → Micro-animations → Polish demo
5. Add User Story 4 → Mobile responsive → Multi-device demo
6. Add User Story 5 → Dark mode → Visual polish demo
7. Phase 8: Final polish → Production-ready

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Landing + Auth)
   - Developer B: User Story 2 (Dashboard + Components)
   - Developer C: User Story 3 (Interactions) in parallel
3. After P1 stories complete:
   - Developer A: User Story 4 (Mobile responsive)
   - Developer B: User Story 5 (Dark mode)
   - Developer C: Phase 8 Polish tasks

---

## Task Summary

**Total Tasks**: 56

| Phase | Description | Task Count |
|-------|-------------|------------|
| Phase 1 | Setup | 5 |
| Phase 2 | Foundational | 7 |
| Phase 3 | User Story 1 (Landing + Auth) | 9 |
| Phase 4 | User Story 2 (Dashboard) | 10 |
| Phase 5 | User Story 3 (Interactions) | 7 |
| Phase 6 | User Story 4 (Mobile) | 6 |
| Phase 7 | User Story 5 (Theme) | 5 |
| Phase 8 | Polish | 7 |

**MVP Scope** (User Stories 1 + 2): 31 tasks (T001-T031)
**Full Implementation**: 56 tasks (T001-T056)

---

## Notes

- [P] tasks = different files, no dependencies, can run in parallel
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Commit after each task or logical group (e.g., all components for one story)
- Stop at MVP checkpoint (after User Story 2) to validate with judges
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Manual testing only - no automated tests requested
- Use mock data throughout - backend integration deferred

---

## Quick Reference: File Paths

**Components**: `frontend/components/ui/`, `frontend/components/task/`, `frontend/components/layout/`
**Pages**: `frontend/app/page.tsx`, `frontend/app/signin/page.tsx`, `frontend/app/signup/page.tsx`, `frontend/app/tasks/page.tsx`
**Context**: `frontend/contexts/ThemeContext.tsx`, `frontend/contexts/AuthContext.tsx`, `frontend/contexts/TasksContext.tsx`
**Utils**: `frontend/lib/api.ts`, `frontend/lib/auth.ts`, `frontend/lib/mock-data.ts`
**Types**: `frontend/types/index.ts`
