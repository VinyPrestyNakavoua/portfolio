# Portfolio — Viny Presty NAKAVOUA

A modern, professional portfolio website built with **React**, **Tailwind CSS**, and **Vite**, inspired by [brittanychiang.com](https://brittanychiang.com).

## Features

- Dark theme with mint green accent (`#64ffda`)
- Fixed left sidebar with navigation and social links (desktop)
- Scrollable main content area with smooth section transitions
- Active section highlighting via `IntersectionObserver`
- Subtle scroll animations powered by Framer Motion
- Fully responsive layout (mobile + desktop)
- Centralized bilingual content in `src/data/data.js` (EN) and `src/data/data.fr.js` (FR)
- EN/FR language switcher in the sidebar (no page reload)

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Layout.jsx
│   │   ├── Projects.jsx
│   │   └── Sidebar.jsx
│   ├── data/
│   │   ├── data.js          # English content
│   │   ├── data.fr.js       # French content
│   │   └── index.js         # getData(lang) helper
│   ├── hooks/
│   │   └── useActiveSection.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vercel.json
├── vite.config.js
└── package.json
```

## Deploy on Vercel

1. Push the repository to GitHub
2. Import the project on [Vercel](https://vercel.com)
3. Vercel auto-detects Vite — no extra configuration needed
4. Deploy

The included `vercel.json` handles SPA routing.

## Customization

All personal information, experience, projects, education, and skills are defined in `src/data/data.js` (English) and `src/data/data.fr.js` (French). Update those files to modify portfolio content without touching component logic. The active language is managed with `useState` in `Layout.jsx`.

## License

MIT
