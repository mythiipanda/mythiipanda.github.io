# Dime landing page

Served at https://mythiipanda.github.io/dime-site/. Next.js static export, built by `.github/workflows/deploy.yml` with `BASE_PATH=/dime-site` and copied into the Astro site's `dist/dime-site`.

```sh
npm ci
npm run dev                          # http://localhost:3000
BASE_PATH=/dime-site npm run build   # writes out/, serve it under /dime-site/ to check paths
```

## Design system

The page is a monochrome Notion-derived layout. `app/home.css` owns the landing system: white canvas, black type, warm gray fills, one quiet sage accent, a 1252px desktop measure, 64px sticky navigation, centered 80px hero type, pill actions, 160px desktop section rhythm and a quiet footer. The reverse-engineering measurements live in `/NOTION-REA.md`.

Type is Inter across the page. Product clips and screenshots are the only imagery; they keep their own product colors because they are evidence. The page keeps exact figures and source-discipline copy. `components/stage/UiClip.tsx` frames the real footage and honors reduced motion.

## Where things came from

The exact figures were read from the Nov 19, 2026 data pack (sha256 `3787644e…`). The trade arithmetic and feature copy live in `app/page.tsx`; warehouse row counts and coverage spans live in `lib/site.ts`. Every clip and poster under `public/clips/` is real product footage or a real product screenshot.

## What is still rough

- Product footage is dense at mobile width; the layout crops rather than inventing a simplified mockup.
- The mobile overflow menu is native `details`/`summary`; it does not yet close itself after same-page anchor selection.
- No Safari, Firefox or screen-reader pass yet.
