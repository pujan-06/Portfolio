# Personal portfolio

A responsive portfolio website built with React, TypeScript, and Vite. Personal details live in one file so the starter can be adapted without digging through the UI.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Personalize before publishing

1. Update `src/data/portfolio.ts` with your name, headline, biography, skills, experience, education, and achievements.
2. Replace the sample project names, copy, technology lists, and image paths with your own work. Add GitHub and live-demo URLs where available; empty URLs are intentionally not rendered as broken links.
3. Add your real profile photo at `public/images/portrait-placeholder.svg` (or change `profileImage` to point to another local image).
4. Set your email address and, if desired, a Formspree-compatible form endpoint in `src/data/portfolio.ts`. The form submits to a configured endpoint; without one it opens a prefilled email in the visitor's mail app when an email is configured. It reports a clear setup message until either option is ready.
5. Replace `yourdomain.com` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with your custom domain.
6. Replace the starter favicon and social-preview image with your own brand assets.

## Build and preview

```bash
npm run build
npm run preview
```

The optimized static site is written to `dist/`.

## Deploy

**Vercel:** Import the project, use `npm run build` as the build command, and `dist` as the output directory. Vite is detected automatically.

**Netlify:** Import the project and use the included `netlify.toml` build and publish settings. HTTPS is provisioned automatically after attaching a custom domain.

Both platforms support custom domains and automatic HTTPS. Update the domain-related metadata and sitemap above after configuring the domain in your hosting dashboard.

## Contact form

Set `formEndpoint` to the form endpoint from your chosen Formspree-compatible service for direct submissions. The form does not pretend that an unconfigured submission succeeded. Alternatively, set `email` to enable the visitor's default email application as a fallback.
