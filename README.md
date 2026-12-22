# kunjbihari-portfolio
Static HTML and CSS with local fonts and illustrations. No runtime dependencies.

- Run `node scripts/build.mjs` from the root to regenerate the SVGs and assemble the public files in `dist/`.
- Run `node --test scripts/site.test.mjs` after building.
- Run `npx html-validate index.html resume.html` to lint the markup.
- Preview with `python3 -m http.server --directory dist`.
- To update the résumé, edit `resume.html` and print to A4 PDF without browser headers or footers as `Kunjbihari-Resume.pdf`. The initial version was reconstructed from the public portfolio because the original download returned 404.
