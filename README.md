# K8s Visual Explorer

An interactive 2D animated web app that teaches Kubernetes concepts through a **Harbor City** metaphor. Each K8s component maps to a city element — clusters are cities, nodes are docks, pods are shipping containers, and so on.

**Live demo:** [ranjithprabhuk.github.io/k8s-visual-explorer](https://ranjithprabhuk.github.io/k8s-visual-explorer/)

## Features

- **13 chapters** covering the full Kubernetes landscape — from core fundamentals to multi-cluster federation
- **100+ interactive concepts** with step-by-step animations, YAML examples, and Harbor City metaphors
- **Animated visualizations** for every concept using motion/react (Framer Motion)
- **Progress tracking** persisted in localStorage via Zustand
- **Search overlay** (Ctrl+K) to quickly find chapters and concepts
- **Responsive layout** with collapsible sidebar navigation

## Chapters

| # | Title | Topic | Concepts |
|---|-------|-------|----------|
| 1 | The City Overview | Core Fundamentals | 8 |
| 2 | City Hall | Control Plane | 6 |
| 3 | The Docks | Node Components | 7 |
| 4 | Shipping Operations | Workloads | 10 |
| 5 | Road Network | Networking | 11 |
| 6 | Warehouses | Storage | 10 |
| 7 | City Security | Configuration & Security | 8 |
| 8 | Scaling & Updates | Scaling & Updates | 10 |
| 9 | Dock Assignment | Scheduling | 8 |
| 10 | Observatory Tower | Observability | 8 |
| 11 | Advanced Workshops | Extensions | 7 |
| 12 | City Expansion | Ecosystem & Tools | 7 |
| 13 | Sister Cities | Multi-Cluster & Beyond | 6 |

## Tech Stack

- **React 18** + **TypeScript** with Vite 5
- **Tailwind CSS 3** with custom Harbor City theme
- **motion** (Framer Motion) for all concept animations
- **Zustand** with persist middleware for progress/settings
- **React Router 6** with HashRouter for GitHub Pages
- **Lucide React** for icons
- **react-syntax-highlighter** for YAML code blocks
- **PixiJS 7** + @pixi/react for optional canvas scenes

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Type-check
npm run type-check

# Production build
npm run build
```

## Project Structure

```
src/
├── chapters/           # Per-chapter overview pages + animations
│   ├── ch1-core/
│   │   ├── index.tsx           # Chapter overview page
│   │   └── animations/         # Animation components
│   │       ├── ClusterAnimation.tsx
│   │       └── index.ts        # Barrel export
│   ├── ch2-control-plane/
│   └── ...                     # ch3 through ch13
├── components/
│   ├── concept/        # ConceptView template
│   ├── layout/         # AppShell, TopNav, Sidebar
│   ├── shared/         # ErrorBoundary
│   └── ui/             # Button, Card, Badge, CodeBlock, etc.
├── data/
│   ├── chapters.ts     # 13 chapter definitions
│   └── concepts/       # Per-chapter concept data
├── pages/              # Route pages (WorldMap, Chapter, Concept, 404)
├── scenes/             # PixiJS scenes (WorldMap canvas)
├── store/              # Zustand stores (progress, navigation, settings)
├── styles/             # Global CSS + Tailwind
└── types/              # TypeScript interfaces
```

## Deployment

The project deploys to GitHub Pages via GitHub Actions on every push to `main`. The workflow runs type-checking and builds before deploying.

## License

MIT
