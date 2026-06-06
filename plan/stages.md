# Reddit Clone — Learning Stages Blueprint

> This file is your capstone guide. Work through each stage in order.
> Each stage teaches one concept from your boss's list by building a real piece of the Reddit clone.
> Do not skip stages — each one depends on the one before it.

---

## How to use this file

- Work one stage at a time.
- At the end of every stage there is a **Checkpoint**. Only move to the next stage when you can answer every checkpoint question confidently.
- The files listed under "Touch" are the ones you will write or modify in that stage.

---

## Stage 1 — Tailwind CSS Fundamentals

**What you are learning:** How Tailwind works, utility classes, responsive design, hover/focus states.

**What you will build:** A static, unstyled version of the global home feed page — the list of posts a user sees when they first open the app. No real data yet. Use hardcoded placeholder text.

**Touch:**
- `app/page.tsx` — build the feed layout
- `components/feeds/PostCard.tsx` — build one post card (title, author, vote count, comment count)
- `components/layout/Navbar.tsx` — top navigation bar with logo and placeholder buttons
- `app/globals.css` — understand what Tailwind's base directives do (`@tailwind base/components/utilities`)

**Concepts to understand before moving on:**
- Why Tailwind uses class names instead of CSS files
- What `flex`, `grid`, `gap`, `p-`, `m-`, `text-`, `bg-`, `border-` do
- How `sm:`, `md:`, `lg:` breakpoints work
- What `hover:` and `focus:` variants do

**Checkpoint:**
- [ ] Can you build a card with a border, padding, rounded corners, and a hover effect using only Tailwind classes?
- [ ] Can you make the Navbar stack vertically on mobile and go horizontal on desktop?
- [ ] Can you explain why there is no separate CSS file for your components?

---

## Stage 2 — Tailwind Config

**What you are learning:** How to extend Tailwind with your own design tokens — colors, fonts, spacing, border radius.

**What you will build:** A `tailwind.config.ts` that encodes the app's color palette and spacing so you can write `bg-surface`, `text-primary`, `border-brand` instead of raw hex codes. Then update your Stage 1 components to use the custom tokens.

**Touch:**
- `tailwind.config.ts` — add `colors`, `borderRadius`, `fontFamily`, `fontSize` inside `theme.extend`
- `components/feeds/PostCard.tsx` — replace raw Tailwind colors with your custom tokens
- `components/layout/Navbar.tsx` — same replacement

**Concepts to understand before moving on:**
- The difference between `theme` and `theme.extend` in the config
- How to add a custom color and use it as a class
- What `content` paths in the config do (why Tailwind needs to scan your files)
- How to define reusable spacing or radius values

**Checkpoint:**
- [ ] Can you add a color called `brand` and use `bg-brand` in a component?
- [ ] Can you explain what happens if a file path is missing from `content`?
- [ ] Can you look at a raw hex color in a design and turn it into a config token?

---

## Stage 3 — Connecting Next.js to Strapi (REST / Strapi Client)

**What you are learning:** How to fetch data from Strapi's REST API inside a Next.js Server Component. This is the first of two ways your boss wants you to know.

**What you will build:** Replace the hardcoded placeholder posts in your home feed with real posts fetched from your Strapi backend. The fetch happens on the server — no `useEffect`, no loading spinner on first render.

**Touch:**
- `lib/api.ts` — write a typed `fetchAPI` helper that wraps `fetch` with your Strapi base URL and auth token
- `app/page.tsx` — call `fetchAPI` directly (it is a Server Component, so `async/await` works at the top level)
- `app/r/[slug]/page.tsx` — fetch a single subreddit's posts by slug
- `types/strapi.d.ts` — define TypeScript types for your Strapi response shapes
- `.env.local` — add `NEXT_PUBLIC_STRAPI_URL` and `STRAPI_API_TOKEN`

**Concepts to understand before moving on:**
- The difference between a Server Component and a Client Component in Next.js
- Why you do NOT need `useEffect` or `useState` to fetch data in a Server Component
- What `cache: 'no-store'` vs `next: { revalidate: 60 }` does on a `fetch` call
- How environment variables work — when to prefix with `NEXT_PUBLIC_` and when not to

**Checkpoint:**
- [ ] Can you fetch and display real posts from Strapi on the home page?
- [ ] Can you explain why adding `'use client'` to `app/page.tsx` would break the direct `fetch`?
- [ ] Can you explain when you would use `revalidate` vs `no-store`?

---

## Stage 4 — Connecting Next.js to Strapi (GraphQL)

**What you are learning:** GraphQL as an alternative to REST. How to query only the fields you need. This is the second way your boss wants you to know.

**What you will build:** A GraphQL query that fetches posts for a subreddit page, returning only the fields your UI needs (title, author, vote count). Compare it side-by-side with the REST call you wrote in Stage 3.

**Touch:**
- `lib/api.ts` — add a `fetchGraphQL(query, variables)` helper alongside your REST helper
- `app/r/[slug]/page.tsx` — swap the REST fetch for a GraphQL fetch and compare the result shape
- `types/strapi.d.ts` — update or add types to match the GraphQL response shape

