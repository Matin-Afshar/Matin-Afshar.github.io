# Matin Einafshar | Orthopaedic biomechanics

This is the source and published output for [matin-afshar.github.io](https://matin-afshar.github.io/). GitHub Pages serves the root of master over HTTPS. The empty .nojekyll file keeps the static output independent of Ruby and theme plugins.

## Updating the site

Use Node.js 22.12 or newer. No packages are required to build the portfolio.

1. Edit tools/build.mjs for the main pages, tools/research.mjs for project content and illustrations, or tools/shared.mjs for layout and bibliography rendering.
2. Keep the bibliography at publications/pubs.bib. The builder reads UTF-8 entries with one braced field per line, two leading spaces, and a closing brace on its own line. Use a unique key and an accurate DOI when available. Run the build after editing.
3. Run `node tools/build.mjs` from the repository root. Commit both sources and generated pages. Assets in assets/ are served directly.
4. Preview at the root of a local HTTP server. Check the mobile menu, illustration buttons, research oscillator, timeline, search and downloads. Confirm that a second build produces no diff.
5. Push to master and check the Pages deployment SHA and live HTML.

## Content and assets

The CV and original photographs are from this repository. Academic materials are based on the CV, original bibliography, [AAU profile](https://vbn.aau.dk/en/persons/moei/), and Crossref records for linked publications. Conference contributions include co-authored submissions. The illustrations are AI-generated concepts for this portfolio. The spring model is a teaching example. Neither represents experimental measurements or device specifications.

Inter and IBM Plex Mono are self-hosted with their respective licences under assets/. The original template licence remains in LICENSE.md.

## Rollback

The pre-redesign revision is cab3d3bd8a6216aeec85a18a82b3ff331bce4859. To restore it without rewriting history, use a clean checkout and run the following from the repository root. Review the staged diff before committing. The older version uses Jekyll and includes inherited template content.

```sh
git restore --source=cab3d3bd8a6216aeec85a18a82b3ff331bce4859 --staged --worktree -- .
git diff --cached --stat
git commit -m "Restore pre-redesign website"
git push origin master
```
