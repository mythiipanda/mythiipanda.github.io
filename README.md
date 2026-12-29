# Tony Lin

[mythiipanda.github.io](https://mythiipanda.github.io/) is my personal site, built with Astro and Geist. The production build is a static page. The email copy button is the only control that needs JavaScript.

## Development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to write the website to `dist/`. Use `npm run preview` to check that build locally. Set `BASE_PATH` at build time when hosting under a subpath.

## Editing

- Update the bio in `src/components/Profile.astro` and the project, internship and contact details in `src/content.ts`.
- Project screenshots live in `src/assets/`. Each project pairs a resting image with a detail view for pointer hover or keyboard focus. On a phone the whole row opens the project in one tap.
- Replace `public/Tony_Lin_resume.pdf` to update the résumé without changing the link.
- Shared type, spacing and motion are in `src/styles/base.css`. Components contain their own layout rules. The page stays light and respects the system motion preference.

GitHub Pages publishes the Astro build on pushes to `main`. [Dime](https://github.com/mythiipanda/dime/tree/main/site) and [VALOPS](https://github.com/mythiipanda/valops) publish from their own repositories.
