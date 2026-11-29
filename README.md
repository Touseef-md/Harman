# Dr. Ritu Sandhu — Classical Homeopathy & Holistic Care

A modern, server-rendered web application for **Dr. Ritu Sandhu (BHMS)**, showcasing classical homeopathy, holistic services, consultation processes, and online/in-clinic appointment booking.

Built with **TanStack Start**, **React 19**, **TypeScript**, **Vite 8**, **Tailwind CSS v4**, and **shadcn/ui**.

---

## Table of Contents

- [Overview & Features](#overview--features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Routing & Architecture](#routing--architecture)
- [Design System & Styling](#design-system--styling)
- [Configuration Notes](#configuration-notes)
- [GitHub Actions — AI Issue & PR Agent](#github-actions--ai-issue--pr-agent)

---

## Overview & Features

The application presents an editorial, calm, botanical-inspired landing experience organized into smooth-scrolling sections (`src/routes/index.tsx`):

- **Navigation Header** — Brand mark (`Ritu Sandhu · BHMS`), section navigation (`Homeopathy`, `Services`, `About Us`, `Consultations`), and a quick-access `Book a consultation` button.
- **Hero Section** — Full-viewport apothecary photography, animated botanical accents, key practice metrics (`25+ years in practice`, `9,000 patients served`, `94% report relief`), and primary/secondary calls to action.
- **System of Healing (Homeopathy)** — Explains the three core tenets of classical homeopathy (*Healing Naturally*, *The Root Cause*, and *Information, Not Molecules*).
- **Services** — Highlights *Customized Treatment*, *Worldwide Delivery*, and *Global Consultations*.
- **About Us** — Introduces Dr. Ritu Sandhu's holistic philosophy across mind, body, and emotions alongside a framed portrait.
- **Consultations** — Three-step overview of the patient experience (*A Counseling-type Setting*, *Understanding Patterns*, *Healing Journey as a Team*).
- **Contact & Appointment Request** — Displays consultation duration, clinic hours (`Mon – Sat · 11:00 – 19:00 · By appointment`), direct phone/email contact details, and an interactive appointment request form.
- **SEO & Open Graph Metadata** — Route-level `<head>` management via TanStack Router (`title`, `description`, `og:title`, `og:description`, `og:image`).
- **Full-Stack Error Handling** — Custom 404 page, React root error boundary with optional Lovable error reporting, SSR error wrapper (`src/server.ts`), request middleware (`src/start.ts`), and fallback HTML error page (`src/lib/error-page.ts`).

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework & Routing** | [TanStack Start](https://tanstack.com/start), [TanStack Router](https://tanstack.com/router), [TanStack Query](https://tanstack.com/query) |
| **UI & Language** | [React 19](https://react.dev), [TypeScript 5.8](https://www.typescriptlang.org/) |
| **Styling & Design** | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`), `tw-animate-css`, OKLCH CSS variables |
| **Component Library** | [shadcn/ui](https://ui.shadcn.com/) (`new-york` style), [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/), `class-variance-authority`, `clsx`, `tailwind-merge` |
| **Forms, Charts & UX** | `react-hook-form`, `zod`, `@hookform/resolvers`, `recharts`, `embla-carousel-react`, `sonner`, `cmdk`, `vaul`, `react-day-picker`, `date-fns` |
| **Build & Server** | [Vite 8](https://vite.dev/), `@lovable.dev/vite-tanstack-config`, [Nitro](https://nitro.build/) (Cloudflare default target) |
| **Code Quality** | [ESLint 9](https://eslint.org/) (`typescript-eslint`, React Hooks, React Refresh), [Prettier 3](https://prettier.io/) |
| **Package Managers** | [Bun](https://bun.sh/) (`bun.lock`, `bunfig.toml`) or [npm](https://www.npmjs.com/) (`package-lock.json`) |

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── ai-issue-resolver.yml   # Automated AI Issue & PR GitHub Actions workflow
├── src/
│   ├── assets/                     # Static images & SVGs (hero, doctor portrait, botanical sprig)
│   ├── components/
│   │   └── ui/                     # 45+ shadcn/ui (Radix UI) reusable components
│   ├── hooks/
│   │   └── use-mobile.tsx          # Responsive viewport hook (< 768px)
│   ├── lib/
│   │   ├── error-capture.ts        # Out-of-band global error capture for SSR recovery
│   │   ├── error-page.ts           # Standalone fallback HTML 500 error page
│   │   ├── lovable-error-reporting.ts # Client-side error boundary reporter
│   │   └── utils.ts                # Tailwind class-merging helper (`cn`)
│   ├── routes/
│   │   ├── __root.tsx              # Root HTML shell, Google Fonts, QueryClientProvider, 404 & Error boundaries
│   │   ├── index.tsx               # Main landing page (`/`)
│   │   └── README.md               # TanStack Start file-based routing reference
│   ├── router.tsx                  # TanStack Router + QueryClient initialization
│   ├── routeTree.gen.ts            # Auto-generated route tree (do not edit manually)
│   ├── server.ts                   # Custom SSR server entry with catastrophic error normalization
│   ├── start.ts                    # TanStack Start instance & server error middleware
│   └── styles.css                  # Tailwind CSS v4 theme tokens, typography, utilities & animations
├── bunfig.toml                     # Bun install supply-chain guard configuration
├── components.json                 # shadcn/ui CLI configuration
├── eslint.config.js                # ESLint 9 flat config + Prettier integration
├── package.json                    # Scripts and dependencies
├── tsconfig.json                   # TypeScript config with `@/*` -> `./src/*` path alias
└── vite.config.js                  # Vite + `@lovable.dev/vite-tanstack-config` setup
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20` (v22 recommended) with `npm`, **or**
- **Bun** (recommended if using `bun.lock` and `bunfig.toml`)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Touseef-md/Harman.git
   cd Harman
   ```

2. Install dependencies:

   ```bash
   # Using Bun
   bun install

   # Or using npm
   npm install
   ```

3. Start the development server:

   ```bash
   # Using Bun
   bun run dev

   # Or using npm
   npm run dev
   ```

4. Build and preview for production:

   ```bash
   npm run build
   npm run preview
   ```

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `vite dev` | Starts the Vite development server with HMR and TanStack Start SSR. |
| `build` | `vite build` | Builds the production client and server bundles (via Nitro). |
| `build:dev` | `vite build --mode development` | Runs a Vite build using the `development` mode. |
| `preview` | `vite preview` | Locally previews the production build. |
| `lint` | `eslint .` | Lints TypeScript/TSX files with ESLint and Prettier checks. |
| `format` | `prettier --write .` | Formats the entire repository with Prettier. |

---

## Routing & Architecture

This project uses **TanStack Start file-based routing**. Every `.tsx` file under `src/routes/` automatically maps to a route (see `src/routes/README.md` for full conventions):

| File | URL |
| --- | --- |
| `src/routes/index.tsx` | `/` |
| `src/routes/__root.tsx` | Root application shell (wraps all routes via `<Outlet />`) |
| `src/routes/about.tsx` | `/about` |
| `src/routes/users/$id.tsx` | `/users/:id` |

> **Note:** `src/routeTree.gen.ts` is auto-generated by the TanStack Router plugin and should not be edited by hand.

### Server Entry & Error Handling

- **`src/server.ts`** wraps `@tanstack/react-start/server-entry` to catch uncaught SSR throws and normalize swallowed h3 `500` JSON responses into a clean HTML error page (`src/lib/error-page.ts`).
- **`src/start.ts`** registers a global TanStack Start `requestMiddleware` that preserves HTTP status errors while rendering the fallback error page on unexpected exceptions.
- **Path Aliases:** `@/*` resolves to `./src/*` (configured in `tsconfig.json`, `components.json`, and `@lovable.dev/vite-tanstack-config`).

---

## Design System & Styling

Styling is configured in `src/styles.css` using Tailwind CSS v4 (`@theme inline`) and semantic **OKLCH** color tokens:

- **Palette:** Cream (`--cream`, `--cream-deep`), Sage (`--sage`, `--sage-deep`), Moss (`--moss`), and Ink (`--ink`), with dark mode overrides under `.dark`.
- **Typography:**
  - Display / Headings: **Cormorant Garamond** (`--font-display`)
  - Body / UI: **Karla** (`--font-sans`)
  - Loaded via Google Fonts in `src/routes/__root.tsx`.
- **Custom Utilities & Keyframes:** `eyebrow`, `deco-rule`, `.animate-fade-up`, and `.animate-drift`.
- **UI Primitives:** 45+ shadcn/ui components are pre-installed in `src/components/ui/` and ready to use for forms, modals, navigation, tables, charts, carousels, and toasts.

---

## Configuration Notes

- **Vite (`vite.config.js`):** Built on `@lovable.dev/vite-tanstack-config`, which bundles TanStack Start, Tailwind CSS, `vite-tsconfig-paths`, Nitro (defaulting to Cloudflare on production builds), and the `@` path alias. Avoid duplicating built-in plugins unnecessarily.
- **Bun Security Guard (`bunfig.toml`):** Enforces `minimumReleaseAge = 86400` (24 hours) during package installation as a supply-chain safeguard, with explicit exclusions for Lovable packages.
- **ESLint (`eslint.config.js`):** Restricts importing Next.js's `server-only` package; use `*.server.ts` naming or `@tanstack/react-start/server-only` instead.

---

## GitHub Actions — AI Issue & PR Agent

This repository includes an automated coding assistant workflow at `.github/workflows/ai-issue-resolver.yml` powered by [Aider](https://aider.chat/) and Gemini models:

| Trigger | Behavior |
| --- | --- |
| Label an issue with `ai-fix` | Creates a `fix/issue-<number>` branch, applies automated code changes, and opens a Pull Request. |
| Comment `/ai <instruction>` on a PR | Runs in stateless one-shot mode to immediately apply requested changes to the PR branch. |
| Comment `/ai-chat <message>` on a PR | Runs in conversational mode with full PR comment history to answer questions or implement confirmed edits. |

### Required Secrets

- `GEMINI_API_KEY` — API key for Gemini models used by Aider in the workflow.
- `GITHUB_TOKEN` — Automatically provided by GitHub Actions (configured with `contents`, `pull-requests`, `issues`, and `models` permissions).
