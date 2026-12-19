# jank-jacob.github.io

My engineering portfolio. Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Running it

Needs Node 24.

```sh
npm install
npm run dev      # localhost:4321, drafts included
npm run build    # type check and build to dist/
npm run spell    # cspell, also run in CI
```

The repo includes VS Code settings and recommended extensions (Astro, Code Spell Checker, Harper). Spelling is left to cSpell so the editor and CI agree. Add new words to `cspell.json`.

## Adding a project

Copy `src/content/projects/_template.md` to `<slug>.md` in the same folder. The page is served at `/projects/<slug>/`.

- `featured: true` puts it in the card grid on the home page. Otherwise it is listed under "More projects".
- `highlights` are the key points in the box at the top of the page. The Markdown body is the detail below it.
- A project with no body text is listed without a page of its own.
- Images go in `src/assets/projects/<slug>/` and are resized at build time.
- Drafts only show in `npm run dev`.

A production build fails if a published project still contains `TODO`.

## Forking

1. Fork or copy the repo. Name it `<username>.github.io` to serve from the root. For any other name, add `base: '/<repo-name>'` to `astro.config.mjs`.
2. Change `site` in `astro.config.mjs` and the details in `src/data/site.ts`.
3. Delete my projects from `src/content/projects/` and the images in `src/assets/projects/`.
4. Replace `public/cv.pdf`.
5. In the repo settings, under Pages, set the source to GitHub Actions. Pushes to `main` then deploy.

## Licence

The code is under the [MIT licence](LICENSE). The written content and images (everything in `src/content/projects/` and `src/assets/`, and `public/cv.pdf`) are © Jacob Church, all rights reserved, and are not covered by the MIT licence.
