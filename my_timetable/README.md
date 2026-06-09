# 🛡️ LAW-VIC Mission Control v4.0

A high-performance schedule & routine optimization matrix designed for 2026 standards. Built with React 19, TypeScript, Express, Prisma, and SQLite, featuring an ultra-modern glassmorphism aesthetic.

## ✨ Core Protocols

- **Hyper-Performance Dashboard** — Real-time tracking of operational mastery and XP gamification across four strategic domains (Hacking, Finance, Design, Spiritual).
- **Multi-Style Operational Views** — Switch between five distinct visualization protocols:
    - **List View**: High-density tactical list.
    - **Grid View**: Visual card-based overview.
    - **Kanban View**: Dynamic flow between pending and archived missions.
    - **Timeline View**: Chronological vertical deployment map.
    - **Calendar View**: Strategic monthly outlook.
- **Strategic Matrix (Eisenhower)** — Integrated decision matrix for objective prioritization, now synchronized with daily rituals (Habits).
- **Mission-Isolated CRUD** — Dedicated tactical pages for objective initialization and reconfiguration.
- **Habit Forge** — Track daily rituals with streak monitoring and automated synchronization feedback.
- **Intelligence Reports** — Generate high-fidelity landscape timetables and victory logs in PDF format.
- **Global Command Feedback** — Animated toast notification system for real-time status updates and XP awards.
- **Acoustic Environment** — Built-in ambient sound control for focus optimization (Rain, Waves, Forest, Lofi).
- **Visual Spectrum Control** — Named system themes (Royal Purple, Midnight Tech, Solar Gold, Deep Space) with dynamic font scaling.

---

## 🎨 2026 UI/UX Aesthetic

- **Glassmorphism Ultra**: Advanced backdrop blurs, saturation layers, and inner-glow borders.
- **Dynamic Palette**: High-contrast Cyber Cyan, Royal Gold, and Deep Indigo gradients.
- **Framer Motion**: Smooth, spring-based animations for all system transitions.
- **Tactical Micro-interactions**: Hover effects, pulse indicators, and active-state animations.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS 4 |
| **State** | Zustand (Global Store & Pomodoro) |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |
| **PDF Engine** | jsPDF + AutoTable |
| **Backend** | Express 5, Node.js |
| **Database** | SQLite (via Prisma ORM) |

---

## 🚀 Deployment Instructions

### 1. Initialize System

```bash
# Clone the repository
cd my-timetable

# Install root dependencies
npm install
```

### 2. Configure Intelligence Database

```bash
cd server
npm install

# Initialize Prisma and apply latest migrations
npx prisma generate
npx prisma migrate dev
```

### 3. Deploy Mission Control

Open two terminals:

**Terminal 1 — Backend Core:**
```bash
cd server
npm run dev
```

**Terminal 2 — Tactical Interface:**
```bash
cd client
npm run dev
```

- System access: **http://localhost:5173**
- Core API: **http://localhost:3001**

---

## 📁 Intelligence Structure

```
my-timetable/
├── client/                    # Tactical Interface
│   ├── src/
│   │   ├── components/       # Reusable UI protocols
│   │   │   ├── views/        # Multi-style view components
│   │   │   └── layout/       # Core layout & providers
│   │   ├── pages/            # Primary operational hubs
│   │   ├── store/            # State management (Zustand)
│   │   ├── utils/            # Intelligence processing (PDF, etc)
│   │   └── App.tsx           # System entry point
├── server/                    # Backend Core
│   ├── src/
│   │   ├── controllers/      # Directive handlers
│   │   └── index.ts          # Core service entry
│   └── prisma/               # Schema and migrations
```

---

## 📄 License

CONFIDENTIAL // LAW-VIC OPERATIONAL STANDARDS
