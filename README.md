# Dynamic Portfolio

A modern, responsive portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Wouter.

## Highlights
- Animated hero section with download-ready resume link
- Skills, experience, education, projects, and contact sections
- Dark and light theme support
- Responsive layouts for desktop and mobile

## Requirements
- Node.js 20+
- pnpm 9+

## Install
```bash
pnpm install
```

## Run the portfolio
```bash
pnpm --filter @workspace/portfolio dev
```

## Build
```bash
pnpm run build
```

## Package notes
The portfolio app uses the dependencies listed in `artifacts/portfolio/package.json`, including:
- `react`
- `react-dom`
- `vite`
- `framer-motion`
- `lucide-react`
- `react-icons`
- `wouter`
- `next-themes`
- `@tanstack/react-query`

## Assets
- Resume PDF: `artifacts/portfolio/public/Ammad-u-din-MERN-Stack-CV.pdf`
- Profile illustration: `artifacts/portfolio/public/profile-portrait.jpg`

Replace those assets if you want to swap in a different resume or portrait later.
