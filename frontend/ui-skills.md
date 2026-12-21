# FRONTEND UI SKILLS — SHOP & SERVE

## 1. PURPOSE OF THIS DOCUMENT

This document is the single source of truth for building frontend features for **Shop & Serve**, a unified commerce platform being built for Africa.

It combines two things:

1. **The established project architecture** — module structure, state management, validation, services, routing, SEO, accessibility, security, and the real-time layer.
2. **The established design language** — an engineered, hairline-chrome interface driven by the project's actual Tailwind tokens, supporting **both dark and light mode**.

Every new module must follow this document. Do not reintroduce patterns this document replaces.

### Core Requirements

- React with JSX.
- Vite as the build tool.
- React Router DOM for routing.
- Tailwind CSS v4 for styling.
- Axios for HTTP requests.
- TanStack Query for server-state management.
- Zustand for client-side state management.
- Yup for form validation.
- React Helmet Async for SEO metadata.
- Lucide React as the primary icon library.
- React Icons as a secondary icon library.
- Socket.IO client for real-time functionality — **through one shared central connection only**.
- Existing shared components must be reused.
- Toast notifications must be used for validation errors and user feedback.

Do not introduce another library that duplicates existing functionality without a strong technical reason.

---

# 2. EXISTING PROJECT ARCHITECTURE

Before creating any new files, inspect the existing project structure.

Do not recreate existing infrastructure.

Do not replace existing implementations without a valid reason.

## 2.1 Common components

Existing shared components are located at:

```text
src/modules/common/
├── components/
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Textarea.jsx
│   ├── Checkbox.jsx
│   ├── Radio.jsx
│   ├── Switch.jsx
│   ├── Badge.jsx
│   ├── Alert.jsx
│   ├── Toast.jsx
│   ├── Modal.jsx
│   ├── Breadcrumb.jsx
│   ├── Dropdown.jsx
│   ├── DropdownItem.jsx
│   ├── Pagination.jsx
│   ├── Table.jsx
│   ├── SearchBar.jsx
│   ├── LoadingSpinner.jsx
│   ├── SkeletonLoader.jsx
│   ├── ProgressBar.jsx
│   ├── EmptyState.jsx
│   ├── ErrorState.jsx
│   ├── Stepper.jsx
│   ├── FileUpload.jsx
│   ├── ImageGallery.jsx
│   ├── Rating.jsx
│   ├── Comment.jsx
│   ├── ThemeToggle.jsx
│   ├── IconWrapper.jsx
│   ├── DatePicker.jsx
│   ├── TimePicker.jsx
│   ├── DateTimePicker.jsx
│   └── index.js
├── hooks/
│   └── useToast.jsx
└── utils/
```

### Mandatory component reuse

Always reuse existing common components whenever applicable.

Examples:

- Use `Button` instead of creating another button component.
- Use `Input` for standard form inputs.
- Use `Textarea` for multiline inputs.
- Use `Checkbox` and `Radio` for selection controls.
- Use `Modal` for dialogs.
- Use `Badge` for status indicators.
- Use `Table` for tabular data.
- Use `Pagination` for paginated data.
- Use `SearchBar` for searchable listings.
- Use `LoadingSpinner` for loading states.
- Use `SkeletonLoader` for content placeholders.
- Use `EmptyState` when there is no data.
- Use `ErrorState` when data loading fails.
- Use `FileUpload` for file selection.
- Use `ImageGallery` for image collections.
- Use `Rating` for rating functionality.
- Use `Breadcrumb` for navigation hierarchy.
- Use `ProgressBar` for progress indicators.
- Use `ThemeToggle` for switching between dark and light mode.

Do not create duplicate common components inside feature modules unless the feature requires specialized behavior that the existing component cannot support.

### Import convention

Prefer importing shared components through their barrel file:

```jsx
import {
  Button,
  Input,
  Textarea,
  Checkbox,
  Badge,
  Modal,
  Table,
  Pagination,
  LoadingSpinner,
  SkeletonLoader,
  EmptyState,
  ErrorState,
} from "@/modules/common/components";
```

Import paths must follow the actual project alias configuration. If an alias is not configured, use valid relative imports.

---

# 3. ICON LIBRARIES

The project already has:

```bash
npm install lucide-react react-icons
```

### Primary icon library

Use `lucide-react` as the default icon library.

```jsx
import {
  Search, ShoppingCart, User, Settings, Menu, X, Plus, Trash2, Edit,
  Eye, EyeOff, ChevronDown, ChevronLeft, ChevronRight, Bell, Heart,
  Package, Truck, MapPin, Calendar, Clock, Check, AlertCircle, Loader2,
} from "lucide-react";
```

Usage:

```jsx
<Search size={20} strokeWidth={1.8} />
```

### Secondary icon library

Use `react-icons` only when a suitable icon is unavailable in Lucide.

```jsx
import { FaGoogle, FaFacebook, FaApple } from "react-icons/fa";
```

### Icon standards

- Maintain consistent icon sizing — prefer 16px, 18px, 20px, 24px.
- Use consistent stroke widths.
- Avoid mixing unrelated icon styles.
- Do not use emojis as interface icons.
- Always provide accessible labels for icon-only buttons.
- Use `aria-hidden="true"` for decorative icons.

---

# 4. DESIGN SYSTEM

The design language is **engineered and calm**: a precise surface-based interface where cards are defined by hairline borders instead of shadows, typography reads like documentation rather than a billboard, and a single burnt-orange brand accent carries every primary action.

The palette comes exclusively from the project theme in `src/index.css`. Never hardcode colors, and never import colors from other design references.

## 4.1 Design characteristics

- **Surface-first, hairline chrome.** Cards and controls are distinguished by 1px borders on the canvas — not drop shadows. Hairlines ARE the elevation system.
- **One accent.** The burnt-orange brand (`primary-*` / `secondary-*` / `accent-*`) carries every CTA, status pill, and live indicator. No second accent.
- **Calm display type.** Hero headings are large but regular-weight with tight tracking — like a documentation H1, not a shouting billboard.
- **Uppercase eyebrows with wide tracking** label sections (`EVERYTHING YOU NEED` style labels at weight 600, letter-spacing ~0.18em).
- **Monospace reserved for technical content.** Mono is used only for code blocks, inline command snippets, and numeric counters — never for prose or headings.
- **Tight radii.** 6px for buttons and inputs, 8px for cards. Full pills (9999px) are reserved for inline status tags only.
- **Both modes supported.** Dark is the default experience; light is a first-class mode maintained with the same token structure. Every component must look correct in both.

## 4.2 Color tokens

All values come from `src/index.css`. Reference them as Tailwind utility classes (`bg-primary-500`, `text-neutral-100`, `border-neutral-700`), never as arbitrary values.

### Brand — Burnt Orange Primary

