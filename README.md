# Pedro Fuertes Chacón · Portfolio

My personal portfolio, with an introduction, selected projects and contact links in English and Spanish.

**Website:** [pedro-fuertes.github.io](https://pedro-fuertes.github.io/)

Built with Astro, TypeScript and Tailwind CSS. The site is static and serves its fonts, icons and images locally.

## Run locally

Use Node.js 24 (tested with 24.24.0) and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro, normally [localhost:4321](http://localhost:4321/).

## Build and test

```sh
npm run check
npm run build
npx playwright install chromium --only-shell
npm test
```

Install Chromium once per Playwright version. Tests use the existing build and cover both languages, links, images, responsive layout, navigation, theme switching and automated accessibility checks. To preview the build, run `npm run preview`.

## Credits

Project pages retain credits for collaborative coursework and university materials. Despensa 24 images come from the team's project assets; Adventurers screenshots show the University of Granada simulator.

Fonts: [Inter](public/licenses/inter.txt) and [IBM Plex Mono](public/licenses/ibm-plex-mono.txt). Icons: [Lucide](public/licenses/lucide.txt) and [Font Awesome Free](public/licenses/font-awesome.txt).
