# Testing Guide - Premium Frontend UI

## Quick Test Steps

### 1. Start Development Server
```bash
cd frontend
npm run dev
```
Server should start on http://localhost:3000

### 2. Test Landing Page
- Open http://localhost:3000
- You should see:
  - ✅ Gradient animated background
  - ✅ "Todo - Elevate Your Productivity" title
  - ✅ "Sign Up" and "Sign In" buttons
  - ✅ Feature cards (Lightning Fast, Secure, Mobile Ready)

### 3. Test Sign Up
- Click "Sign Up" button
- Fill in:
  - Name: `Test User`
  - Email: `test@example.com`
  - Password: `password123`
  - Confirm Password: `password123`
- Click "Create Account"
- Should redirect to `/tasks` dashboard

### 4. Test Dashboard (User Story 2 - MVP) ✅

**What You Should See:**
- ✅ Sidebar on left (desktop) or Bottom Nav (mobile)
- ✅ Welcome header with "Welcome back, Test!"
- ✅ "Add Task" form at top
- ✅ 5 sample tasks in grid layout:
  1. Design landing page (completed)
  2. Implement glassmorphism cards (pending)
  3. Add micro-animations (pending)
  4. Setup responsive navigation (pending)
  5. Implement dark mode toggle (pending)

**Test These Actions:**

#### Add Task
1. Type title: `Test Task`
2. Optional description: `This is a test`
3. Click "Add Task" button
4. ✅ New task should appear in grid with fade-in animation

#### Toggle Complete
1. Click the checkbox on any task
2. ✅ Checkmark should animate in
3. ✅ Task title should get strikethrough
4. ✅ Status badge should change to "Completed" (green)

#### Filter Tasks
1. Click "Pending" in sidebar
2. ✅ Should show only pending tasks
3. Click "Completed" in sidebar
4. ✅ Should show only completed tasks
5. Click "All Tasks"
6. ✅ Should show all tasks

#### Sort Tasks
1. Change sort dropdown to "Title"
2. ✅ Tasks should reorder alphabetically

#### Edit Task
1. Click the pencil icon on any task
2. ✅ Modal should open with blur overlay
3. Change the title
4. Click "Save Changes"
5. ✅ Task should update in the list

#### Delete Task
1. Click the trash icon on any task
2. ✅ Confirmation overlay should appear
3. Click "Delete"
4. ✅ Task should fade out and disappear

#### Theme Toggle
1. Click the sun/moon icon in sidebar
2. ✅ Should switch to light mode
3. ✅ Background should change to light gradient
4. Click again
5. ✅ Should switch back to dark mode

### 5. Test Mobile Responsiveness
1. Press F12 to open DevTools
2. Click device icon (📱)
3. Select "iPhone 14 Pro" (390x844)
4. ✅ Sidebar should disappear
5. ✅ Bottom navigation should appear
6. ✅ All interactions should work

### 6. Test Sign Out
1. Click "Logout" in sidebar
2. ✅ Should redirect to sign in page

---

## Troubleshooting

### Dashboard Shows Blank/White Screen
**Check:**
1. Open browser console (F12)
2. Look for errors
3. Common fixes:
   - Run `npm install` again
   - Clear `.next` folder: `rm -rf .next`
   - Restart dev server

### Tasks Not Loading
**Check:**
1. Browser console for errors
2. Verify mock data in `lib/mock-data.ts`
3. Check TasksContext is wrapping the app

### Styles Not Applying
**Check:**
1. Verify Tailwind is installed: `npm list tailwindcss`
2. Check `tailwind.config.ts` exists
3. Verify `globals.css` has Tailwind directives
4. Restart dev server

### Modal Not Opening
**Check:**
1. Click edit button
2. Check console for errors
3. Verify TaskModal component exists

### Theme Toggle Not Working
**Check:**
1. Click theme toggle
2. Check console for errors
3. Verify ThemeContext is in layout.tsx

---

## Expected Behavior Summary

| Feature | Expected Result |
|---------|----------------|
| Landing page loads | Gradient hero with CTAs |
| Sign up works | Redirects to /tasks |
| Dashboard loads | Shows 5 sample tasks |
| Add task | New task appears with animation |
| Toggle complete | Checkmark animates, badge changes |
| Filter tasks | List updates smoothly |
| Sort tasks | Tasks reorder |
| Edit task | Modal opens, saves changes |
| Delete task | Confirmation, fades out |
| Theme toggle | Switches dark/light |
| Mobile view | Bottom nav appears |

---

## Success Criteria ✅

If all of the above work:
- ✅ User Story 2 (Dashboard MVP) is complete
- ✅ All 10 tasks (T022-T031) are implemented
- ✅ Premium UI with glassmorphism working
- ✅ Animations running at 60fps
- ✅ Responsive design working

---

## Report Issues

If something doesn't work:
1. Note the exact error message
2. Which step failed
3. Browser console errors
4. Try refreshing the page
5. Try clearing cache (Ctrl+Shift+R)
