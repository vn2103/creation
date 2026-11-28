# Vinit Bagde · Portfolio editing guide

This guide is for editing your local `creation` project in VS Code. Start in `src/content.js` for profile details, projects, education, experience, and services. Open the page component or its stylesheet when you want to change what a page looks like.

## Run the site locally

Open the `creation` folder in VS Code and open its terminal. Node.js 24 LTS is the version used to test this project.

```sh
node -v
npm ci
npm run dev
```

Run `npm ci` when setting up a copy or when the lockfile changes. After that, `npm run dev` is enough. Open the address Vite prints, usually `http://localhost:5173/`. Save files to see changes. Use `Ctrl+C` to stop the server.

These instructions describe the version with the warm palette, animated PCB opening, and four featured projects. If you are missing those features, check whether your local copy includes those updates first.

## Find the right file

| What you want to edit | Where to look |
| --- | --- |
| Bio, contact email, GitHub, LinkedIn, résumé link | `profile` in `src/content.js` |
| Project details, project images, project order | `projects` and `featuredProjects` in `src/content.js` |
| Skills, education, work experience, certificates | `skills`, `education`, `experience`, `certifications` in `src/content.js` |
| Projects currently in progress, personal interests | `current` and `profile.personal` in `src/content.js` |
| Homepage name, tagline, short stats and section headings | `HomeHero` and `Home` in `src/Home.jsx` |
| About, Work, Services, Contact, Résumé and 404 page copy | `src/Pages.jsx` |
| Opening headline, handwritten quotes, PCB graphic, footer | `src/ui.jsx` |
| Opening layout, font sizes, power button and PCB animation | `src/opening.module.css` |
| Main color palette, fonts, spacing, cards and menu design | `src/global.css` |
| Menu links, menu order | `navigation` in `src/content.js`. See `MainLayout` in `src/ui.jsx` for secondary links. |
| Add a new page | `src/Pages.jsx`, `src/content.js`, `scripts/sitemap.mjs` |
| Photos, PDFs and fonts | `public/images/`, `public/documents/`, `public/fonts/` |
| Browser tab icon, title, sharing image and site URL | `public/favicon.svg`, `index.html`, `Meta` in `src/ui.jsx`, `.env.local` |

## Edit your profile or contact details

Open `src/content.js` and find `export const profile = {`. Edit the quoted value of the field you need. Keep the field name, quotes, and comma. The email is used by the footer, the contact page, the résumé page and the enquiry draft. The GitHub and LinkedIn fields update the shared social links.

| Field | What to enter |
| --- | --- |
| `name` | Your name in the profile data |
| `email` | A public inbox, such as `hello@example.com` |
| `github`, `linkedin` | Full profile links beginning with `https://` |
| `introduction` | Your short professional bio |
| `approach` | How you work or what you like to build |
| `resume` | A file path such as `'/documents/Vinit_Bagde_Resume.pdf'`, or `null` to hide the preview and download |
| `personal` | Entries for the optional personal section, or `[]` to hide the section |

Some visible branding is written directly in JSX. For a name change, search all files in VS Code for `Vinit Bagde`, `VINIT BAGDE`, `VINITBAGDE` and `VB`. The homepage headline splits the name around an `<em>` tag, so edit it in `HomeHero`. Check the heading’s `aria-label`, the About heading, the menu, the footer, the metadata and the browser-tab title. To change the city or year, check `Opening` in `src/ui.jsx` and `HomeHero` in `src/Home.jsx`. The shared footer year is generated automatically.

### Education, skills and experience

- **Education.** Edit `degree`, `college`, `period`, `cgpa`, and the list of school qualifications under `education`. The quick stats under “A Little About Me” are separate text in `src/Home.jsx`. Update those too if your college, CGPA, graduation year or interests change. To change the date shown beside “Secondary education,” edit `Education` in the same file.
- **Skills.** Add or edit a row in `skills`. Each row has a title and a description. Example: `['Prototyping', 'PCB bring-up, firmware debugging and sensor integration'],`
- **Experience.** Add rows to `experience` with the organization, role, dates and an array of bullet points. The order of these rows is the display order.

```js
[
  'Organization name',
  'Role title',
  'January 2026 – June 2026',
  [
    'Describe the work you owned.',
    'Add a result you can document.',
  ],
],
```

### Certificates, résumé and personal photos

Create the folders as needed. Anything saved in `public/` is served as a public file, even if you remove its link from a page. Only add documents and photos you are comfortable publishing.