**Concepts to understand before moving on:**
- What a GraphQL query looks like vs a REST endpoint
- Why GraphQL lets you avoid over-fetching (getting fields you don't use)
- What `variables` are in a GraphQL query
- When you would choose REST over GraphQL and vice versa

**Checkpoint:**
- [ ] Can you write a GraphQL query that fetches only the post title and author name?
- [ ] Can you explain what over-fetching is and show an example from your own REST call?
- [ ] Can you explain when REST is the better choice for a project?

---

## Stage 5 — Next.js Authentication and Protected Routes

**What you are learning:** How to add login/signup with Auth.js (NextAuth v5), how to protect pages so only logged-in users can see them, and how to read the session in Server Components and Client Components.

**What you will build:** A working login page that authenticates against your Strapi backend. The "Create Post" flow is protected — if you are not logged in, you get redirected to `/login`.

**Touch:**
- `lib/auth.ts` — configure Auth.js with a Credentials provider that calls your Strapi `/auth/local` endpoint
- `app/api/auth/[...nextauth]/route.ts` — wire up the Auth.js route handler
- `app/(auth)/login/page.tsx` — build the login page UI
- `app/(auth)/layout.tsx` — auth layout (centered, minimal)
- `components/forms/LoginForm.tsx` — the login form as a Client Component
- `middleware.ts` (new file at root) — protect routes using `auth()` from Auth.js
- `types/next-auth.d.ts` — extend the session type to include your Strapi JWT

**Concepts to understand before moving on:**
- What a session is and where Auth.js stores it (JWT vs database strategy)
- How `middleware.ts` intercepts requests before a page renders
- The difference between reading the session in a Server Component (`auth()`) vs a Client Component (`useSession()`)
- What the `(auth)` route group does — why it does NOT add `/auth` to the URL

**Checkpoint:**
- [ ] Can you log in with a Strapi user and see the session data in a Server Component?
- [ ] What happens if someone goes directly to a protected URL while logged out?
- [ ] Can you explain why the `(auth)` folder name has parentheses?

---

## Stage 6 — State Management and Redux after Login

**What you are learning:** Why global client-side state is sometimes needed alongside server state, how Redux Toolkit works, and the specific pattern of storing user/auth state in Redux after a successful login.

**What you will build:** A Redux store that holds the logged-in user's profile (username, avatar, karma). The Navbar reads from this store to show the user's name and a logout button. The store is populated once after login and stays synced.

**Touch:**
- `lib/store.ts` (new) — create the Redux store with Redux Toolkit (`configureStore`)
- `lib/features/auth/authSlice.ts` (new) — create a slice with `setUser` and `clearUser` actions
- `app/layout.tsx` — wrap the app in a Redux `Provider` (this file will need `'use client'` added or a separate `providers.tsx` wrapper)
- `components/layout/Navbar.tsx` — read user state from Redux with `useSelector`
- `components/forms/LoginForm.tsx` — dispatch `setUser` after a successful login

**Concepts to understand before moving on:**
- What a Redux slice is (actions + reducer in one file)
- The difference between `useSelector` (read state) and `useDispatch` (change state)
- Why the Redux Provider must be a Client Component but most of your app can still be Server Components
- When you would use Redux vs just React `useState` — what "global" state actually means

**Checkpoint:**
- [ ] After login, does the Navbar immediately show the user's name without a page reload?
- [ ] Can you explain what a reducer does in plain words?
- [ ] Can you explain why you do NOT store the Strapi JWT in Redux?

---

## Stage 7 — Radix UI Primitives

**What you are learning:** Radix UI unstyled, accessible component primitives — the building blocks underneath Shadcn. You style them yourself with Tailwind.

**What you will build:** A post voting component using Radix `ToggleGroup`, a dropdown menu on the Navbar using Radix `DropdownMenu` (for the logged-in user's avatar), and a confirmation `Dialog` for deleting a post.

**Touch:**
- `components/feeds/PostCard.tsx` — add a Radix `ToggleGroup` for upvote/downvote
- `components/layout/Navbar.tsx` — add a Radix `DropdownMenu` for the user avatar menu
- `components/ui/dialog.tsx` — build a reusable dialog wrapper using Radix `Dialog`

**Concepts to understand before moving on:**
- What "headless" / "unstyled" means — Radix gives behavior, you give the look
- What `asChild` does and why it matters for accessibility
- How Radix handles keyboard navigation and focus trapping automatically
- The difference between a controlled and uncontrolled Radix component

**Checkpoint:**
- [ ] Can you open and close the dropdown with both mouse and keyboard?
- [ ] Can you explain what Radix adds over a plain HTML `<button>` for the dialog?
- [ ] Can you explain why you would use Radix instead of building your own modal from scratch?

---

## Stage 8 — Radix Themes

**What you are learning:** Radix Themes — the opinionated, pre-styled design system layer built on top of Radix UI. Faster than raw Radix primitives but less flexible.

**What you will build:** Swap the Radix primitive `Dialog` and `DropdownMenu` from Stage 7 for their Radix Themes equivalents. Compare the code — notice how much less CSS you write. Then build a "Create Post" modal using Radix Themes `Dialog`, `TextField`, `TextArea`, and `Button`.

**Touch:**
- `app/layout.tsx` — wrap the app in Radix Themes `<Theme>` provider and customize the theme token (accent color, radius scale, scaling)
- `components/forms/CreatePostForm.tsx` — rebuild using Radix Themes form components
- `components/layout/Navbar.tsx` — replace the raw Radix dropdown with a Radix Themes `DropdownMenu`

**Concepts to understand before moving on:**
- The difference between Radix UI (primitives) and Radix Themes (design system)
- How the `<Theme>` provider's `accentColor` and `radius` props cascade through every component
- When Radix Themes is the right choice vs raw Radix UI + Tailwind
- How to override Radix Themes styles with Tailwind when the default does not fit

**Checkpoint:**
- [ ] Can you change the entire app's accent color by changing one prop on `<Theme>`?
- [ ] Can you explain when you would NOT use Radix Themes?
- [ ] What is one thing Radix Themes gives you for free that you had to write manually in Stage 7?

---

## Stage 9 — Shadcn/ui

**What you are learning:** Shadcn — a component collection that is copied into your project (not installed as a dependency) using the CLI. Each component is Radix UI + Tailwind, fully editable, sitting in your own `components/ui/` folder.

**What you will build:** Install Shadcn and use its `Button`, `Card`, and `Input` components to replace the hand-rolled versions in your `components/ui/` folder. Then add a `Sheet` component for a mobile sidebar and a `Toaster` for success/error feedback after voting or posting.

**Touch:**
- `components/ui/button.tsx` — replaced by Shadcn's generated file
- `components/ui/card.tsx` — replaced by Shadcn's generated file
- `components/ui/input.tsx` — replaced by Shadcn's generated file
- `components/ui/sheet.tsx` (new, Shadcn generated) — mobile sidebar
- `components/ui/sonner.tsx` (new, Shadcn generated) — toast notifications
- `components/layout/Sidebar.tsx` — wrap in the `Sheet` for mobile
- `lib/utils.ts` — Shadcn writes `cn()` here (Tailwind class merge helper)

**Concepts to understand before moving on:**
- Why Shadcn copies code into your project instead of being a normal npm package
- What `cn()` does and why Shadcn uses it instead of plain string concatenation
- How to customise a Shadcn component — you own the file, so just edit it
- The relationship: Radix UI → Shadcn uses Radix primitives → Shadcn gives them Tailwind styles

**Checkpoint:**
- [ ] After running the Shadcn CLI, where do the new component files appear?
- [ ] Can you change the `Button` component's default border radius without breaking anything?
- [ ] Can you explain the full stack: Radix UI → Shadcn → your component in one sentence?

---

## Stage 10 — V0 (AI-Generated Components)

**What you are learning:** v0.dev — Vercel's AI tool that generates Shadcn + Tailwind components from a text prompt or screenshot. You then paste the output into your project, clean it up, and integrate it.

**What you will build:** Use v0.dev to generate the subreddit sidebar (`components/layout/Sidebar.tsx`) and the full post detail page layout. Paste the output, review it, remove anything that does not fit your project structure, and wire it up to real data.

**Touch:**
- `components/layout/Sidebar.tsx` — replace with reviewed v0 output
- `app/r/[slug]/comments/[commentId]/page.tsx` — build the post detail page using a v0-generated layout as a starting point

**Concepts to understand before moving on:**
- How to review AI-generated code critically — what to keep, what to remove, what to fix
- How v0 output maps to components you already know (Shadcn, Tailwind, Radix)
- Why you never paste AI output without reading it first

**Checkpoint:**
- [ ] Can you identify two things in the v0 output that did not match your project and explain how you fixed them?
- [ ] Can you describe v0's role: is it a replacement for knowing Tailwind and Shadcn, or a tool that requires you to already know them?

---

## Final Capstone — Full Reddit Clone Feature

**You reach this stage when all 10 checkpoints are complete.**

Build the following end-to-end, using every skill from the stages above:

1. User can sign up and log in (Stage 5)
2. Home feed loads real posts from Strapi via REST (Stage 3)
3. Subreddit page loads posts via GraphQL (Stage 4)
4. User can upvote/downvote a post — vote is stored in Redux and synced to Strapi (Stage 6 + 3)
5. Logged-in user can create a post via the Shadcn form (Stage 9 + 5)
6. Post detail page shows comments fetched from Strapi (Stage 3)
7. Navbar shows logged-in user's name and a logout option (Stage 6 + 7)
8. Mobile sidebar opens as a Sheet (Stage 9)
9. Toast notification appears on successful post creation or vote (Stage 9)
10. Unauthenticated users are redirected to `/login` when they try to create a post (Stage 5)

---

*Last updated: 2026-06-04*
