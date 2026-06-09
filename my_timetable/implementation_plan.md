# 📋 LAW-VIC Mission Control Feature Implementation Plan

We will implement all requested features and resolve the responsiveness issues in a clean, phased approach. Here is the blueprint.

---

## 🛠 Features to Implement

```mermaid
mindmap
  root((LAW-VIC Features))
    UI & Navigation
      Subtext Update
      Animated Days Swipedown
      Header More Menu Dropdown
      Toast Notification System
      Search & Filters
    Task Views
      List View
      Kanban View
      Grid View
      Timeline View
      Calendar View
    Gamification & Routines
      Pomodoro Start & Stop SFX
      Eisenhower Habits & Routines
      Rotating Quotes on every page
    CRUD flow
      Standalone CRUD pages
      Link results back
    Document Export
      Excel-style Landscape Timetable PDF
      Completed Tasks List PDF
    System Settings
      Font Size Slider
      Theme Palette with names
```

---

## 1. Core Changes

### 💬 System Subtext & Branding
We will replace the description `"Strategic Multi-Domain Excellence System"` under **LAW-VIC MISSION CONTROL** with:
> *"Hyper-Performance Schedule & Routine Optimization Matrix"*

### 📅 Days of the Week Swipe Down
We will refactor the days component in the `Dashboard` so that:
- It shows a single `"Select Day"` or `"Days"` trigger button.
- Clicking the button triggers a sliding down animation using Framer Motion to expand the full Monday-Sunday buttons.

### 🔊 Pomodoro Audio Sound
- Play an active start sound effect (`2568-preview.mp3`) when the timer is initiated.
- Play a terminal stop sound effect (`2571-preview.mp3`) when the timer is paused, reset, or completes a focus/break session.

### 📝 Floating & Rotating Quotes
- Integrate the motivational quotes directly into the layouts so they appear on *every single page* (e.g. AddTaskPage, Eisenhower Matrix, etc.).
- Add an automatic rotation trigger: the quote rotates when the page is refreshed or when actions occur (e.g. task toggle, habit mark, win save).
- Update the quote library to ensure prominent financial quotes (Kiyosaki, Trump), spiritual scriptures (Bible), and hacking statements (Occupytheweb, Mitnick) are loaded.

---

## 2. Navigation & CRUD Flow Separation

To prevent visual clutter, we will implement a "More Options" menu in the header and structure CRUD operations onto standalone pages.

### 📱 "More Options" (Three-Dots Menu)
We will add a vertical three-dots icon (`MoreVertical`) at the top right of the application:
- Clicking it opens a dropdown panel containing:
  - **View Selector**: Choose between List, Kanban, Grid, Timeline, and Calendar views.
  - **Navigation**: Link directly to Completed Tasks, Pending Tasks, Add Task, Settings, Eisenhower Matrix, and Weekly Analytics.
  - **Actions**: Trigger Landscape Timetable PDF and Completed Tasks PDF downloads.

### 📁 Isolated CRUD Pages
- We will route adding, editing, and deleting completely away from inline modal elements to dedicated, isolated pages:
  - **Add Page**: `/tasks/add`
  - **Edit/Delete Page**: `/tasks/edit/:id`
- This ensures clean navigation where the user finishes an action and is redirected to a results page (`/` or specific status views).
- The add/edit forms will be hidden from the dashboard and accessed only via the header menu/dots or redirect buttons.

---

## 3. Multi-Style Task Views

We will introduce a view selector inside the dashboard. The user will be able to switch between the following view styles, each represented by a specific icon:

| View Mode | Icon | Description |
|-----------|------|-------------|
| **List View** | `List` | A clean list of tasks with checkbox toggles and action buttons. |
| **Kanban View** | `Columns` | Tasks organized into columns (Pending vs Completed, or Eisenhower quadrants). |
| **Grid View** | `Grid` | Cards displayed in a multi-column grid, adapting dynamically to the viewport. |
| **Timeline View** | `Clock` | A chronological vertical timeline showing the day's tasks ordered by hour. |
| **Calendar View** | `Calendar` | A monthly/weekly calendar overlay mapping task blocks to days. |

---

## 4. Advanced Routines & PDF Export

### 🎯 Eisenhower Routines
- Add habits (daily routines) directly to the **Eisenhower Matrix** page so the user can prioritize daily rituals (Q1-Q4) along with standard tasks.

### 📊 Excel-Style Timetable PDF
We will rewrite `pdfGenerator.ts` to output a clean landscape spreadsheet-like table:
- **Columns (Horizontal)**: Time slots (e.g. 08:30 AM, 10:00 AM, 01:00 PM).
- **Rows (Vertical)**: Monday to Sunday.
- Courses will be placed in the cells corresponding to their scheduled day and time, creating a classic school/operational timetable sheet.

### 📄 Completed Tasks Report PDF
- Generate a summary sheet listing all completed tasks, completion times, categories, and earned XP.

---

## 5. UI Polishing & Settings

### ⚙️ Settings Sidebar & Slide-over
We will expand the Settings panel:
- **Font Size Slider**: Dynamically adjusts the font size of the application.
- **Theme Palette**: Choose from distinct, named color themes:
  - *Royal Purple* (default)
  - *Solar Gold* (amber)
  - *Midnight Tech* (blue/cyan)
  - *Deep Indigo* (purple-blue)
- **Ambient sound toggle**: Options to enable ambient focus audio.

### 🔔 Toast Notifications
- We will add a global Toast notifications system. When a task is added, updated, deleted, or a habit is checked off, a slide-in message pops up indicating the status (e.g. `"+15 Hacking XP Awarded!"`).

### 📱 Full Mobile Responsiveness
We will fix all layout constraints:
- Sidebar will slide out fully or turn into a mobile drawer.
- Eisenhower quadrants will stack into 1 column on mobile viewports.
- The Weekly Overview and Calendar views will scroll horizontally on small screens to prevent clipping.

---

## 📅 Implementation Roadmap

1. **Phase 1: Foundation & Audio**
   - Implement Toast Notification Context.
   - Refactor Pomodoro store audio logic to play start/stop triggers.
   - Add rotating quotes component to page layout wrapper.
2. **Phase 2: Page Layout & "More Options" Menu**
   - Add the vertical three-dots dropdown at the top right of the navigation header.
   - Re-route page views (Completed, Pending, Add, Edit, Settings) and PDF downloads to this menu.
   - Implement the swipedown "Days" button animation using Framer Motion.
3. **Phase 3: Multi-Style Task Views & Calendar**
   - Create List, Kanban, Grid, and Timeline view components.
   - Build a custom month Calendar grid view page.
   - Connect view states to the More dropdown menu selector.
4. **Phase 4: Eisenhower Routines & Settings Page**
   - Update Eisenhower Matrix to display both tasks and habits.
   - Implement the Settings Sidebar with Font Size Slider, Color Palette themes, and sound toggles.
5. **Phase 5: Custom PDF Generators**
   - Update `pdfGenerator.ts` for landscape Excel-style timetable grid.
   - Build completed tasks PDF downloader.
6. **Phase 6: Mobile Responsiveness Audit**
   - Apply media queries and responsive classes to all cards, grids, views, and navigation menus.