- **Certificate.** Add an object inside `certifications`. Use `title`, `description`, `issuer`, and `date`. Add `document: '/documents/my-certificate.pdf'` for the preview, `thumbnail: '/images/certificates/my-certificate.webp'` for a thumbnail, and `credential: 'https://example.com/verify'` for an optional verification link. Replace the example paths and URL with your actual files and link.
- **Résumé.** Put your PDF in `public/documents/Vinit_Bagde_Resume.pdf`. Set the `resume` field inside `profile` to `'/documents/Vinit_Bagde_Resume.pdf'`. If you replace the file later using the same name, the résumé link continues to work.
- **Personal section.** Add an object to `profile.personal` on the Home and About pages using the format below. Omit `image` and `imageAlt` for a text-only entry.

```js
personal: [
  {
    title: 'What I am learning',
    text: 'Write a short description in your own words.',
    image: '/images/personal/bench.webp',
    imageAlt: 'My electronics workbench',
  },
],
```

## Add or edit a project

1. Open `src/content.js` and find the `projects` array.
2. To edit a project, find its `slug` and update the fields in that object. To add one, paste the example below inside the array, between two existing objects or above the closing `]`.
3. Replace the example text with your project details. Use a unique, lowercase slug with hyphens. This example opens at `/work/temperature-logger`.
4. To feature the project, put it among the first four entries. Both Home and Work use `featuredProjects = projects.slice(0, 4)`. To show six, change `4` to `6` in that line.
5. Save and open the project’s URL. Check the card, the full case study and its links.

```js
{
  slug: 'temperature-logger',
  title: 'Temperature Logger',
  category: 'Embedded Systems',
  status: 'In Development',
  description: 'A microcontroller prototype that logs sensor readings.',
  technologies: ['ESP32', 'I²C', 'Python'],
  image: '/images/projects/temperature-logger.webp',
  imageAlt: 'Temperature logging prototype on a breadboard',
  objective: 'Record and review temperature readings over time.',
  architecture: ['Temperature sensor', 'ESP32', 'Local log file'],
},
```

Put the cover file for this example at `public/images/projects/temperature-logger.webp`. Remove the `image` and `imageAlt` fields if the photo is still pending. The card will show a concept graphic. For a real photo, remove `illustrative: true` if the old entry has it. That flag applies an illustrative tint and label.

| Optional field | Format and behavior |
| --- | --- |
| `status`, `collaborator`, `date` | Short display strings. A collaborator can be omitted. |
| `updated` | An ISO date such as `'2026-11-28'`, shown on the case study and in the in-progress list when applicable. |
| `objective`, `architecture` | An overview string and a list of system steps. The description is used when the objective is missing. |
| `implementation`, `contribution`, `results`, `observations` | Strings that support Markdown. Use a template literal for multi-line text. Each field gets a section when it has content. |
| `gallery` | Objects with `src` and `alt`. Use `type: 'video'` for a video. |
| `resources` | Objects with `label` and `href`. Use full external URLs or public file paths. |
| `related` | An array of other project slugs. Currently only featured projects appear as related links. |

For example, add these fields to an existing project object after adding the relevant files:

```js
implementation: `
- Read the sensor over I²C.
- Write timestamped readings to a local file.
`,
gallery: [
  { src: '/images/projects/temperature-logger-wiring.webp', alt: 'Sensor wiring on a breadboard' },
  { type: 'video', src: '/videos/logger-demo.mp4', alt: 'Temperature logger demo' },
],
resources: [
  { label: 'Wiring notes', href: '/documents/logger-wiring.pdf' },
],
related: ['modular-stm32-board'],
```

A project outside the first four still has a detail URL and appears in the sitemap. The Previous and Next links follow the featured order. Keep an existing slug if you want its shared URL to continue working. If you rename or delete a slug, check `related` and the project slug in each `services` row for references.

### Change what is in progress

In `src/content.js`, `current` currently selects projects by array position. Numbering starts at zero. If you reorder `projects`, review `current` too. You can replace the existing `current` line with a slug-based list so it keeps pointing to the intended projects:

```js
export const current = projects.filter(project =>
  ['industrial-io-mirroring', 'industrial-iot-dashboard'].includes(project.slug),
)
```

This selection follows the order of the main `projects` array.

## Change photos or other files

| Site image | Local file or setting |
| --- | --- |
| Wide photo on the black-and-white opening | Replace `public/images/portraits/intro-portrait.webp` |
| Vertical photo on Home and About | Replace `public/images/portraits/home-portrait.webp` |
| Project card and case-study cover | Save to `public/images/projects/` and set `image` on the project |
| Project photos or video | Add entries to the project’s `gallery` |
| Personal photo | Save to `public/images/personal/` and set `image` in `profile.personal` |

