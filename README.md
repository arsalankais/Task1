# Arsalan Kais — Personal Portfolio

Minimalist personal profile website built with React 19, Vite, TypeScript, and Tailwind CSS v4. Features a Jet Black & Platinum Light/Dark theme with `localStorage` persistence, responsive navigation, smooth scroll-triggered animations, and direct links to Gmail, GitHub, and LinkedIn.

## Sections

- **Home** — Introduction, primary actions, and social icon links
- **About Me** — Overview and education details
- **My Skills** — Categorized frontend, backend, database, and tooling skills
- **Contact** — Direct Gmail compose link, one-click copy email button, GitHub, and LinkedIn

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
```

The production output is generated in `dist/`.

## Deploy on Netlify

1. Push this repository to GitHub.
2. Open Netlify and select **Add new site → Import an existing project**.
3. Choose the GitHub repository.
4. Netlify automatically detects `netlify.toml` (`Build command: npm run build`, `Publish directory: dist`).
5. Click **Deploy site**.
