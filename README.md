# QubeGrid — Storefront Theme Customization Interface

**QubeGrid** is an interactive e-commerce storefront theme customizer built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui**.

It gives store owners a split-screen workspace: **edit any setting on the left** (colors, fonts, logo, menu links, hero banner, featured products, footer, and section order) and **see every change update instantly on the right** in both Desktop and Mobile preview modes — with zero backend or API required.

> **Design & Content Inspiration**: The storefront catalog, BDT (`৳`) pricing, and story-style Hero carousel are inspired by **[serakhabar.com](https://www.serakhabar.com/)**. Because the original store's products and content are in Bangla, full **Bangla / English (`বাং / EN`)** localization (`i18next`) is built in so users and reviewers can explore the authentic Bangla experience or switch cleanly to English with one click.

---

## Table of Contents

1. [Quick Start — How to Run This Project](#quick-start--how-to-run-this-project)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Folder Structure & Where to Find What](#folder-structure--where-to-find-what)
5. [How the App Works (Architecture & State Management)](#how-the-app-works-architecture--state-management)
6. [Keyboard Shortcuts](#keyboard-shortcuts)
7. [Deployment](#deployment)

---

## Quick Start — How to Run This Project

### 1. Prerequisites
Make sure you have **Node.js 18+** installed ([nodejs.org](https://nodejs.org)).
We recommend **pnpm** (`npm install -g pnpm`), though `npm` works too.

### 2. Clone & Install
```bash
# Clone the repository
git clone <your-repo-url>
cd <project-folder>

# Install dependencies
pnpm install
# (or with npm: npm install)
```

### 3. Run the Development Server
```bash
pnpm dev
# (or with npm: npm run dev)
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser — the QubeGrid editor and live storefront preview will load immediately with no backend or `.env` setup needed.

### 4. Available Scripts
```bash
pnpm dev        # Start local development server with hot reload
pnpm typecheck  # Check TypeScript types (tsc --noEmit)
pnpm lint       # Run ESLint code quality checks
pnpm build      # Create optimized production build
pnpm start      # Run the production build locally
```

---

## Features

### Core Storefront Customization
- **Split-Screen Workspace**:
  - **Desktop**: Collapsible left customization sidebar + full-bleed live storefront preview on the right.
  - **Mobile**: Full-screen live preview + an **Edit** button that opens a slide-over sidebar drawer (`Sheet`).
- **5 Customization Tabs**:
  1. **General** — Store name, primary color (picker + hex + presets), secondary color, and storefront font (`Inter`, `DM Sans`, `Playfair Display`, `Lora`, `Space Grotesk`, `Outfit`).
  2. **Header** — Logo URL or local file upload, show/hide announcement bar, announcement text, and add/edit/remove navigation menu links.
  3. **Hero Section** — Enable/disable toggle, heading, subheading, product image URL/upload, CTA button text, and button URL.
  4. **Featured Products** — Enable/disable toggle, section heading, number of products to display (slider + stepper), and checkbox product selector with BDT (`৳`) pricing.
  5. **Footer** — Footer description, social media links (platform selector + URL + add/remove), and copyright text.
- **Instant Live Preview**:
  - Updates immediately without refreshing the page.
  - **Desktop** and **Mobile (`390px`)** preview modes with smooth animated frame resizing.
  - Disabled sections disappear cleanly from the storefront.
  - Dynamic **CSS variables** update storefront colors and typography without affecting the editor UI.
- **Browser Persistence (`localStorage`)**:
  - The **Save** button stays disabled until you make a change.
  - Saved themes persist across page reloads in browser `localStorage`.

### Bonus Challenges & Extra Polish
- **Undo / Redo History**: Up to 50 steps of Undo/Redo via toolbar buttons or keyboard shortcuts.
- **Drag-and-Drop Section Reordering**: Reorder body sections (`Hero Section`, `Featured Products`) in the sidebar using `@dnd-kit`, while `Header` and `Footer` remain pinned at the top and bottom.
- **Local Image Upload Preview**: Pick any local image file (`PNG`, `JPG`, `WebP`, etc., up to 3 MB) using `FileReader` data URLs — no upload server needed.
- **Reusable Dynamic Form Renderer**: All 5 tabs render their inputs from typed form schemas instead of hand-coding repetitive form markup.
- **Smooth Preview Transitions**: Spring-animated Desktop ↔ Mobile viewport transitions with `framer-motion`.
- **Confirmation Dialogs**: Reusable `ConfirmDialog` modal before discarding unsaved changes or resetting to defaults.
- **Bangla / English (`বাং / EN`) Localization**: Full `i18next` + `react-i18next` support backed by JSON dictionaries (`bn.json` / `en.json`).
- **Light / Dark Theme Switch**: Instant Light/Dark mode toggle in the top toolbar powered by `next-themes`.

---

## Tech Stack

| Technology | Why It Is Used |
| :--- | :--- |
| **Next.js 15 (App Router)** | Modern React framework with built-in font optimization and static/production builds |
| **React 19 + TypeScript** | Component architecture, hooks, and strict compile-time type safety |
| **Tailwind CSS v4 + shadcn/ui** | Semantic design tokens (`base-nova`, preset `b3kI4ARtI`) and accessible UI primitives |
| **@dnd-kit/core & sortable** | Accessible drag-and-drop section reordering |
| **embla-carousel-react & autoplay** | Smooth Hero carousel with live synced story progress bar |
| **i18next & react-i18next** | Structured Bangla (`bn.json`) and English (`en.json`) localization |
| **framer-motion** | Smooth Desktop ↔ Mobile preview transitions and section animations |
| **next-themes & sonner** | Light/Dark mode switching and clean toast notifications |

---

## Folder Structure & Where to Find What

This project uses a **Feature-Based Architecture** with a strict **one-component-per-file** rule. Every file has a single, clear job so anyone new to the codebase can navigate it quickly:

```text
src/
├── app/                                 # Next.js App Router entry files
│   ├── globals.css                      # Tailwind CSS v4 + shadcn theme tokens
│   ├── icon.svg                         # App brand logo
│   ├── layout.tsx                       # Root layout, Google Fonts, AppProviders
│   └── page.tsx                         # Home page (renders DashboardShell)
│
├── components/
│   ├── AppProviders.tsx                 # Wraps ThemeProvider, I18nProvider, TooltipProvider, Toaster
│   ├── common/                          # Generic, props-driven reusable components
│   │   ├── ConfirmDialog.tsx            # Reusable confirmation modal (Discard / Reset / any flow)
│   │   ├── EditableListSection.tsx      # Reusable list header + Add button + Empty state
│   │   ├── LanguageToggle.tsx           # BN / EN language switcher
│   │   ├── StoryProgressBar.tsx         # Flush top segmented progress bar
│   │   ├── ThemeModeToggle.tsx          # Light / Dark theme toggle
│   │   └── TooltipIconButton.tsx        # Icon button wrapped in a Tooltip
│   └── ui/                              # Official shadcn/ui primitives ONLY
│
├── features/
│   ├── theme-editor/                    # Everything related to the left editor & toolbar
│   │   ├── components/                  # DashboardShell, DashboardWorkspace, TopToolbar,
│   │   │                                # CustomizationSidebar, DynamicFormRenderer,
│   │   │                                # SectionReorderPanel, SortableSectionRow, PinnedSectionRow,
│   │   │                                # BrandHeader, ViewportModeToggle, NavItemRow,
│   │   │                                # SocialLinkRow, ProductSelectRow,
│   │   │                                # fields/ (ColorPickerField, ImageUploadField, NumberStepperField),
│   │   │                                # tabs/ (GeneralTab, HeaderTab, HeroTab, FeaturedProductsTab, FooterTab)
│   │   ├── context/                     # ThemeEditorContext, pure themeEditorReducer, themeEditorTypes
│   │   ├── data/                        # defaultTheme.ts, editorPresets.ts, mockProducts.ts
│   │   ├── hooks/                       # useEditorShortcuts.ts (Cmd/Ctrl+Z & Shift+Z)
│   │   ├── schemas/                     # editorFormSchemas.ts (declarative field definitions)
│   │   ├── services/                    # imageUploadService.ts, themeDomainService.ts
│   │   └── types/                       # form.ts, theme.ts (pure TypeScript types)
│   │
│   └── storefront-preview/              # Everything related to the right live preview
│       ├── components/                  # LivePreviewStage, PreviewBrowserChrome, StorefrontRenderer,
│       │                                # sections/ (StoreHeader, StoreHero, StoreHeroSlideContent,
│       │                                # StoreFeaturedProducts, ProductCard, StoreFooter, SocialPlatformIcon)
│       └── hooks/                       # useStoryCarousel.ts (Embla Carousel + Autoplay progress)
│
├── hooks/                               # Generic app-wide hooks (useMediaQuery, useHorizontalScroll)
└── lib/                                 # Third-party setup & pure utility modules
    ├── i18n/                            # i18next config (translate.ts), I18nContext.tsx, locales/ (bn.json, en.json)
    ├── storage.ts                       # SSR-safe localStorage helper
    ├── theme-utils.ts                   # Contrast color, BDT formatting, font & URL helpers
    └── utils.ts                         # shadcn cn() class-name helper
```

### Quick "Where Do I Go To..." Guide
- **Want to add a new form field to a tab?** → Edit `src/features/theme-editor/schemas/editorFormSchemas.ts`.
- **Want to change default storefront content or colors?** → Edit `src/features/theme-editor/data/defaultTheme.ts` and `src/lib/i18n/locales/*.json`.
- **Want to add or edit mock products?** → Edit `src/features/theme-editor/data/mockProducts.ts` (and add their names/descriptions in `bn.json` / `en.json`).
- **Want to customize how the live storefront looks?** → Edit the section components in `src/features/storefront-preview/components/sections/`.
- **Want to modify Undo/Redo or Save logic?** → Edit `src/features/theme-editor/context/themeEditorReducer.ts`.

---

## How the App Works (Architecture & State Management)

### 1. High-Level Data Flow

```mermaid
flowchart LR
    User["User edits a field in Left Sidebar"] --> Dispatch["updateSection() / reorderSections()"]
    Dispatch --> Reducer["themeEditorReducer (Pure Function)"]
    Reducer --> History["Updates present + pushes previous snapshot to past[]"]
    History --> Context["ThemeEditorContext"]
    Context --> Preview["StorefrontRenderer"]
    Preview --> CSSVars["Applies scoped CSS variables (--store-primary, --store-secondary, --store-font)"]
    CSSVars --> UI["Instant Live Storefront Update"]
```

### 2. State Management & Undo/Redo (`themeEditorReducer.ts`)
Instead of scattering `useState` across dozens of components, all theme state lives in one predictable reducer (`src/features/theme-editor/context/themeEditorReducer.ts`):
- **`present`**: The live configuration currently shown in the preview.
- **`saved`**: The last configuration saved to `localStorage`. Comparing `present` vs `saved` gives `hasUnsavedChanges`, which enables/disables the **Save** and **Discard** buttons automatically.
- **`past[]` & `future[]`**: Every edit pushes the previous `present` onto `past[]` (up to 50 steps) and clears `future[]`. Clicking **Undo** pops from `past[]`; clicking **Redo** shifts from `future[]`.
- Because the reducer is a **pure TypeScript function** with zero React or DOM calls, it is easy to read, reason about, and unit test.

### 3. Dynamic Theme Colors via Scoped CSS Variables
In `StorefrontRenderer.tsx`, `buildStorefrontCssVars(theme.general)` computes:
- `--store-primary` & `--store-secondary` (user-selected hex colors)
- `--store-primary-fg` & `--store-secondary-fg` (automatically calculated dark/light text color using YIQ luminance contrast so buttons and banners stay readable on any color!)
- `--store-font` (selected Google Font CSS variable)

These CSS variables are attached **only to the storefront preview container**, so changing storefront colors never breaks the editor's own UI theme.

### 4. Schema-Driven Dynamic Form Renderer
`DynamicFormRenderer.tsx` takes a typed `FormFieldSchema[]` array (from `editorFormSchemas.ts`) and automatically renders the right shadcn control (`Input`, `Textarea`, `Select`, `Switch`, `ColorPickerField`, `NumberStepperField`, or `ImageUploadField`). Adding a new customizable setting takes just a few lines in the schema.

### 5. Business Logic Separation
UI components focus purely on rendering. All business logic lives in dedicated modules:
- **`src/lib/storage.ts`** — Safe `localStorage` read/write/remove with SSR guards.
- **`src/features/theme-editor/services/imageUploadService.ts`** — Client-side image type/size validation and `FileReader` base64 conversion.
- **`src/features/theme-editor/services/themeDomainService.ts`** — CSS variable generation, `Set`-based product filtering, hero slide composition, and immutable CRUD helpers for navigation links and social links.

### 6. Hero Story Carousel & Localization (`src/lib/i18n/`)
- **Hero Story Carousel (`useStoryCarousel.ts`)**: Inspired by the story-style showcase on [serakhabar.com](https://www.serakhabar.com/), the Hero section pairs `embla-carousel-react` + `embla-carousel-autoplay` with a flush top `StoryProgressBar` synced to `autoplay.timeUntilNext()`.
- **Bangla / English Localization (`src/lib/i18n/`)**: Because the inspiration storefront's products are in Bangla, all UI labels, placeholders, dialogs, toasts, and default storefront strings are stored in `bn.json` and `en.json` with zero hardcoded fallbacks. Switching `বাং ↔ EN` updates `i18next`, saves the choice in `localStorage`, formats BDT prices (`৳৪০০` ↔ `৳400`), and translates unmodified default storefront fields while keeping your custom edits intact.

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Cmd + Z` (macOS) / `Ctrl + Z` (Windows/Linux) | Undo last theme change |
| `Cmd + Shift + Z` / `Ctrl + Shift + Z` / `Ctrl + Y` | Redo theme change |
| `Esc` | Close active dialog or mobile sidebar |

*(Shortcuts automatically defer to native text undo when your cursor is inside a text input or textarea.)*

---

## Deployment

This is a standard **Next.js App Router** application with no backend or environment variables required, so it can be deployed to any Node.js or Next.js hosting platform:

```bash
# 1. Install dependencies
pnpm install

# 2. Create the production build
pnpm build

# 3. Start the production server
pnpm start
```

- **Build command**: `pnpm build` (or `npm run build`)
- **Start command**: `pnpm start` (or `npm run start`)
- **Environment variables**: None required (all mock data and theme persistence run locally in the browser).