```css
--color-primary-400: #f97316; /* warm orange */
--color-primary-500: #ea580c; /* burnt orange */
--color-primary-600: #c2410c; /* deep burnt orange */
```

### Brand — Copper / Dark Orange Secondary

```css
--color-secondary-400: #ea580c;
--color-secondary-500: #c2410c;
--color-secondary-600: #9a3412;
```

### Accent — Muted Amber / Copper Highlights

```css
--color-accent-100: #7c2d12;
--color-accent-200: #9a3412;
--color-accent-400: #ea580c;
```

### Neutral range — INVERTED, dark-first

This project's neutral scale runs **from dark to light**. Low numbers are dark surfaces; high numbers are light text. Never treat `neutral-50` as light or `neutral-900` as dark.

```css
--color-neutral-50:  #090a0f; /* ultra dark obsidian base */
--color-neutral-100: #0f1117; /* dark surface background */
--color-neutral-200: #1a1d24; /* dark container surface */
--color-neutral-300: #2a2e39; /* subtle borders / dark cards */
--color-neutral-400: #4b5262; /* muted dark grey elements */
--color-neutral-500: #717d96; /* mid-tone slate grey */
--color-neutral-600: #94a3b8; /* muted silver text */
--color-neutral-700: #cbd5e1; /* bright silver text */
--color-neutral-800: #e2e8f0; /* light metallic silver */
--color-neutral-900: #f1f5f9; /* pure silver white */
--color-neutral-950: #ffffff; /* pure white text highlight */
```

### Semantic colors

```css
--color-success: #16a34a;
--color-warning: #ea580c;
--color-error:   #dc2626;
--color-info:    #2563eb;
```

Numeric shades (`success-400/500/600`, `warning-400/500/600`, `error-400/500/600`, `info-400/500/600`) are also defined for stat colors and runtime-constructed classes. Classes built by string interpolation (e.g. `` `text-${stat.color}-500` ``) are invisible to the Tailwind JIT compiler — any such combination must be safelisted with `@source inline(...)` in `src/index.css` or it will silently resolve to nothing.

### Brand colors

```css
--color-brand-black: #0f1117;
--color-brand-white: #e2e8f0;
--color-brand-orange: #ea580c;
--color-brand-orange-dark: #9a3412;
```

## 4.3 Dual-mode surface mapping

Dark is the default experience. The neutral scale is **inverted, dark-first** (low numbers = dark surfaces, high numbers = light text), so token-based styling is automatically correct in dark mode.

Light mode is implemented by **flipping the neutral CSS variables** under `html:not(.dark)` in `src/index.css`. Because every Tailwind utility (`bg-neutral-*`, `text-neutral-*`, `border-neutral-*`) references those variables, the entire UI flips coherently without per-component work:

| Design token | Dark mode (default)      | Light mode (auto via variable flip) |
| ------------ | ------------------------ | ----------------------------------- |
| `canvas`     | `neutral-100` `#0f1117`  | `neutral-100` renders `#f1f5f9`     |
| `canvas-soft`| `neutral-200` `#1a1d24`  | `neutral-200` renders `#e2e8f0`     |
| `hairline`   | `neutral-300` `#2a2e39`  | `neutral-300` renders `#cbd5e1`     |
| `ink` (body) | `neutral-700` `#cbd5e1`  | `neutral-700` renders `#2a2e39`     |
| `ink-strong` | `neutral-900` `#f1f5f9`  | `neutral-900` renders `#0f1117`     |
| `mute`       | `neutral-500` `#717d96`  | `neutral-500` (unchanged)           |
| `on-primary` | `brand-black` `#0f1117`  | `brand-black` `#0f1117` (constant)  |

`body` renders `background: var(--color-neutral-100); color: var(--color-neutral-900);` — and the alternate mode is toggled via the existing `ThemeToggle` component, which manages the `dark` class convention and persists the choice (`pm-theme` in localStorage; dark is the boot default, set in `main.jsx`).

Practical rules:

- Write **single token styling** for surfaces and text (`bg-neutral-100` canvas, `text-neutral-700`–`950` text) — it is correct in both modes thanks to the variable flip.
- `dark:` variants are reserved for **accent tone adjustments** only (e.g. `text-primary-600 dark:text-primary-400` — deeper orange on light canvas, brighter orange on dark canvas).
- If class-based dark variants are not resolving, ensure the Tailwind v4 custom variant is declared once in `src/index.css`:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

- Never write classes assuming the standard Tailwind neutral direction (`dark:bg-neutral-900` as a dark surface is wrong here — `neutral-900` is near-white in this theme). Never mix `bg-white` / `text-white` / `gray-*` — use the tokens.
- The burnt-orange accent must always sit on `brand-black` (`#0f1117`) text or the `on-primary` surface for contrast. Never render orange text on white or white text on orange (white-on-orange fails WCAG AA).
- Semantic colors (`success`, `warning`, `error`, `info`) are identical in both modes; adjust only the surface they sit on.

## 4.4 Typography