For portraits, keeping the filenames is the simplest option. Export as WebP before replacing a `.webp` file. If you use another extension or change the filename, update `Portrait` in `src/ui.jsx` and the opening image path in `Meta` if that image changed. Update the alternative text in `Portrait` to describe the new photo. Adjust the crop using `object-position` under `.portrait img` in `src/opening.module.css` or `.hero-portrait img, .about-portrait img` in `src/global.css`.

**File paths in code start after `public`.** For example, `public/images/projects/board.webp` becomes `'/images/projects/board.webp'`. Match the file’s case and extension exactly. Check your images at both phone and desktop widths.

## Edit the opening, layout and palette

### Black-and-white opening

- **Headline and labels.** Edit the four `data-line` spans in `Opening` in `src/ui.jsx`. Update the heading’s `aria-label` to match. The city, discipline, logo text, footer caption and **Go to Home** label are in the same component.
- **Handwritten quotes.** Edit `openingNotes` in `src/ui.jsx`. Use a single string per quote and type `\n` where you want a line break. Keep an even number of entries for uninterrupted left/right alternation. `OpeningNote` controls typing speed and the pause between notes. `.annotation`, `.typed` and `.quoteArrow` in `src/opening.module.css` control their appearance.
- **Font and headline size.** Change `.title` in `src/opening.module.css` for the size, and check the mobile rule near the bottom too. The handwritten Kalam font is loaded from `public/fonts/kalam-latin-400.woff2` using `@font-face` in the same stylesheet.
- **PCB traces and power switch.** `boardLayouts` in `src/ui.jsx` describes each SVG board. `traces` contains the paths, `vias` contains the circular pads, and `signalLanes` holds the zero-based indexes of the traces that animate. Start with the brightness or thickness in `.trace`, `.pad` and `.signal` in `src/opening.module.css` before redrawing paths. The switch style is `.powerButton`. The powered selectors use `[data-powered=true]`. Reduced-motion users get a steady glow.
- **Transition into Home.** `Opening` controls timing and navigation. Find `.entry-curtain` in `src/global.css` to change its colors.

### Colors, typography and spacing on the main site

Go to the `:root` block at the top of `src/global.css`. Edit `--ink` for the dark background, `--burgundy` for panels, `--ember` for accents and `--ivory` for text. `--warm-neutral` controls some section backgrounds. If your local copy uses the earlier paste-in palette block, edit that block’s `--charcoal`, `--forest`, `--leaf` and `--pastel` instead. CSS rules near the end of your file can override earlier rules.

- To change the warm glow behind the Home portrait, look for `.hero::before`. For the portrait color, look for `.hero-portrait` and its image blend styles.
- To adjust margins and section spacing across the main pages, change `--gutter` and `--spacing`. For one section, look up its class or JSX component in VS Code first.
- For the Work grid, edit `.archive`. For the homepage cards, edit `.featured`. `Feature` and `Artwork` in `src/ui.jsx` control the card markup and how photos or concept graphics render.
- For font families, use `--display`, `--serif`, `--body`, `--mono` and `--intro`. If adding a different font, load the matching font file or package before referencing it. The currently imported fonts are in `src/main.jsx`.
- Check mobile layouts near the end of the stylesheet. Keep visible focus styles and test your new text colors against their backgrounds.

## Edit pages, navigation and buttons

- **Homepage.** Edit `HomeHero` for the wordmark, year, main name and tagline. In `Home`, change each `<Section label="…" title={…}>` to update its heading. Move the whole section to reorder it. Keep `id="about-preview"` or update the link in `ScrollLink` at the same time.
- **About and Work.** Edit `About` and `Archive` in `src/Pages.jsx` for their headings and introductions. Work has four cards and goes straight from the intro to the grid. Change `featuredProjects` to adjust the list.
- **Services.** Each row in `services` has five values in order: title, description, technologies, deliverable and an existing project slug. Edit `servicesAvailable` to turn enquiry buttons on or off. The Services page’s intro text lives in `Services` in `src/Pages.jsx`.
- **Contact.** Edit `types` to change the dropdown options, and `Contact` to change the labels, hints or form fields. If you add a field, decide whether it is required and include it in the draft body in `submit`. The site prepares a `mailto:` draft. Visitors open and send it from their email app.
- **Footer and menu.** Edit `Footer` and `MainLayout` in `src/ui.jsx` for the menu button, tagline, shared footer and secondary menu links. In `navigation` inside `src/content.js`, drag or move entire `[label, path]` pairs to reorder them. The displayed numbers follow the list automatically.
- **Link destinations.** Use a path such as `/contact` for internal routes and a full HTTPS URL for websites. In JSX, use an existing `<Action to="/contact">Contact me</Action>` pattern for styled internal actions and `<a href="https://example.com">Website</a>` for external links.

