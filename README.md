# Pujan — Portfolio

A responsive personal portfolio built with React, TypeScript, and Vite. Personal content is managed in one place: `src/data/portfolio.ts`.

The supplied education and project categories are included. Internship details, study dates, skill lists, project contributions, technology stacks, achievements, contact information, and profile URLs remain editable placeholders until confirmed. The portfolio uses locally authored SVG illustrations as project-preview placeholders, not AI-generated images or claims of actual project screenshots.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Personalize before publishing

1. Replace the profile image at `public/images/portrait-placeholder.svg` with Pujan's chosen photo and update `profileImage` and `profileImageAlt` in `src/data/portfolio.ts`.
2. Add only verified languages, tools, technologies, study dates, internships, achievements, and project contributions to `src/data/portfolio.ts`. For group work, distinguish Pujan's confirmed contribution from the team's work.
3. Replace project preview illustrations with real screenshots only when available. Add verified technology lists, GitHub repositories, and live-demo URLs; empty links are intentionally omitted.
4. Add Pujan's email in `email` or configure a Formspree-compatible `formEndpoint` in `src/data/portfolio.ts`. Without either, the form displays a setup message instead of claiming delivery.
5. Add Pujan's GitHub and LinkedIn URLs to the `socials` array. Blank profile links are not rendered.
6. Replace `yourdomain.com` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with the custom domain.
7. Replace the favicon and social-preview image with Pujan's preferred brand assets.

## Build and preview

```bash
npm run build
npm run preview
```

The optimized static site is written to `dist/`.

## Deploy

**Vercel:** Use `npm run build` as the build command and `dist` as the output directory.

**Netlify:** Use the included `netlify.toml` build and publish settings.

Both platforms support custom domains and automatic HTTPS. Add the domain in the hosting dashboard, then update the canonical URL, Open Graph URL, sitemap, and robots file.
