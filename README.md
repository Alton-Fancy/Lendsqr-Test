# Lendsqr Frontend Engineering Assessment

A pixel-faithful recreation of the Lendsqr Admin Console built with **React**, **TypeScript**, and **SCSS**.

---

## Pages

### 1. Login (`/`)
Split layout with illustration, email validation, password toggle, auth.

### 2. Users Dashboard (`/dashboard`)
500 mock users in a paginated table. Per-column filter panel, row context menu (View / Blacklist / Activate), configurable page size.

### 3. User Details (`/user/:id`)
Profile card with tier stars, balance, six tabs (General Details implemented). Four detail sections. Blacklist/Activate actions persist to localStorage. Deep-linkable.

---

## Project Structure

```
src/
├── components/
│   ├── Layout/          # Topbar + Sidebar
│   ├── StatCard/        # Metric summary cards
│   ├── UserTable/       # Data table
│   ├── FilterPanel/     # Column filter overlay
│   ├── ContextMenu/     # Row action menu
│   └── Pagination/      # Navigation + page size
├── hooks/useUsers.ts    # All user state logic
├── pages/Login|Users|UserDetails/
├── styles/_variables.scss
├── types/index.ts
├── utils/mockData.ts | storage.ts
└── tests/
```

---

## Getting Started

```bash
npm install
npm run dev
npm test
npm run build
```

---

## Design Decisions

**Mock data in localStorage** — generated once on first load, persisted so status changes survive reloads. One `axios.get` replaces `generateUsers()` for a real API.

**SCSS Modules** — each component owns its styles, shared tokens in `_variables.scss` via `@use`.

**No Redux** — `useUsers.ts` hook handles all state. Props down, no ceremony.

**Vitest** — Vite-native, zero config, identical API to Jest.

---

## Deployment

```bash
npx vercel --prod
```
