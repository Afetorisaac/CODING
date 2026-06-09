# LAW-VIC MISSION CONTROL: Full-Stack Migration Documentation

This document outlines the Secure Software Development Life Cycle (SSDLC) for the migration of the LAW-VIC MISSION CONTROL application from a static PWA to a dynamic full-stack system.
## 1. Requirements & Analysis Phase
*   **Goal:** Move from static `localStorage` to dynamic database storage, implement full CRUD, integrate gamification (XP), and enable multi-device synchronization.
*   **Decisions:**
    *   **Frontend:** React + TypeScript (Vite + Tailwind CSS).
    *   **Backend:** Node.js + Express + Prisma (ORM).
    *   **Database:** SQLite.
    *   **PWA:** `vite-plugin-pwa` for offline capabilities.

## 2. System Functionality
The LAW-VIC MISSION CONTROL system provides the following core features:

### Frontend Capabilities
*   **Dynamic Dashboard:** Real-time visualization of the schedule, categorized by Hacking, Finance, Design, and Spiritual domains.
*   **Interactive Schedule:** Users can toggle task completion status, which immediately updates the backend database.
*   **Task Management:** Full CRUD (Create, Read, Update, Delete) capability via a modal interface.
*   **Gamification (XP Tracking):** Automatically awards Experience Points (XP) based on task completion and energy level, visualized in real-time.
*   **Accomplishment Journal:** A persistent archive for documenting breakthroughs, stored in the database.
*   **Pomodoro Timer:** Integrated focus session timer that tracks work/break intervals, with custom configuration support.
*   **Visualizations:** Weekly productivity reports powered by `chart.js` to track completion rates over time.

### Backend Capabilities
*   **RESTful API:** Exposes endpoints for managing tasks, users, XP, and journal entries.
*   **Data Persistence:** Uses SQLite for reliable data storage.
*   **Type Safety:** End-to-end type safety between frontend and backend via shared TypeScript types and Prisma ORM.

## 3. Design Phase
*   **Architecture:** Client/Server separation.
...
*   **Data Model:** 
    *   `User`: XP tracking per category (Hacking, Finance, Design, Spiritual).
    *   `Task`: Schedule items with completion status.
    *   `Win`: Accomplishment journal entries.
    *   `Settings`: User configurations.
*   **Theming:** Preserved the original "Purple & Gold" glassmorphism aesthetic using Tailwind CSS 4.

## 3. Implementation Phase (Development Log)

### Initial Setup & Backup
```bash
# Back up legacy files
mkdir -p legacy && mv *.html *.js *.json *.pdf *.tar.gz *.jpg legacy/ 2>/dev/null || true

# Initialize Server
mkdir -p server && cd server && npm init -y
npm install express cors dotenv @prisma/client zod helmet
npm install -D typescript ts-node-dev @types/express @types/cors @types/node prisma
npx tsc --init
npx prisma init --datasource-provider sqlite

# Initialize Client
cd .. && npm create vite@latest client -- --template react-ts
cd client && npm install lucide-react framer-motion axios zustand chart.js react-chartjs-2
npm install -D tailwindcss postcss autoprefixer
```

### Database Development
```bash
# Configure Prisma for SQLite
# Updated schema.prisma to remove URL from datasource, moved URL to .env
# Set 'type' to 'module' in package.json
# Installed prisma adapter for better-sqlite3
cd server && npm install better-sqlite3
npm install -D @types/better-sqlite3 @prisma/adapter-better-sqlite3
npx prisma migrate dev --name init
# Seeding the database
npx tsx prisma/seed.ts
```

### Frontend Development
```bash
# Installed PWA plugin
cd client && npm install vite-plugin-pwa --save-dev
# Added Tailwind Vite plugin
npm install @tailwindcss/vite
```

## 4. Testing & Validation Phase
*   **Unit/Integration:** Verified API endpoint functionality using server logs.
*   **Functional:**
    *   Verified CRUD operations (Add task, toggle completion, delete task).
    *   Verified XP calculation and UI updates.
    *   Verified Pomodoro timer and notification logic.
*   **Vite/Build Check:** Resolved module resolution errors (`SyntaxError: export named Win`) by enforcing `import type` and fixing export patterns in `types/index.ts`.

## 5. Deployment & Maintenance Phase
*   **Current Status:** Running locally via concurrent `npm run dev` processes for both client and server.
*   **Maintenance:** Future updates can be deployed by running `npx prisma migrate deploy` followed by a production build.
*   **Security:**
    *   `helmet` middleware added to the Express server to set secure HTTP headers.
    *   `cors` configured to restrict API access.

---

## Architectural Overview
*   **Client (`/client`):** Handles UI rendering, global state (Zustand), and interaction logic.
*   **Server (`/server`):** Handles API requests, business logic (XP rewards), and database abstraction (Prisma).
*   **Data (`/server/dev.db`):** SQLite persistence layer.

## Security Notes
*   **Secrets:** API keys or environment variables should be stored in `.env` files (excluded from version control).
*   **Dependencies:** Regularly run `npm audit` to identify and mitigate vulnerabilities in project dependencies.
