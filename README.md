# Hendrik Kraß

Open [index.html](index.html) directly in a browser. The academic website is static and needs no install, build, external fonts or API credentials.

## Making changes

- Edit the research statement, profile links, publications and experience in [index.html](index.html).
- For a new paper, copy a publication article, give it a unique ID and update its links, authors, venue, year and summary. Add a corresponding entry to `references` in [site.js](site.js) for the BibTeX button. Include a complete `authors` field if the visible list is abbreviated.
- The “Show email” button beside the profile links reveals an encoded email address on demand. This discourages basic address harvesting. Visitors without JavaScript can use the university contact page.
- To start the blog, create a static HTML post under `posts/`, add a dated link to the list in `#writing`, remove the section’s `hidden` attribute and add a navigation link to `#writing`.
- [style.css](style.css) controls layout and both color schemes. Each paper’s expandable details include a figure, a link to its original source and the license. The ChemRxiv figure comes from version 1 while the citation points to version 2. The [portrait](assets/hendrik.jpg) comes from the [University of Stuttgart staff profile](https://www.ki.uni-stuttgart.de/institute/team/Krass/). DM Sans is bundled with its [SIL Open Font License](assets/fonts/dmsans-OFL.txt).

## Hosting

GitHub Pages serves the root of `main` at <https://henk789.github.io/>. Review the draft before merging and pushing to `main`. Keep `.nojekyll`, the root HTML, CSS and JavaScript files, and `assets/` together. The old Astro starter in `src/` and `public/` is unrelated to the static page and its sample posts are not linked.

## Publication notes

- [GLASS](https://arxiv.org/abs/2609.37158) is a preprint.
- [MOFSimBench](https://doi.org/10.1038/s41524-025-01872-3) appeared online in December 2025. The citation uses the journal’s volume year, 2026.
- The [zeolite adsorption preprint](https://doi.org/10.26434/chemrxiv.15004133/v2) uses the revised title and DOI from version 2.
- The [Matter perspective](https://doi.org/10.1016/j.matt.2026.102748) lists all authors in BibTeX.