### Add a new top-level page

1. Add a component to `src/Pages.jsx`, using an existing simple page as a starting point. Use `Meta` for the title and `PageHead` for the visible heading.
2. Add a route to the `<Routes>` list in that file, for example `<Route path="awards" element={<Awards />} />`. Keep the wildcard `*` entry for the 404 page.
3. If the page should appear in the menu, add `['Awards', '/awards']` to `navigation`.
4. If it should appear in search engines, add `'/awards'` to the static `routes` in `scripts/sitemap.mjs`.
5. Open the URL directly and from the menu. For a new project detail page, add a project record instead of a new route.

Lab, Journal and Playground are currently absent from the menu, homepage and active routes. Some older source records and calculator files are still in the repository.

## Browser icon, search and sharing

- Replace `public/favicon.svg` to change the browser icon. If you use a different filename or file type, update the `rel="icon"` link in `index.html`.
- Edit `<title>` in `index.html` for the initial browser title and `Meta` in `src/ui.jsx` for the titles and descriptions React sets when each page loads.
- Create `.env.local` at the project root and set `VITE_SITE_URL=https://your-domain.example` to your real public origin. Restart Vite after changing it. For a deployed site, set the same variable in your hosting dashboard and redeploy. The build uses it for `dist/sitemap.xml` and `dist/robots.txt` and the app uses it for canonical and Open Graph URLs.
- Change the `og:image` path in `Meta` to use a dedicated sharing image. Some social crawlers read only the initial HTML, so check the link preview on the platform where you plan to share it.

## Check and publish your changes

1. In the dev server, check `/`, `/home`, `/work`, and the specific page you changed. Resize the browser to phone and desktop widths. Open the menu, inspect images and PDFs, and click new links.
2. Run the tests, create a production build, and preview it locally. Open the address printed by the last command.

```sh
npm test
npm run build
npm run preview
```

3. If you publish from GitHub, review your edits before pushing. Stage only the files you intend to publish, including any new assets.

```sh
git status
git diff
git add src/content.js
git commit -m "Update portfolio content"
git push origin main
```

The example stages only `src/content.js`. Add the other changed files and new assets explicitly when needed. The command assumes you are on your local `main` branch. A host connected to GitHub can redeploy from the push.

For **Vercel**, use the Vite preset, the repository root `./`, build command `npm run build` and output directory `dist`. The included `vercel.json` handles direct links like `/work/temperature-logger`. If the GitHub import is still unavailable, run `npx vercel@latest --prod` from `creation` to deploy the local files directly. Select your existing Vercel project if prompted.

For **Netlify** or another static host, publish `dist/` after running the build. Netlify uses the bundled `public/_redirects` rule. On another host, configure it to serve existing assets and fall back to `index.html` for app routes. Edit files in `src/` and `public/` and rebuild each time. Vite regenerates `dist/`.

### Deploy on GitHub Pages

1. Open **Settings → Pages** for the repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**. GitHub must allow Pages for the repository and account plan.
3. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow** and select `main`. Later pushes to `main` trigger it automatically. The successful deploy job displays the site URL.

The workflow builds for the path reported by GitHub Pages, such as `/creation/`, and prepares HTML entry points for the existing pages and project details. Set the deployment source to GitHub Actions so a branch-based Pages build does not try to publish the React source files.

### If an edit does not appear

| Symptom | What to check |
| --- | --- |
| Browser still shows an old version | Save the file and verify you opened the URL from the correct terminal. Refresh the browser. A public site needs a new deployment. |
| Blank page or a Vite error after editing content | Open the terminal or browser console. Check the edited line for a missing comma, quote, bracket or closing tag. |
| New project opens directly but is missing on Work | Move it into the first four positions in `projects`, or intentionally increase the featured count. |
| Image or PDF does not load | Check its actual filename, extension and capitalization. URLs should start with `/images/`, `/documents/` or the relevant public folder, with no `/public` prefix. |
| Home or Work works from the menu but fails after refreshing | Check your host’s fallback rule for React routes. |
| Contact form opens an email draft | This is the current contact flow. Send the draft from the email app. |