The project uses **Inter** for every display, body, button, and link role (weights 400 / 500 / 700 as defined by `--font-weight-*`). A generic monospace stack (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`) is used **only** for code blocks, inline command snippets, and numeric counters.

Use the project's font-size tokens (`--text-xs` through `--text-5xl`) and the responsive CSS variables from `index.css` (`--font-size-body`, `--font-size-primary-heading`, `--font-size-secondary-heading`, `--font-size-nav`, `--font-size-button`).

Working scale:

| Role                  | Size                | Weight | Use                                        |
| --------------------- | ------------------- | ------ | ------------------------------------------ |
| Primary heading       | `--text-3xl`–`5xl`  | 700    | Page titles and hero headline.             |
| Section heading       | `--text-xl`–`2xl`   | 700    | Sub-section and card-title displays.       |
| Card title (dense)    | `--text-lg`         | 700    | Titles inside grids and lists.             |
| Eyebrow (uppercase)   | `--text-xs`         | 700    | Uppercase section labels, `tracking-[0.18em]`. |
| Lead paragraph        | `--text-lg`         | 400    | Intro copy under headings.                 |
| Body                  | `--font-size-body`  | 400    | Default body text.                         |
| Secondary body        | `--text-sm`         | 400    | Supporting copy, nav links, meta.          |
| Caption / fine print  | `--text-xs`         | 400    | Footnotes, helper text.                    |
| Button                | `--font-size-button`| 700    | Button labels.                             |
| Code / numeric        | 13px mono           | 400    | Code blocks, snippets, metric counters.    |

Principles:

- Display headings stay regular-leaning and tightly tracked — do not inflate weight or size for emphasis.
- Uppercase moments use Inter bold with wide tracking, not a separate font.
- Keep a clear hierarchy between headings, labels, descriptions, and supporting information.
- Avoid unnecessarily large typography.

## 4.5 Radii, spacing, and borders

| Token  | Value   | Use                                        |
| ------ | ------- | ------------------------------------------ |
| `xs`   | 4px     | Smallest inline pills, code inline chips.  |
| `sm`   | 6px     | Default button and input radius.           |
| `md`   | 8px     | Card chrome, code-block chrome.            |
| `pill` | 9999px  | Inline status tags only ("Live", "Beta").  |
| `full` | 9999px  | Circular icon containers.                  |

Spacing is the standard Tailwind scale (4px base). Section bands use generous vertical padding (`py-12` / `py-16` on desktop, `py-8` on mobile); card interiors use `p-6`; dense lists use `p-4`.

Borders are always `1px` solid `hairline` (`border` + `border-neutral-700 dark` / `border-neutral-300 light`). Two decorative exceptions are permitted:

- A `2px` solid `primary-500` border to mark "featured" or "active" status.
- A `1px` dashed neutral divider (`border-dashed`) between major section bands as a quiet rhythm cue.

## 4.6 Elevation

| Level | Treatment                                                        | Use                              |
| ----- | ---------------------------------------------------------------- | -------------------------------- |
| 0     | Flat — no border, no shadow.                                     | Full-bleed bands.                |
| 1     | 1px hairline border on canvas.                                   | Default for every card, button.  |
| 2     | Hairline border + subtle outer glow (`0 0 15px rgba(0,0,0,0.2)` light / `rgba(255,255,255,0.06)` dark). | Hovering / featured cards. |
| 3     | Heavy drop shadow (`0 20px 60px rgba(0,0,0,0.7)`) + inset ring.  | Modal / dialog surfaces.         |

Do not use soft material shadows on cards. Hairlines are the elevation system.

## 4.7 Component chrome

These are the canonical surfaces. Implement them with the existing common components (styled to match) rather than new competing components.

### Buttons

- **Primary** — `bg-primary-500 text-brand-black font-bold`, `rounded-sm` (6px), `px-4 py-3`, hover `bg-primary-400`. The burnt-orange CTA. Reserved for the page's main action.
- **Outline** — `bg-canvas text-ink border border-hairline`, `rounded-sm`, `px-4 py-3`. The default secondary button.
- **Ghost** — text-only, `text-primary-400` (dark) / `text-primary-600` (light), no border. Tertiary actions.
- **Pill tag** — `rounded-full border border-hairline px-3 py-1 text-sm`. Inline status/category tags only. Never use pills for action buttons.

### Cards

- **Default card** — canvas surface, 1px hairline border, `rounded-md` (8px), `p-6`.
- **Soft card** — `canvas-soft` surface (`neutral-800` dark / `neutral-50` light) for pricing tiers, auth forms, form panels, and code blocks. Same border and radius.
- **Featured card** — default card with `2px` solid `primary-500` border for active/featured status.
- **Modal card** — default card chrome with level-3 elevation.

### Inputs

- `canvas-soft` background, 1px hairline border, `rounded-sm` (6px), `px-4 py-3`, body-size text.
- Focus state: `2px` `primary-500` outline with visible focus ring in both modes.
- Error state: `error` red border plus accessible inline/toast messaging.

### Navigation & bands

- **Nav bar** — canvas surface, body-sm links in `mute`, active link in `ink-strong` with a `primary-500` indicator. Sticky.
- **Hero band** — canvas surface, `ink-strong` primary heading, uppercase mono-tracked eyebrow above the headline.
- **Content band** — canvas surface, section heading in the calm display style, optional dashed divider above.
- **Footer** — canvas surface, `mute` text, body-sm.

### Data presentation

- **Table cells** — header on `canvas-soft` with uppercase caption typography; body cells in body-sm; row borders in hairline. Tables must scroll horizontally on mobile.
- **Code block** — `canvas-soft` surface, mono 13px, `rounded-md`, with copy-to-clipboard affordance where useful.
- **Inline code chip** — `canvas-soft`, mono, `rounded-xs`, `px-2 py-0.5`.
- **Toast** — canvas surface, hairline border, `rounded-md`, body-sm, semantic left border color for success/error/info variants.
- **Empty state** — `canvas-soft` frame, caption typography, plus a primary action when applicable.

### Do / Don't

Do:

- Reserve `primary-500` burnt orange for CTAs, active indicators, and live-status pills.
- Build cards with hairline borders, not shadows.
- Keep display type calm and tightly tracked.
- Support both dark and light mode on every surface.
- Use `rounded-sm` for buttons, `rounded-md` for cards, `rounded-full` only for status tags.

Don't:

- Don't introduce any accent color outside the burnt-orange/copper/accent tokens.
- Don't use the burnt-orange accent as body-text fill — it is CTA-only.
- Don't drop soft material shadows on cards.
- Don't render headings in oversized heavy weights.
- Don't hardcode hex values — use the design tokens.
- Don't ship a dark-only or light-only screen.

## 4.8 Theme enforcement checklist

Before finishing any page or component, verify:

- [ ] Every surface defines both dark and light variants (or uses a token mapped for both).
- [ ] Text contrast passes AA in both modes (never orange-on-white, white-on-orange, or `mute` below 4.5:1 on its surface).
- [ ] Hairlines, focus rings, and semantic borders exist in both modes.
- [ ] `ThemeToggle` switches the page without broken or inverted surfaces.
- [ ] No hardcoded hex values or arbitrary colors.

---

# 5. RESPONSIVE DESIGN — SIX TAILWIND BREAKPOINTS

Every page and component must be responsive. Use mobile-first development.

| Breakpoint | Width | Target |
|---|---:|---|
| Base | 0px and above | Small mobile |
| sm | 640px | Large mobile |
| md | 768px | Tablets |
| lg | 1024px | Small desktops |
| xl | 1280px | Desktop |
| 2xl | 1536px | Large desktops |

### Examples

```jsx
<div className="
  grid
  grid-cols-1
  sm:grid-cols-2
  md:grid-cols-2
  lg:grid-cols-3
  xl:grid-cols-4
  2xl:grid-cols-5
  gap-4
">
```

### Responsive requirements

Every generated interface must work on:

1. Small mobile screens.
2. Large mobile screens.
3. Tablets.
4. Laptops.
5. Desktop monitors.
6. Large desktop monitors.

### Layout rules

- Use mobile-first layouts.
- Avoid horizontal overflow.
- Use responsive padding — `px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16`.
- Use responsive typography.
- Make forms comfortable on mobile.
- Make buttons appropriately sized for touch (~44px tall minimum).
- Use responsive grids.
- Make tables horizontally scrollable when necessary, or convert to card layouts.
- Convert complex desktop navigation into mobile navigation.
- Ensure modals fit within the mobile viewport.
- Avoid fixed widths that break smaller screens.
- Use responsive flex and grid layouts.

Do not assume that a layout working at 1440px will work on mobile.

---

# 6. MODULE DEVELOPMENT ARCHITECTURE

Every new feature must be developed as an independent module.

Examples: Products, Orders, Payments, Vendors, Customers, Services, Bookings, Reviews, Notifications, Messaging, Categories, Inventory, Delivery, Analytics.

Each module must have its own:

- Components.
- Pages.
- Hooks.
- Service.
- Zustand store, when needed.
- Yup schemas.
- Utilities, when needed.
- Routes.
- Barrel exports.

### Naming convention

- PascalCase for component names.
- camelCase for hooks, services, schemas, and utilities.
- lowercase or kebab-case for folder names, following existing project conventions.

### Module location

```text
src/modules/{moduleName}/
```

Module-specific UI components live inside `src/modules/{moduleName}/components/`.

Do not place entire feature modules inside `common/components` — the common folder is reserved for reusable application-wide components.

---

# 7. STANDARD MODULE FOLDER STRUCTURE

```text
src/
└── modules/
    └── {moduleName}/
        ├── components/
        │   ├── {ModuleName}Form.jsx
        │   ├── {ModuleName}List.jsx
        │   ├── {ModuleName}Card.jsx
        │   ├── {ModuleName}Details.jsx
        │   ├── {ModuleName}Stats.jsx
        │   └── index.js
        ├── pages/
        │   ├── {ModuleName}Page.jsx
        │   ├── {ModuleName}DetailsPage.jsx
        │   ├── Create{ModuleName}Page.jsx
        │   ├── Edit{ModuleName}Page.jsx
        │   └── index.js
        ├── hooks/
        │   ├── use{ModuleName}.js
        │   ├── use{ModuleName}Socket.js
        │   └── index.js
        ├── services/
        │   ├── {moduleName}Service.js
        │   └── index.js
        ├── schemas/
        │   ├── {moduleName}Schemas.js
        │   └── index.js
        ├── store/
        │   ├── {moduleName}Store.js
        │   └── index.js
        ├── utils/
        │   ├── {moduleName}Utils.js
        │   └── index.js
        ├── {moduleName}Routes.jsx
        └── index.js
```

Only create files relevant to the actual backend functionality. Do not create unnecessary empty files, and do not generate pages or components for functionality that does not exist in the backend.

---

# 8. BACKEND-FIRST DEVELOPMENT

This is a critical requirement.

**All frontend features must be derived from the actual backend implementation.**

Never invent endpoints, permissions, request fields, response properties, or business functionality.

Before developing a module, inspect the available backend implementation. Look for:

- API routes, controllers, services, models, and database relationships.
- Request validators and middleware.
- Authentication requirements and authorization policies, roles, and permissions.
- File upload handling, pagination, filtering, sorting, and search functionality.
- WebSocket events (namespace, event names, rooms, payloads).
- Response structures and error response structures.

### Backend inspection procedure

1. Identify every backend route related to the requested module.
2. Identify the HTTP methods and endpoint URLs.
3. Identify required parameters and request body structures.
4. Identify response structures and validation rules.
5. Identify authentication and role-based access restrictions.
6. Identify associated real-time events (namespace and event names).
7. Identify file upload requirements.
8. Identify available filters, search, sorting, and pagination.
9. Map the backend functionality to frontend components and pages.

### Important

Every backend feature relevant to the module (CRUD, search, filtering, sorting, pagination, status management, bulk actions, export, uploads, statistics, history, real-time updates) must be represented in the frontend — but only features actually supported by the backend.

If backend source code or API documentation is unavailable, request the missing backend information instead of inventing functionality.

---

# 9. AXIOS API CLIENT

The project already has an Axios instance. Do not create another Axios instance for individual modules.

The existing API client handles base URL configuration, JSON headers, cookie authentication, CSRF protection, request and response interceptors, access token refresh, failed authentication handling, and automatic request retries.

Use the existing client:

```jsx
import apiClient from "@/services/apiClient";
```

The existing instance is configured roughly like:

```javascript
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api/v1",
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});
```

Do not duplicate these configurations.

### Module service requirements

Every module must have its own service file containing all HTTP API calls for that module:

```javascript
import apiClient from "@/services/apiClient";

