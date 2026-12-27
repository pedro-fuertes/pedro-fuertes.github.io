# Pedro Fuertes Chacón · Portfolio

A static bilingual portfolio built with Astro, TypeScript and Tailwind CSS. English lives at `/` and Spanish at `/es/`. Each project has a page in both languages. Fonts, icons and images are served locally. No account, API key or database is needed.

## Run locally

Use Node.js 24 and npm. With nvm, run `nvm install` in this directory to select the version in `.nvmrc`.

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/). The original development workspace also has an ignored local Node 24 installation. To use it in a Bash session, run `export PATH="$PWD/.runtime/node_modules/.bin:$PATH"` before the npm commands.

## Check the site

```sh
npm run check
npm run build
npx playwright install chromium --only-shell
npm test
npm run preview
```

The browser installation is needed once per Playwright version. Tests start their own Astro preview server for the existing `dist/` build. They check both languages, internal links, images, responsive layout, navigation, theme and automated axe accessibility rules. Use the URL printed by `npm run preview` for manual review.

To simulate a repository subpath locally, build and test with the same base path.

```sh
BASE_PATH=/portfolio-website npm run build
BASE_PATH=/portfolio-website npm test
```

Run `npm run build` again to restore a root build.

## Edit content

- Change profile text, navigation and social links in `src/data/site.ts`. The hero introduction is in `src/components/Home.astro` so degree names can be emphasised.
- Add a record to `src/data/projects.ts` with a unique slug, cover, resource links and both translations. The array order sets the home page order and the next-project links. The route generator in `src/pages/[...path].astro` builds both versions automatically.
- Put public images in `public/images/`. Provide a localised caption for each figure. Add intrinsic dimensions in `CaseStudy.astro` to reserve space during loading.
- To enable a CV download in Contact, add `public/cv-en.pdf` and/or `public/cv-es.pdf` and rebuild. Files under `public/` are included in the published site.
- Edit the shared styles and the light and dark colour palettes in `src/styles/global.css`. The homepage uses `public/images/pedro.webp` for the portrait.

## Sources and credits

The case studies draw on these public editions. The academic work predates this website.

- [Despensa 24](https://github.com/pedro-fuertes/despensa24) · Team business plan. The cover uses the project logo. The logo, floor plan, inventory concept and presentation photograph come from the team's public assets. Financial figures are projections. The report and slides are linked at the source.
- [PostgreSQL in Practice](https://github.com/pedro-fuertes/postgresql-in-practice) · SQL and PL/pgSQL coursework at the University of Wrocław. The project page summarises the datasets, SQL techniques and database programming covered in the course.
- [Adventurers](https://github.com/pedro-fuertes/adventurers) · The three screenshots show the simulator supplied by the University of Granada. The public code consists of selected excerpts.
- Irrgarten · Paired coursework in [Java](https://github.com/pedro-fuertes/irrgarten-java) and [Ruby](https://github.com/pedro-fuertes/irrgarten-ruby). The maze cover is an original diagram for this website.

Typography uses [Inter](public/licenses/inter.txt) and [IBM Plex Mono](public/licenses/ibm-plex-mono.txt) via Fontsource. Interface icons come from [Lucide](public/licenses/lucide.txt). The GitHub and LinkedIn icons come from [Font Awesome Free](public/licenses/font-awesome.txt).

## Publish after review

The [GitHub Pages workflow](.github/workflows/pages.yml) is manual. Pushing changes alone will not deploy the site.

1. Push the reviewed commit to `main` in `pedro-fuertes/pedro-fuertes.github.io`.
2. In **Settings → Pages**, select **GitHub Actions** as the source.
3. In **Actions → Deploy portfolio to Pages**, choose **Run workflow** on the reviewed branch.
4. Open the deployment URL shown by the job and test language switching and image links.

The workflow uses [Pages metadata](https://github.com/actions/configure-pages/blob/main/action.yml) to supply the site origin and base path. It checks types and builds the site before uploading only `dist/` using the [GitHub Pages actions](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). Run browser tests locally before release.
