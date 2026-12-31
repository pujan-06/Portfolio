# Pujan — Portfolio in Development

A minimalist, full-screen construction experience built with React, TypeScript, and Vite. It uses CSS motion and a hand-coded geometric SVG—no stock or AI-generated imagery and no additional runtime dependencies.

## Run locally

```bash
npm install
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Deploy

**Vercel:** Set the build command to `npm run build` and the output directory to `dist`.

**Netlify:** The included `netlify.toml` already configures the build and publish directory.

Both hosts support HTTPS and custom domains. Replace `yourdomain.com` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` after configuring the domain.

## Motion and accessibility

The entrance, orbital artwork, status pulse, and progress sweep are CSS animations. Cursor parallax is limited to precise-pointer devices and respects `prefers-reduced-motion`.