const BASE_URL = "/products";

export const getProducts = async (params = {}) => {
  const { data } = await apiClient.get(BASE_URL, { params });
  return data;
};

export const getProductById = async (id) => {
  const { data } = await apiClient.get(`${BASE_URL}/${id}`);
  return data;
};

export const createProduct = async (payload) => {
  const { data } = await apiClient.post(BASE_URL, payload);
  return data;
};
```

The above is an illustration only — replace endpoints and methods with the actual backend contract.

### Service rules

- Never call Axios directly inside page or presentational components.
- Never duplicate API calls inside multiple components.
- Keep all HTTP requests inside the module service.
- Use the existing API client.
- Support query parameters where the backend supports them.
- Handle FormData correctly for file uploads; do not manually set multipart boundaries.
- Return consistent response data and preserve useful backend error information.

---

# 10. TANSTACK QUERY

Use TanStack Query for all server-state management. Do not use Zustand as a replacement for API caching.

Use TanStack Query for: fetching, caching, background refetching, mutations, pagination, search, filtering, invalidating stale data, optimistic updates where appropriate, loading states, and error states.

The application already initializes `QueryClientProvider` in `main.jsx` with defaults similar to:

```javascript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
```

Do not create another QueryClient.

### Query and mutation examples

```javascript
const productsQuery = useQuery({
  queryKey: ["products", filters],
  queryFn: () => getProducts(filters),
  enabled: true,
});

const createProductMutation = useMutation({
  mutationFn: createProduct,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["products"] });
  },
});
```

### Query conventions

Use consistent query keys:

```javascript
["products"]
["products", filters]
["product", productId]
["product-stats"]
["product-categories"]
```

Use `useQuery` for retrieving data and `useMutation` for operations that change server data. Invalidate relevant queries after successful mutations. Use optimistic updates only when appropriate and safely rollback-able.

Always handle: loading, success, empty, error, and refetching states.

---

# 11. ZUSTAND STATE MANAGEMENT

Use Zustand for client-side state. Create a dedicated store for each module when the module requires shared client state:

`src/modules/{moduleName}/store/{moduleName}Store.js`

Appropriate use cases: selected records, UI preferences, active tabs, modal visibility, temporary filters, multi-step form state, local selections, client-side workflow state.

```javascript
import { create } from "zustand";

