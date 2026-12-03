# Personal academic website

A static HTML, CSS and JavaScript website for GitHub Pages. No build step, framework, package manager or external JavaScript dependency is required.

## Project structure

```text
index.html                 About Me, news, research interests
publications.html          Publications
talks.html                 Talks
misc.html                  Movies and travel map
travelgallery.html         Travel gallery shell
teaching.html              Unlisted teaching/service placeholder
styles.css                 Shared design tokens, navigation and layout
assets/css/home.css        Profile layout
assets/css/publications.css Publication entries
assets/css/talks.css       Talk entries
assets/css/misc.css        Film cards and map
assets/css/gallery.css     City selector and photo gallery
assets/js/gallery.js       City data and gallery behavior
pic/                       Original images (unchanged)
papers/                    Original paper PDF
talks/                     Original slide PDF
```

## Editing

- Edit the corresponding HTML page for text or academic entries.
- Change shared colors, fonts, content width and responsive spacing in `styles.css`.
- Page-specific layouts live in `assets/css/`.
- Navigation is intentionally static in each HTML page so links work even without JavaScript. If the menu changes, update the six `<nav>` blocks consistently. The teaching/service and CV menu entries remain commented out as in the original.
- The travel gallery uses the `cities` array at the top of `assets/js/gallery.js`. Add a city with its `id`, display `name`, cover `coverAlt`, and a `count` of photos, and optional `sizes` overrides keyed by photo number for images whose dimensions differ from `[768, 1152]`. Save its cover as `pic/<id>_cover.JPG` and photos as `pic/<id>_1.JPG`, `pic/<id>_2.JPG`, and so on. The gallery creates each city's photos when selected. JavaScript is required for the gallery; other pages do not require it.
- The original external academic icon stylesheets and Google Maps embed remain external resources.

## Preview and deployment

Open `index.html` directly, or serve this directory locally:

```sh
python -m http.server 8000
```

Visit `http://localhost:8000/`. Publish these files at the same GitHub Pages repository root as the original site. All original page URLs and asset paths remain unchanged. The archive excludes `.git`; retain the existing repository's `.git` directory and history when copying the new files into it.
