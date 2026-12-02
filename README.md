# Saúl — Portfolio

Personal portfolio of **Saúl**, Full-Stack Developer & AI Automation Engineer. It presents selected projects, experience and engineering approach in a formal, minimal dark interface, available in English and Spanish, with an optional interactive 3D workspace.

## Highlights

- **Light and dark themes.** A toggle in the navbar switches between a midnight-slate dark theme (the default) and a crisp light one. The choice is remembered and applied before first paint, so there is no flash. The 3D scene always stays dark.
- **Bilingual, instantly.** English by default with an EN / ES toggle. Both languages live in typed dictionaries, so a missing translation fails the build.
- **Two ways to browse.** A standard, accessible page, and a 3D gallery with the projects floating in a semicircle, an AI-workflow node cluster, four camera presets (overview, projects, AI pipeline, contact), click-to-focus on any panel and constrained orbit controls.
- **3D stays out of the way.** The scene is loaded on demand with `React.lazy`; the initial bundle does not include Three.js. If WebGL is unavailable or the scene fails to load, visitors get a clear message and a way back to the standard page.
- **Accessible by default.** Semantic landmarks, skip link, visible focus states, labelled controls, links that announce they open a new tab, and reduced-motion support in the 3D scene.
- **Responsive.** The 2D page adapts from 320 px upwards. The 3D scene works on small screens, but its text is designed for desktop.

## Tech stack

| Area | Tools |
|---|---|
| UI | React 19, TypeScript |
| Build | Vite, Oxlint |
| Styling | Tailwind CSS v4 |
| State | Zustand (language, theme, 2D/3D mode, active camera) |
| 3D | three, @react-three/fiber, @react-three/drei |
| Icons | lucide-react |

## Getting started

Requires a current Node.js LTS release.

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build for production
npm run preview   # serve the production build locally
npm run lint      # run Oxlint
```

## Project structure

```
src/
├── App.tsx                    # 2D page (hero, experience, education, projects), theme toggle, 3D loading/error states
├── components/                # Shared UI: language toggle, error boundary, styles
├── features/world-3d/         # Lazy-loaded 3D scene
│   ├── WorkspaceScene.tsx     # Canvas, studio lighting, floor grid and scene layout
│   ├── CameraRig.tsx          # Camera presets: animates only when asked, never fights orbit controls
│   ├── GlassPanel.tsx         # Glass HTML panel on a thin metallic frame, with hover and click
│   ├── Panels.tsx             # Content of the project, hero, workflow and contact panels
│   ├── NodeCluster.tsx        # Interactive 3-node cluster for the AI workflow
│   ├── Hud.tsx                # Top bar and camera preset buttons
│   └── views.ts               # Panel layout and camera framing
├── i18n/content.ts            # All copy, in English and Spanish
└── store/usePortfolioStore.ts # Global UI state
```

## Editing the content

All text, metrics, experience entries and projects live in [`src/i18n/content.ts`](src/i18n/content.ts). Update the `en` and `es` dictionaries together; TypeScript will flag any difference in structure. Both the 2D page and the 3D scene read from the same source.

Some projects are internal or private, so they are shown with a "Private / Internal" badge instead of a repository link.

## Deployment

The build output is a static site in `dist/`, so it can be hosted on any static host (for example GitHub Pages, Vercel or Netlify). If it is served from a sub-path, set `base` in `vite.config.ts`.