export const useProductStore = create((set) => ({
  selectedProduct: null,
  isCreateModalOpen: false,
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  setCreateModalOpen: (value) => set({ isCreateModalOpen: value }),
}));
```

### Zustand rules

- Do not duplicate TanStack Query server data in Zustand.
- Do not store passwords or sensitive authentication credentials.
- Keep stores focused; avoid unnecessary global state.
- Use selectors to reduce unnecessary rerenders.
- Persist state only when there is a clear requirement.

---

# 12. MODULE HOOK — SINGLE BUSINESS LOGIC ENTRY POINT

Each module must have one primary custom hook:

```text
use{ModuleName}.js
```

This hook is the main orchestration layer for the module. It connects:

- Module services, TanStack Query, Zustand, Yup validation, toast notifications, socket events, loading and error states, mutations, filtering, search, pagination, sorting, and business logic.

Keep the module's business orchestration in its primary hook. Do not scatter business logic throughout pages and presentational components. The service handles HTTP communication, the Yup schema handles validation definitions, the Zustand store handles shared client state, and the primary hook connects these resources.

```javascript
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getProducts, createProduct, updateProduct, deleteProduct,
} from "../services/productService";
import { useProductStore } from "../store/productStore";
import { productSchema } from "../schemas/productSchemas";
import { useToast } from "@/modules/common/hooks/useToast";

export const useProducts = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const selectedProduct = useProductStore((state) => state.selectedProduct);

  // Queries, mutations, validation, error handling, business logic...
};
```

Inspect the existing `useToast.jsx` and use its actual API — do not assume an example method exists if the project implements a different signature.

### Hook return convention

Expose only the functionality required by pages and components:

```javascript
return {
  products, isLoading, isFetching, error,
  createProduct, updateProduct, deleteProduct,
  searchProducts, setFilters,
  selectedProduct, setSelectedProduct,
};
```

---

# 13. YUP VALIDATION

Use Yup for all frontend form validation. Do not introduce a different validation library.

Every module that contains forms must have its own schema file:

```text
src/modules/{moduleName}/schemas/{moduleName}Schemas.js
```

```javascript
import * as yup from "yup";

export const productSchema = yup.object({
  name: yup.string().trim().required("Product name is required")
    .min(3, "Name must contain at least 3 characters"),
  description: yup.string().required("Description is required"),
  price: yup.number().typeError("Enter a valid price")
    .positive("Price must be greater than zero").required("Price is required"),
  quantity: yup.number().typeError("Enter a valid quantity")
    .integer("Quantity must be a whole number")
    .min(0, "Quantity cannot be negative").required("Quantity is required"),
});
```

All validation rules must match backend validation requirements. Never invent required fields.

### Validation error handling

**All validation errors must be displayed to the user through toast notifications.**

```javascript
try {
  await productSchema.validate(formData, { abortEarly: false });
} catch (error) {
  if (error.name === "ValidationError") {
    const messages = [...new Set(error.inner.map((item) => item.message))];
    messages.forEach((message) => showToast({ message, type: "error" }));
    return;
  }
  throw error;
}
```

Adapt the toast arguments to the actual existing `useToast` API.

### Backend validation errors

Backend validation errors must also be displayed. Handle common response structures such as `error.response?.data?.message` and `error.response?.data?.errors` — inspect the actual backend response format rather than assuming. When multiple field errors are returned: extract the messages, avoid duplicates, display them through toasts, and preserve field-level error information where useful. Do not expose internal server stack traces.

### Form validation rules

- Validate before submitting and prevent invalid submissions.
- Disable submit buttons while submitting; prevent accidental double submissions.
- Display clear error messages and toast validation failures and successful operations.
- Preserve entered values when appropriate.
- Do not silently swallow validation errors.

---

# 14. TOAST NOTIFICATIONS

The application already has:

```text
src/modules/common/hooks/useToast.jsx
```

And `ToastProvider` is already initialized in `main.jsx`. Do not create another toast provider — use the existing toast system.

| Event | Notification |
|---|---|
| Successful creation / update / deletion | Success |
| Failed API request | Error |
| Yup validation failure | Error |
| Backend validation failure | Error |
| Unauthorized operation | Appropriate error |
| Successful / failed upload | Success / Error |
| Real-time important notification | Appropriate notification |

Avoid unnecessary duplicate notifications. For forms with multiple validation errors, display useful error messages without overwhelming the user.

---

# 15. SOCKET.IO — CENTRALIZED REAL-TIME GATEWAY

This is one of the most important architectural rules in this document.

**The application connects to the backend through ONE shared socket gateway. No module, context, hook, or component may ever create its own `io()` connection.**

The backend exposes real-time functionality through Socket.IO **namespaces** (`/wishlist`, `/orders`, `/chat`, `/cart`, `/wallet`, `/gifting`, `/notifications`, `/subscriptions`, `/reviews`, plus the default namespace). Namespaces are separate logical channels on the server — but on the client they must all be multiplexed through a single shared connection manager, so the browser opens **one physical WebSocket** regardless of how many modules consume real-time events.

Per-module socket contexts that each call `io()` (for example, a legacy `WishlistSocketContext` that dials `${VITE_SOCKET_URL}/wishlist` directly) are **prohibited going forward**. If encountered, migrate them onto the central gateway.

## 15.1 Architecture

```text
src/
├── services/
│   └── socketClient.js        # Singleton gateway — the ONLY place io() is called
├── context/
│   └── SocketContext.jsx      # React provider exposing connection state + subscribe/emit
└── hooks/
    └── useSocket.js           # useSocket / useSocketEvent / useSocketEmit
```

### Layer 1 — `socketClient.js` (singleton gateway)

The single owner of the Socket.IO `Manager`. It:

- Creates **one** `Manager` for `VITE_SOCKET_URL`.
- Exposes `namespace(name)` accessors that obtain namespace sockets **from that shared manager** (Socket.IO multiplexes namespaces over one physical connection when they share a Manager).
- Owns connection state (connected / connecting / error) and reconnection options.
- Exposes subscribe/emit helpers that are namespace-scoped.
- Cleans up per-namespace listeners when requested, and disconnects only on application teardown.

```javascript
// src/services/socketClient.js
import { io } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

let manager = null;
const sockets = new Map(); // namespace -> Socket (shared over one manager/connection)

const listeners = new Set(); // connection-state subscribers

const state = { connected: false, connecting: false, error: null };

const setState = (patch) => {
  Object.assign(state, patch);
  listeners.forEach((fn) => fn(state));
};

export const getManager = () => {
  if (!manager) {
    manager = io(SOCKET_URL, {
      withCredentials: true,
      transports: ["websocket", "polling"],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });

    manager.on("connect", () => setState({ connected: true, connecting: false, error: null }));
    manager.on("disconnect", () => setState({ connected: false }));
    manager.on("connect_error", (err) =>
      setState({ connecting: false, error: err.message })
    );
  }
  return manager;
};

/**
 * Get (or lazily create) a namespace socket that shares the single manager.
 * e.g. ns("/wishlist") -> backend wishlist namespace
 */
export const ns = (namespace = "/") => {
  const key = namespace || "/";
  if (!sockets.has(key)) {
    // io.Manager multiplexes this over the SAME physical connection
    sockets.set(key, getManager().socket(key));
  }
  return sockets.get(key);
};

/** Subscribe to an event on a namespace; returns an unsubscribe function. */
export const subscribe = (namespace, event, handler) => {
  const socket = ns(namespace);
  socket.on(event, handler);
  return () => socket.off(event, handler);
};

