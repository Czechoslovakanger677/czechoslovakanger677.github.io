# Ehsan Madadi

Source of <https://ehsanma86.github.io>, the personal website of Ehsan Madadi, California State University, Long Beach.

The site is built by GitHub Pages with Jekyll. Pushing to `main` publishes it; there is no separate build step.

## Where things live

| To change | Edit |
|---|---|
| Research directions and funder logos | `_data/research.yml` |
| Selected publications and software | `_data/work.yml` |
| Education and appointments | `_data/path.yml` |
| Courses | `_data/courses.yml` |
| Contact, profile links (Scholar, ORCID, GitHub, LinkedIn), CV link | `_config.yml` |
| Page text | `index.html` |
| Look and feel | `assets/css/site.css`, `assets/js/site.js`, `assets/js/flow.js` |

## Previewing locally

```sh
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000>.

## Credits

Visualizations are from the lab's simulations. Fonts: Inter and Source Serif 4 (SIL Open Font License), served by Google Fonts.
