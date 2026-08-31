# Sahil Shaikh — Portfolio

An advanced, dark/futuristic React portfolio built with **React 18 + Vite + Tailwind CSS**.
No heavy animation libraries required — all motion (typewriter hero, scroll reveals,
tilt cards, glowing network diagram, cursor glow) is hand-built with the IntersectionObserver
API, requestAnimationFrame, and CSS keyframes, so it's lightweight and fast.

## ✨ Features

- **Terminal-style hero** with a typewriter boot sequence and an animated SVG diagram of
  your full-stack architecture (Client → API → Database/Auth/Deploy) with flowing data pulses
- **Scroll-spy navigation** with terminal path-style links (`~/about`, `~/projects`, ...)
- **Scroll-reveal animations** on every section via a reusable `<Reveal>` component
- **Interactive project cards** with mouse-tracked tilt + glow
- **Vertical timeline** for work experience
- **Mailto-based contact form** — no backend required, works out of the box
- Fully responsive, keyboard-accessible (visible focus states), and respects
  `prefers-reduced-motion`

## 🚀 Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

## 🛠 Customizing your content

Everything text-based (name, bio, skills, experience, projects, blog posts, contact info)
lives in **one file**: `src/data/portfolio.js`. Edit that file and the whole site updates —
no need to touch components.

- `profile` — name, tagline, bio, contact links
- `skills` — grouped skill chips
- `experience` — timeline entries
- `education` — education list
- `projects` — project cards (set `github` / `live` to a URL once deployed — they currently
  show "coming soon" because they're `null`)
- `blogPosts` — currently empty (shows a designed empty state); add objects like
  `{ title, excerpt, date, url }` to populate the blog grid

## 🎨 Customizing the look

Design tokens (colors, fonts, glow shadows, animation keyframes) are centralized in
`tailwind.config.js`:

- `colors.signal` (blue), `colors.plasma` (magenta), `colors.mint` (teal-green) — the three
  accent colors used for glows throughout the site
- `colors.void` / `colors.panel` — background layers
- `fontFamily.display` (Space Grotesk), `fontFamily.mono` (JetBrains Mono, used for
  terminal/eyebrow text), `fontFamily.body` (Inter)

## 📦 Deploying

This is a static Vite build — deploy the `dist/` folder to any static host:

- **Vercel**: `vercel` (auto-detects Vite)
- **Netlify**: drag-and-drop `dist/` or connect the repo (build command `npm run build`,
  publish directory `dist`)
- **GitHub Pages**: run `npm run build`, push `dist/` to a `gh-pages` branch (or use the
  `gh-pages` npm package)

## 📁 Project structure

```
src/
  components/     # All UI sections (Hero, About, Skills, Experience, Projects, Blog, Contact...)
  data/
    portfolio.js  # ← All your editable content lives here
  hooks/
    useReveal.js       # IntersectionObserver-based scroll reveal
    useTypewriter.js   # Terminal typing effect
  App.jsx
  main.jsx
  index.css
```

Built for Sahil Shaikh — Full-Stack Developer.
