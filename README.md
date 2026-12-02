# Nguyễn Văn Quốc Lâm — Portfolio

A single-page personal portfolio for a Frontend Developer, built with React,
TypeScript and Vite. The visual direction is light and minimal, with an
interactive multi-agent swarm cursor as the signature detail: a small team of
labelled cursors plans, builds, styles, tests and ships around the real pointer.

## Stack

- React 19 + TypeScript
- Vite
- Plain CSS with design tokens (`src/styles/variables.css`)
- No UI, animation or icon libraries — all components are custom

## Getting started

```bash
npm install
npm run dev
```

Production build and preview:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Project structure

```text
src/
├── components/
│   ├── Footer/
│   ├── Header/
│   ├── ProjectCard/      # Project card + decorative UI previews
│   ├── Reveal/           # Scroll reveal wrapper
│   ├── SectionHeading/
│   ├── SwarmCursor/      # Canvas-based cursor swarm
│   └── Icons.tsx
├── data/                 # Typed, bilingual profile, skills and project content
├── hooks/                # Active section + reveal hooks
├── i18n/                 # English/Vietnamese dictionaries and language context
├── sections/             # Hero, About, Skills, Projects, Education, Contact
├── styles/               # Design tokens and global styles
├── App.tsx
└── main.tsx
```

All personal content lives in `src/data/`, with English and Vietnamese values
side by side. Interface copy lives in `src/i18n/translations.ts`. Update those
files instead of editing copy inside components.

The header language switch updates every visible string — including the canvas
agent labels and build tokens — plus `document.lang`, the page title and social
metadata. The chosen language is saved in `localStorage` under
`portfolio-language`; English is the default.

## Deployment (GitHub Pages)

The Vite config uses `base: "./"`, so the build works from a project site
(`https://<user>.github.io/<repository>/`) without extra path configuration.

1. Push the repository to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` — `.github/workflows/deploy.yml` builds and deploys the site.
4. Add the live URL here once it is available.

## Content still to be provided

- Profile photo (the current monogram is a placeholder)
- SentinelOps technology stack
- TaskFlow technology stack
- Project screenshots (current panels are labelled interface previews)
- CV PDF
- LinkedIn URL
- English proficiency
- Certificate issuer and verification URL
- Final GitHub Pages URL

## Accessibility and motion

- Keyboard navigation, skip link and visible focus states.
- The swarm cursor uses `pointer-events: none` and is disabled for coarse
  pointers. With `prefers-reduced-motion`, it shows three calm agent cursors
  and skips trails, resting pulses, build tokens, click bursts and connective
  lines.
- Every section remains readable and usable with animations disabled.
