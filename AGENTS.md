# AGENTS.md — Banco Universitario Web

## Project Overview

This repository contains the static institutional landing page for **Banco Universitario**, built with **Vue 3**, **Vite**, **Vue Router**, **Bootstrap 5 (SASS)**, **BootstrapVueNext**, and **Bootstrap Icons**.

## Tech Stack

- **Framework:** Vue 3 (`3.5.47`) with `<script setup>` SFCs (JavaScript)
- **Bundler:** Vite (`8.4.1`) + `@vitejs/plugin-vue` (`6.1.1`)
- **Routing:** Vue Router (`5.6.1`) — single `/` route with smooth hash scrolling (`#about-us`, `#services`, `#contact`)
- **UI & Styling:** Bootstrap (`5.3.9`) SASS + BootstrapVueNext (`1.4.0`) + Bootstrap Icons (`1.13.2`) + Sass (`1.108.2`)
- **State Management:** Pinia (`4.1.0`) is installed in `package.json` **only** — do not import, initialize, or use it in `src/` unless explicitly requested

## Strict Project Rules

1. **Package Manager:** Always use **PNPM** (`pnpm install`, `pnpm dev`, `pnpm build`, `pnpm preview`). Never use `npm` or generate `package-lock.json`.
2. **Dependency Release Age:** All direct and transitive dependencies must be at least **7 days old** on the npm registry. This is enforced via `minimumReleaseAge: 10080` in `pnpm-workspace.yaml` and pinned versions in `package.json`.
3. **Language Convention:**
   - All source code (filenames, component names, variables, CSS classes, HTML IDs, route names, and comments) must be in **English**.
   - All user-facing UI text and `README.md` must be in **Spanish** (including proper Spanish accents, e.g., `Regístrese`).
4. **Vue 3 / Bootstrap Isolation:**
   - Use **Bootstrap 5 SASS/CSS** and **BootstrapVueNext** reactive components (`BNavbar`, `BCollapse`, `BModal`, `BButton`, `BCard`, `BContainer`, `BRow`, `BCol`, etc.) registered via `createBootstrap()` in `src/main.js`.
   - Never import Bootstrap's imperative JavaScript (`bootstrap` JS bundle) or use `data-bs-*` attributes to avoid DOM conflicts with Vue 3.
5. **Decoupled Content:** Keep institutional copy, services, navigation links, modal messages, and contact details in `src/data/bankContent.js` rather than hardcoding them in `.vue` templates.
6. **Secrets & Sensitive Files:** Never upload, commit, push, or modify sensitive files intended to be kept out of GitHub (for example, `.env` files, `*.pem`/`*.key`, `opencode.json`/`opencode.jsonc`, credentials, or other secret-bearing files). Do not alter `.gitignore` in any way that would stop Git from ignoring sensitive files. Never hardcode secrets in source code (API keys, database passwords, access tokens, or similar credentials); use environment variables or an approved secret-management mechanism instead.

## Project Structure

```text
src/
├── components/
│   ├── AboutBlock.vue        # #about-us (Mission, Vision, Objectives)
│   ├── ActionInfoModal.vue   # Informative BModal for Regístrese / Banca en Línea
│   ├── AppFooter.vue         # #contact (phone, email, Instagram, X, Facebook)
│   ├── AppHeader.vue         # Sticky BNavbar with logo and section links
│   ├── BankLogo.vue          # Reusable SVG institutional logo
│   ├── HeroSection.vue       # Hero CTAs + lower AboutBlock & ServicesBlock
│   └── ServicesBlock.vue     # #services (6 university banking services)
├── data/
│   └── bankContent.js        # Centralized Spanish UI content
├── router/
│   └── index.js              # Vue Router configuration
├── styles/
│   └── main.scss             # Light SASS theme: teal (#085f63) & aqua (#49beb7)
├── views/
│   └── HomeView.vue          # Main landing page view
├── App.vue
└── main.js
```

## Common Commands

```bash
pnpm install   # Install dependencies
pnpm dev       # Start local dev server
pnpm build     # Build production bundle to dist/
pnpm preview   # Preview production build locally
```