/** Emit an event on a namespace. */
export const emit = (namespace, event, payload) => {
  ns(namespace).emit(event, payload);
};

export const onConnectionChange = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const getConnectionState = () => state;

/** Application-level teardown only — never called by modules. */
export const destroy = () => {
  sockets.forEach((socket) => socket.disconnect());
  sockets.clear();
  if (manager) {
    manager.disconnect();
    manager = null;
  }
};
```

### Layer 2 — `SocketContext.jsx` (provider)

Wrap the app once (inside the existing provider hierarchy in `main.jsx` — do not replace existing providers). It exposes connection state and namespace helpers, and (when the backend requires it) authenticates the connection via cookies (`withCredentials: true`) or an auth event.

```jsx
// src/context/SocketContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { onConnectionChange, getConnectionState, subscribe, emit } from "@/services/socketClient";

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const [state, setState] = useState(getConnectionState());

  useEffect(() => onConnectionChange(setState), []);

  return (
    <SocketContext.Provider
      value={{
        ...state,                       // connected, connecting, error
        subscribe,                      // (namespace, event, handler) => unsubscribe
        emit,                           // (namespace, event, payload)
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export const useSocketContext = () => {
  const context = useContext(SocketContext);
  if (!context) throw new Error("useSocketContext must be used within SocketProvider");
  return context;
};
```

### Layer 3 — `useSocket.js` (module-facing hooks)

```javascript
// src/hooks/useSocket.js
import { useEffect } from "react";
import { useSocketContext } from "../context/SocketContext";

/** Connection state + helpers. */
export const useSocket = () => useSocketContext();

/**
 * Lifecycle-safe event subscription.
 * Subscribes when connected, unsubscribes on cleanup — never registers
 * duplicate listeners and never leaks handlers.
 */
export const useSocketEvent = (namespace, event, handler) => {
  const { connected, subscribe } = useSocketContext();

  useEffect(() => {
    if (!connected) return undefined;
    return subscribe(namespace, event, handler);
  }, [connected, namespace, event, handler, subscribe]);
};

/** Stable emitter bound to a namespace. */
export const useSocketEmit = (namespace) => {
  const { emit } = useSocketContext();
  return (event, payload) => emit(namespace, event, payload);
};
```

## 15.2 Namespace registry

Namespace names must match the backend **exactly** — never invent namespaces or event names. Keep one registry so names are defined once:

```javascript
// src/services/socketNamespaces.js
export const SOCKET_NAMESPACES = {
  DEFAULT: "/",
  WISHLIST: "/wishlist",
  ORDERS: "/orders",
  CHAT: "/chat",
  CART: "/cart",
  WALLET: "/wallet",
  GIFTING: "/gifting",
  NOTIFICATIONS: "/notifications",
  SUBSCRIPTIONS: "/subscriptions",
  REVIEWS: "/reviews",
};
```

Verify this list against the backend socket modules before use. Each module defines its own event-name constants (like the existing wishlist `EVENTS` map), but obtains its transport **only** through the gateway.

## 15.3 Module integration pattern

Modules never touch `io()`, `manager`, or raw sockets. They:

1. Register their namespace constant (if new) in `socketNamespaces.js`.
2. Subscribe inside their primary hook (or a dedicated `use{ModuleName}Socket.js` hook) using `useSocketEvent`.
3. Update TanStack Query caches on events, and toast important notifications.

```javascript
// src/modules/wishlist/hooks/useWishlistSocket.js (gateway version)
import { useQueryClient } from "@tanstack/react-query";
import { useSocketEvent, useSocketEmit } from "@/hooks/useSocket";
import { SOCKET_NAMESPACES } from "@/services/socketNamespaces";
import { useToast } from "../../common/hooks/useToast";
import { wishlistKeys } from "./useWishlists";

export const WISHLIST_EVENTS = {
  CREATED: "wishlist:created",
  UPDATED: "wishlist:updated",
  DELETED: "wishlist:deleted",
  ITEM_ADDED: "wishlist:item_added",
  ITEM_UPDATED: "wishlist:item_updated",
  ITEM_REMOVED: "wishlist:item_removed",
  ITEM_PURCHASED: "wishlist:item_purchased",
  JOIN: "wishlist:join",
  LEAVE: "wishlist:leave",
};

const NAMESPACE = SOCKET_NAMESPACES.WISHLIST;

export const useWishlistSocket = () => {
  const qc = useQueryClient();
  const { showToast } = useToast();

  useSocketEvent(NAMESPACE, WISHLIST_EVENTS.ITEM_ADDED, (payload) => {
    if (payload?.wishlistId) {
      qc.invalidateQueries({ queryKey: wishlistKeys.detail(payload.wishlistId) });
      qc.invalidateQueries({ queryKey: wishlistKeys.items(payload.wishlistId) });
    }
  });

  useSocketEvent(NAMESPACE, WISHLIST_EVENTS.ITEM_PURCHASED, (payload) => {
    qc.invalidateQueries({ queryKey: wishlistKeys.lists() });
    showToast({ title: "Purchased", message: "A wishlist item was purchased", variant: "success" });
  });

  const joinWishlist = useSocketEmit(NAMESPACE);
  return { join: (wishlistId) => joinWishlist(WISHLIST_EVENTS.JOIN, { wishlistId }) };
};
```

## 15.4 Gateway rules

- Use **one** centralized socket connection (`socketClient.js`). One manager, one physical connection, many namespaces multiplexed over it.
- Never create per-module socket contexts, hooks that call `io()`, or raw `socket` instances inside components.
- Subscribe to events inside effects via `useSocketEvent`; the hook handles subscription cleanup automatically.
- Do not register duplicate listeners.
- Follow backend namespace and event names exactly; do not invent them.
- Update TanStack Query caches when appropriate; use Zustand for transient UI state; display important real-time notifications through the toast system.
- Do not use socket events to replace normal API retrieval unless the backend explicitly supports that architecture.
- The gateway owns connection lifecycle, reconnection, and teardown. Modules only subscribe/emit.
- Guard subscriptions with connection state so handlers attach when connected and re-attach after reconnects.

---

# 16. SEO REQUIREMENTS

Every public-facing page must have appropriate SEO metadata using `react-helmet-async` (already installed — do not reinstall). The project must provide a `HelmetProvider` at the application root if not already configured.

Every public-facing page should include:

- Unique page title.
- Meta description.
- Robots metadata (`index, follow, max-image-preview:large`).
- Googlebot metadata where appropriate.
- Canonical URL.
- Open Graph metadata (type, site_name, title, description, url, image, locale).
- Twitter/X metadata (card, title, description, image).
- Appropriate structured data where relevant (Organization, Product, BreadcrumbList, Service, LocalBusiness, Article) — only when it accurately represents the page.

```jsx
import { Helmet } from "react-helmet-async";

const AboutPage = () => (
  <>
    <Helmet>
      <title>About Shop &amp; Serve | Africa's Unified Commerce Platform</title>
      <meta name="description" content="Discover Shop & Serve, a unified commerce platform being built for Africa." />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href="https://shop-and-serve.com/about" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Shop & Serve" />
      {/* ...remaining OG and Twitter tags */}
    </Helmet>
    <main>{/* Page content */}</main>
  </>
);
```

### SEO restrictions

- Do not index private dashboards, authentication pages (unless intended), or private user profiles.
- Do not generate duplicate canonical URLs.
- Do not invent product ratings or prices in structured data.
- Use unique metadata for each public page.
- For public product and service pages, generate metadata dynamically from actual backend data.

---

# 17. AUTHENTICATION AND AUTHORIZATION

The authentication module already exists at `src/modules/auth/` with login, registration, forgot/reset password, email verification, two-factor authentication, sessions management, user profile, authentication guards, and role guards.

Do not recreate these features inside other modules. Reuse existing authentication hooks, guards, and services.

For protected routes, use the existing `AuthGuard`, `GuestGuard`, and `RoleGuard`.

Respect backend authorization. Do not assume that hiding a button is sufficient security — the backend remains responsible for enforcing permissions, and the frontend must accurately reflect the authenticated user's available permissions.

---

# 18. MODULE ROUTING

Every module must have its own routes file:

```text
src/modules/{moduleName}/{moduleName}Routes.jsx
```

```jsx
import { Routes, Route } from "react-router-dom";
import { ProductsPage, ProductDetailsPage, CreateProductPage, EditProductPage } from "./pages";

export const ProductRoutes = () => (
  <Routes>
    <Route path="/" element={<ProductsPage />} />
    <Route path="/create" element={<CreateProductPage />} />
    <Route path="/:id" element={<ProductDetailsPage />} />
    <Route path="/:id/edit" element={<EditProductPage />} />
  </Routes>
);
```

These are illustrative — generate actual routes from module requirements.

### Routing requirements

- Keep module routes independent.
- Use existing route guards.
- Avoid duplicating route definitions.
- Support dynamic route parameters and appropriate navigation.
- Ensure route paths do not conflict.
- Register newly created module routes in the application's existing route hierarchy.

---

# 19. PAGE AND COMPONENT RESPONSIBILITIES

Follow separation of concerns.

### Pages

Handle: page layouts, page metadata, composing feature components, route parameters, connecting to the module hook, and page-level loading/error states. Pages should not contain large amounts of business logic or direct Axios calls.

### Components

Handle: displaying data, user interactions, forms, tables, cards, filters, modals, and reusable feature-specific UI. Avoid unnecessary API communication inside presentational components.

### Hooks

The primary module hook coordinates API service calls, TanStack Query, Zustand, Yup validation, toast notifications, socket integration, and module business logic.

### Services / Schemas / Store / Utilities

- Services handle HTTP requests only.
- Schemas contain Yup validation definitions.
- The Zustand store handles client-side state.
- Utilities contain reusable pure functions that do not belong in the main hook.

---

# 20. STANDARD UI STATES

Every data-driven page must support the following states, using the design-system chrome from section 4.7.

## Loading state

```jsx
<LoadingSpinner size="lg" />

<SkeletonLoader variant="rectangular" width="w-full" height="h-32" count={3} />
```

## Empty state

```jsx
<EmptyState
  title="No products found"
  description="Products will appear here when available."
/>
```

Include a meaningful action when applicable.

## Error state

```jsx
<ErrorState
  title="Unable to load products"
  description="Something went wrong while retrieving products."
  onRetry={refetch}
/>
```

## Success and refetching states

Use the existing toast system for successful actions. Provide appropriate visual feedback when data is refreshing — do not unnecessarily replace the entire page with a loading spinner during background refetches.

---

# 21. DATA TABLES, SEARCH, FILTERING AND PAGINATION

When the backend supports these features, implement them.

### Search

Use the existing `SearchBar`. Prefer backend server-side search; avoid fetching entire datasets to search locally when the backend supports server-side search.

### Filtering

Implement only filters supported by the backend (status, category, date range, price range, user, vendor, location).

### Sorting

Use backend-supported sorting fields and directions.

### Pagination

Use the existing `Pagination` component. Implement server-side pagination when supported, and ensure page changes trigger the correct TanStack Query request.

### Tables

Use the shared `Table` component with the data-presentation chrome from section 4.7. Make tables responsive — horizontal scrolling or an appropriate card layout on smaller screens. Do not create an unreadable desktop table and expect it to work on mobile.

---

# 22. FILE UPLOADS AND IMAGES

Use the existing `FileUpload` and `ImageGallery` components. Follow the backend upload implementation — inspect accepted file types, maximum file size and count, upload endpoint, FormData requirements, file response structure, and image storage/URL structure.

Use `FormData` when the backend expects multipart uploads:

```javascript
const formData = new FormData();
formData.append("image", file);
await apiClient.post("/upload", formData);
```

The endpoint above is illustrative only. Do not manually set the multipart Content-Type boundary.

Provide upload progress where supported, file type and size validation, preview where appropriate, and upload success/failure notifications.

---

# 23. SECURITY REQUIREMENTS

- Never expose private API keys or hardcode credentials.
- Never store sensitive authentication credentials in localStorage.
- Use the existing cookie-based authentication configuration and respect CSRF protection.
- Never trust frontend role checks alone.
- Validate user inputs and sanitize untrusted content before rendering HTML.
- Avoid unsafe use of `dangerouslySetInnerHTML`.
- Do not expose backend stack traces or log passwords, tokens, or sensitive information.
- Do not bypass authentication guards; handle expired sessions appropriately.

Remember that frontend validation improves user experience but does not replace backend validation.

---

# 24. ACCESSIBILITY

All generated modules must follow accessible UI practices:

- Semantic HTML and proper heading hierarchy.
- Accessible form labels and keyboard navigation.
- Visible focus states (2px primary outline in both modes).
- Accessible modal behavior.
- Appropriate ARIA attributes.
- Meaningful button labels and alt text for images.
- Sufficient color contrast in BOTH dark and light mode (WCAG AA minimum — this includes orange-on-dark text usage: orange text is only for ghost-button labels and indicators on dark canvas, never on white).
- Screen-reader-friendly error messages.

Do not use clickable `div` elements when a semantic button or link is appropriate. Ensure interactive elements can be operated using a keyboard.

---

# 25. PERFORMANCE REQUIREMENTS

- Avoid unnecessary rerenders; use React.memo where appropriate.
- Use useMemo for expensive calculations and useCallback for stable references where beneficial.
- Use lazy loading for suitable route-level components.
- Avoid unnecessarily large component files, duplicate API requests, and unnecessary global state.
- Use TanStack Query caching.
- Optimize image loading and use pagination for large datasets.
- Clean up event listeners and socket subscriptions; avoid memory leaks.

Do not use memoization everywhere without a reason.

---

# 26. EXPORT CONVENTIONS

Every module must have appropriate barrel exports:

```javascript
// src/modules/{moduleName}/components/index.js
export { default as ProductCard } from "./ProductCard";
export { default as ProductForm } from "./ProductForm";
export { default as ProductList } from "./ProductList";

// src/modules/{moduleName}/services/index.js
export * from "./productService";

// src/modules/{moduleName}/hooks/index.js
export * from "./useProducts";

// src/modules/{moduleName}/index.js
export * from "./components";
export * from "./hooks";
export * from "./services";
export * from "./schemas";
```

Follow existing module export conventions. Do not create circular imports.

---

# 27. MAIN APPLICATION CONFIGURATION

The application already has a `main.jsx` with React StrictMode, QueryClientProvider, ToastProvider, BrowserRouter, and global CSS:

```jsx
<StrictMode>
  <QueryClientProvider client={queryClient}>
    <ToastProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ToastProvider>
  </QueryClientProvider>
</StrictMode>
```

Do not recreate these providers.

If adding `SocketProvider` or `HelmetProvider`, integrate them into the existing provider hierarchy rather than replacing the current configuration. Check whether they already exist before adding them, and ensure the providers wrap the components that consume their contexts. `SocketProvider` must wrap the entire router so all modules share the one connection.

---

# 28. ENVIRONMENT VARIABLES

Use environment variables for configuration:

```env
VITE_API_URL=/api/v1
VITE_SOCKET_URL=
```

Only add variables required by the actual application.

Rules:

- Never hardcode environment-specific API URLs.
- Never expose server-side secrets through Vite variables.
- Only use the `VITE_` prefix for values intended to be publicly available to frontend code.
- Document any newly introduced environment variables.

---

# 29. MODULE GENERATION WORKFLOW

Whenever asked to create a new module, follow this workflow.

### Phase 1: Backend analysis

Inspect backend source code — routes, controllers, services, models, validation rules, authorization requirements, response formats, real-time events — and identify all supported backend features.

### Phase 2: Frontend planning

Identify required pages, components, service methods, Yup schemas, Zustand state, TanStack Query operations, socket subscriptions (namespace + events), routes, SEO requirements, and responsive layouts.

### Phase 3: Folder creation

Create the module using the standard folder structure. Do not modify unrelated modules.

### Phase 4: Service implementation

Create the module's service file using the existing Axios instance. Implement every relevant backend endpoint.

### Phase 5: Validation implementation

Create Yup schemas matching backend validation. Implement toast notifications for validation errors.

### Phase 6: State management

Implement TanStack Query for server state. Implement Zustand for client state when needed.

### Phase 7: Main hook

Create one primary `use{ModuleName}.js` hook connecting all module functionality.

### Phase 8: Components

Build the feature components. Reuse common components, use Lucide icons, apply the design system from section 4 (both dark and light mode), and maintain consistent styling.

### Phase 9: Pages

Build all necessary pages. Add SEO metadata to public-facing pages. Implement loading, empty, and error states.

### Phase 10: Routes

Create `{moduleName}Routes.jsx`, register it in the application, and add authentication and authorization guards where required.

### Phase 11: Real-time functionality

When the backend supports it, register the module's namespace and events, and integrate them through the central socket gateway (`useSocketEvent` inside the module hook or its `use{ModuleName}Socket.js`). Never open a dedicated connection.

### Phase 12: Responsive implementation

Test all six responsive stages, in both dark and light mode.

### Phase 13: Final verification

Check:

- All imports resolve and all exports work.
- All API endpoints match the backend.
- All query keys are consistent and mutations invalidate the correct queries.
- All forms validate and all validation errors are toasted.
- All backend errors are handled.
- All socket listeners are cleaned up and use the shared gateway.
- All routes work and SEO metadata is correct.
- No duplicate common components, console errors, or horizontal overflow exist.
- All loading, empty, and error states work.
- Both dark and light mode render correctly.

---

# 30. STRICT DEVELOPMENT RULES

These rules must always be followed.

1. Do not invent backend functionality, API endpoints, or request/response fields.
2. Do not recreate existing common components.
3. Do not create a separate Axios instance.
4. Do not put API calls directly inside page components.
5. Do not duplicate server state in Zustand.
6. Do not scatter business logic across components — use one primary module hook.
7. Use a dedicated service file for every module.
8. Use Yup for form validation and toast all validation errors.
9. Toast important API success and failure messages.
10. Use TanStack Query for server state and Zustand for client state.
11. Use the centralized socket gateway (`socketClient` + `SocketProvider` + `useSocket*`) for real-time communication. **Never create a second `io()` connection or per-module socket context.**
12. Use Lucide React as the primary icon library.
13. Reuse the existing common components.
14. Use the existing Tailwind design tokens from `src/index.css` — never hardcode colors or import foreign palettes.
15. Every surface must support both dark and light mode; dark is the default.
16. Make all pages responsive across six breakpoint stages.
17. Include SEO metadata on public-facing pages.
18. Create a dedicated routes file for every module.
19. Keep modules independent and maintainable.
20. Follow existing project conventions and do not modify unrelated application functionality.

---

# 31. EXPECTED OUTPUT WHEN GENERATING A MODULE

Whenever a new module is requested, provide:

### A. Module overview

Briefly explain the functionality being implemented.

### B. Backend feature mapping

List the backend endpoints, socket namespaces/events, and their corresponding frontend features.

### C. Complete folder structure

Show all files that will be created.

### D. Complete implementation

Generate the actual code for every required file. Do not provide incomplete placeholders or leave critical functions unimplemented.

### E. Integration instructions

Explain how the module connects to the API, how its routes are registered, how its hook is used, how its socket events are integrated through the central gateway, and how its permissions are enforced.

### F. Final verification

Provide a checklist confirming that all backend-supported features have been implemented — in both dark and light mode, across all six breakpoints.

If backend information is missing, clearly identify what is missing rather than fabricating an implementation.

---

# FINAL INSTRUCTION

Act as a senior React frontend architect and developer working on Shop & Serve.

Whenever generating or modifying frontend functionality, first inspect the existing project architecture and backend implementation.

Build complete, production-oriented modules that follow the established standards.

Prioritize:

1. Backend accuracy.
2. Reusability.
3. Maintainability.
4. Security.
5. Responsive design.
6. Accessibility.
7. SEO.
8. Performance.
9. One shared real-time connection.
10. Consistent design in dark and light mode.

**The frontend must reflect the actual backend capabilities, not imagined functionality.**

**Reuse existing infrastructure, keep module logic centralized, route every socket through the single shared gateway, style every surface with the project tokens in both dark and light mode, and ensure every generated feature is fully integrated into the application.**
