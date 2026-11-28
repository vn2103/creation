# Vinit Bagde · Engineering portfolio

A React and Vite portfolio with a monochrome entrance, a forest-green editorial homepage, engineering case studies, an experiment archive, a technical journal, and interactive electronics calculators.

## Local development

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

The frontend needs no backend or credentials. The contact form validates fields and creates a link to a draft in the visitor’s email app.

## Structure

- `src/App.jsx` defines the entry, homepage, and lazy-loaded internal routes.
- `src/ui.jsx`, `src/global.css`, and `src/opening.module.css` contain the shared layout, navigation, motion, and design.
- `src/content.js` holds the profile, project and experiment records, experience, certifications, journal records, and services.
- `src/calculations.js` contains the calculator formulas and input validation. `src/Playground.jsx` renders the interactive tools.
- `public/images` contains local WebP assets. The opening and home portraits use anonymous placeholder artwork and the industrial project cover is illustrative.

## Update content and assets

1. Replace `public/images/portraits/intro-portrait.webp` and `home-portrait.webp` with an approved horizontal monochrome photograph and a vertical portrait. Update the corresponding alt text and placeholder caption in `Portrait` in `src/ui.jsx`.
2. Add owned project and experiment images under `public/images/`. Use each record’s `image` and `imageAlt` fields and remove the `illustrative` flag for actual project images. Add verified content through `date`, `updated`, `implementation`, `contribution`, `results`, `observations`, `gallery`, and `resources` as available. Related project slugs go in `related`.
3. To publish a journal article, add a unique `slug`, `title`, `category`, `description`, ISO `date`, Markdown `body`, optional `author` and `image`, and set `published: true`. The renderer supports fenced code, images, inline/display math, and a linked contents list for level-two headings.
4. Add approved certificate files locally and set `document`, optional `thumbnail`, and optional `credential` on the relevant certification. Add the department recognition record once verified.
5. Place the approved résumé at `public/documents/Vinit_Bagde_Resume.pdf` and set `profile.resume` to `/documents/Vinit_Bagde_Resume.pdf`. Review the document for private details before publishing. Add personal sections with entries containing `title`, `text`, and optional `image` and `imageAlt` in `profile.personal`.
6. Set `servicesAvailable` to control whether service enquiry links appear.

## Deploy

Set `VITE_SITE_URL` to the public HTTPS origin and run `npm run build`. Publish the `dist/` directory. The build writes an origin-aware sitemap and robots policy. Builds without a configured site URL discourage indexing.

Netlify and Vercel fallback configuration is included. On other static hosts, serve existing files directly and fall back to `index.html` for routes such as `/work/industrial-io-mirroring`. The React app presents its own 404 page for unknown paths.
