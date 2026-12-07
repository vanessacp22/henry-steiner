# Henry Steiner — Portfolio

A modern, responsive, fully static portfolio for **Henry Steiner**, a television
and news producer transitioning into sports media and production.

Built with React + Vite + TypeScript (strict), Tailwind CSS v4, Motion for React
and Lucide icons. Deployable for free on GitHub Pages.

> **Content status:** All projects, bios, credits, contact details, images and
> links in this repository are **clearly marked placeholders**. Nothing here is a
> verified professional claim. Replace the placeholder content before publishing.

---

## Tech stack

| Concern        | Choice                                   |
| -------------- | ---------------------------------------- |
| Framework      | React 18                                 |
| Build tool     | Vite 6                                    |
| Language       | TypeScript (strict mode)                 |
| Styling        | Tailwind CSS v4 (CSS-first `@theme`)     |
| Animation      | Motion for React (`motion/react`)        |
| Icons          | Lucide React                             |
| Linting        | ESLint (flat config) + typescript-eslint |
| Hosting        | GitHub Pages via GitHub Actions          |

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
```

### Useful scripts

```bash
npm run dev        # local dev server with HMR
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build locally
npm run lint       # run ESLint
npm run typecheck  # TypeScript project check (no emit)
```

## Project structure

```
henry-portfolio/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD
├── public/                        # static assets (images, fonts, documents, favicon)
├── src/
│   ├── components/
│   │   ├── layout/   # Navbar, Footer, Container
│   │   ├── sections/ # Hero, FeaturedWork, About, Expertise, Contact
│   │   ├── media/    # ProjectCard, ProjectGrid, VideoModal
│   │   └── ui/       # Button, Tag, SectionHeading, DecorativeCurve
│   ├── data/         # projects.ts, profile.ts  (edit content here)
│   ├── hooks/        # useScrollLock
│   ├── types/        # project.ts (Project / Profile interfaces)
│   ├── utils/        # assets.ts (base-aware paths), video.ts (embed parsing)
│   ├── styles/       # tokens.css (design system) + globals.css
│   ├── App.tsx
│   └── main.tsx
└── index.html
```

## Editing content

All content lives in `src/data/` — no content is hardcoded in components.

- **`src/data/profile.ts`** — name, wordmark, hero headline, tagline, bio,
  email, résumé path, reel URL, expertise tags and social links.
- **`src/data/projects.ts`** — the featured work entries (typed by
  `src/types/project.ts`). Each project supports a `videoUrl` (YouTube/Vimeo,
  opened in the in-page modal) or an `externalUrl` (opened in a new tab).

### Replacing placeholder media

- Drop real images into `public/images/` and update the `thumbnail` paths.
  Reference public assets through the `asset()` helper or
  `import.meta.env.BASE_URL` — never hardcode root-relative paths (`/images/...`),
  which break under a GitHub Pages subpath.
- Add the résumé PDF to `public/documents/` and point `profile.resumeUrl` at it.
- Prefer optimized WebP/AVIF images; below-the-fold media is already lazy-loaded.

## Design system

The entire visual identity is centralized in **`src/styles/tokens.css`**
(`@theme` block): colors, fonts, radii, transitions, breakpoints and container
width. Tailwind v4 generates utilities and CSS variables from these tokens, so
refining the palette or swapping fonts is a single-file change.

Fonts are loaded in `index.html` (Google Fonts). To change a family, update the
`<link>` there and the matching `--font-*` token together.

## Accessibility & performance

- Semantic HTML, keyboard-accessible controls, visible focus states.
- `prefers-reduced-motion` respected in CSS and in every animated component.
- Video players load **only on demand** (thumbnail-first); the modal supports
  Escape dismissal, a focus trap and focus restoration.
- Lazy-loaded below-the-fold imagery; SEO + Open Graph metadata in `index.html`.

## Deployment (GitHub Pages)

Deployment is automated by `.github/workflows/deploy.yml`:

1. Create a GitHub repository and push this project to the `main` branch.
2. In the repo, go to **Settings → Pages → Build and deployment** and set
   **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually via **Actions → Deploy to
   GitHub Pages → Run workflow**). The workflow installs dependencies, builds,
   and publishes `dist/`.

### Base path

Vite's `base` is configurable via the `BASE_PATH` environment variable
(`vite.config.ts`):

- **Project page** (`https://<user>.github.io/<repo>/`) — the CI workflow sets
  `BASE_PATH=/<repo>/` automatically. To build locally the same way:
  ```bash
  BASE_PATH=/henry-portfolio/ npm run build
  ```
- **User/organization page** (`https://<user>.github.io`) or a **custom
  domain** — leave `BASE_PATH` unset (defaults to `/`).

### Custom domain (future)

To use a custom domain:

1. Add a `CNAME` file containing your domain to the `public/` folder (it will be
   copied to `dist/`), **or** set the domain under **Settings → Pages → Custom
   domain**.
2. Configure the DNS records your registrar requires (an `ALIAS`/`A` record for
   an apex domain, or a `CNAME` for a subdomain pointing at
   `<user>.github.io`).
3. With a custom domain the site is served from the root, so keep
   `BASE_PATH` unset (`/`).

## License

Private project. All placeholder imagery is generated and non-proprietary.
