# Worcspace — GitHub Connector Frontend

A modern, production-grade dashboard UI for the **Worcspace** platform — an AI orchestration workspace that manages agents, knowledge bases, models, and integrations. Built with React, TypeScript, and Tailwind CSS using the shadcn/ui component library.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/License-Private-red)

---

## 📸 Screenshots

### Knowledge Base — Grid View
![Knowledge Base Grid View](public/image.png)

### Create New Knowledge Base — Drawer
![Create Knowledge Base Drawer](public/image1.png)

---

## ✨ Features

- **Dashboard Layout** — Persistent sidebar navigation with a top bar featuring workspace selector, global search (⌘K), and user profile
- **Knowledge Base Management** — Browse, search, and create knowledge bases with vector store and LLM embedding model configuration
- **Create Knowledge Base Drawer** — Slide-out panel for creating new knowledge bases with form validation
- **Paginated Grid View** — Card-based grid layout with pagination controls and configurable rows-per-page
- **Reusable UI Components** — Full shadcn/ui component library (30+ components) including Button, Input, Select, Sheet, Dialog, and more
- **Responsive Design** — Fully responsive across desktop, tablet, and mobile viewports
- **Dark Mode Ready** — HSL-based CSS custom properties with dark mode class toggle support

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 + TypeScript |
| **Routing** | React Router DOM v6 |
| **Styling** | Tailwind CSS 3.4 + tailwindcss-animate |
| **UI Components** | shadcn/ui (Radix UI primitives) |
| **Forms** | React Hook Form + Zod validation |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Build Tool** | Create React App + CRACO (for path alias support) |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── knowledge/                # Knowledge Base feature components
│   │   ├── CreateKnowledgeBaseDrawer.tsx
│   │   └── KnowledgeBaseCard.tsx
│   ├── layout/                   # App shell & navigation
│   │   ├── DashboardLayout.tsx   # Root layout with sidebar + topbar
│   │   ├── Sidebar.tsx           # Left navigation sidebar
│   │   └── TopBar.tsx            # Top navigation bar
│   └── ui/                       # shadcn/ui component library
│       ├── button.tsx
│       ├── input.tsx
│       ├── select.tsx
│       ├── sheet.tsx
│       └── ... (30+ components)
├── lib/
│   └── utils.ts                  # cn() utility (clsx + tailwind-merge)
├── pages/
│   ├── KnowledgeBasePage.tsx     # Knowledge Base listing page
│   └── PlaceholderPage.tsx       # Placeholder for unbuilt pages
├── App.tsx                       # Root component with routing
├── index.tsx                     # Entry point
└── index.css                     # Global styles & CSS custom properties
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 16
- **npm** ≥ 8

### Installation

```bash
# Clone the repository
git clone https://github.com/kumarsantosh3914/worcspace.git
cd worcspace

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app. The page will hot-reload on file changes.

### Production Build

```bash
# Create an optimized production build
npm run build
```

The build output is written to the `build/` directory, ready for deployment.

### Testing

```bash
# Run tests in interactive watch mode
npm test
```

---

## 🧩 Navigation Pages

The sidebar organizes navigation into three sections:

| Section | Pages |
|---|---|
| **My Projects** | Agents, AI Models, Library |
| **Orchestrator** | Published, Machines, Queues, Triggers, Jobs, Executions, Vault, Knowledge Base, Key Store |
| **Admin** | Tenant, Integrations |

> **Note:** Currently, only the **Knowledge Base** page is fully implemented. All other pages render a placeholder component.

---

## 🎨 Theming

The app uses HSL-based CSS custom properties for theming, defined in `src/index.css`. Key design tokens include:

```css
--background       /* Page background */
--foreground       /* Primary text */
--primary          /* Brand color (purple) */
--sidebar          /* Sidebar background */
--nav-dark         /* Top bar background */
--border           /* Border color */
--muted-foreground /* Secondary text */
```

To toggle dark mode, add the `dark` class to the `<html>` element. All color tokens automatically switch via the `:root.dark` selector.

---

## 🔧 Configuration

### Path Aliases

The `@/` path alias maps to `src/` and is configured in three places:

| File | Purpose |
|---|---|
| `tsconfig.json` | TypeScript module resolution |
| `craco.config.js` | Webpack alias (via CRACO) |
| `craco.config.js` | Jest module name mapping |

### Tailwind CSS

Custom theme extensions are defined in `tailwind.config.js`, including:
- Custom color palette using CSS custom properties
- Custom border-radius scale
- Accordion open/close animations
- `tailwindcss-animate` plugin for transition utilities
