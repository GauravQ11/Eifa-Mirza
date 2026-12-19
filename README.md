# Eifa Mirza — Personal Portfolio

A minimalist editorial portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Dark and light themes (defaults to dark mode)
- Editorial typography with Cormorant Garamond and Plus Jakarta Sans
- Canvas-rendered portrait with right-click and drag protection
- Responsive layout across mobile, tablet, and desktop
- Relative asset paths configured for root or subpath static hosting

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

The compiled static site is written to `dist/`.

## Deployment (Cloudflare Pages / GitHub Pages)

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `22` (configured in `.node-version`)

