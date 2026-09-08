# Qin Ruan — Personal Website

A lightweight personal academic website built with plain HTML, CSS, and a small amount of JavaScript. It is designed for GitHub Pages and has no build step or framework dependency.

## Preview locally

Open `index.html` directly in a browser, or run a simple local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

- `index.html` — home page with About and Contact
- `work/index.html` — work list
- `work/TEMPLATE.html` — copy this for each new work detail page
- `writing/index.html` — writing list
- `writing/TEMPLATE.html` — copy this for each weekly article
- `css/style.css` — visual design and responsive layout
- `js/main.js` — theme switcher, mobile menu, and footer year
- `assets/images/` — profile and project images
- `assets/files/` — CV and other downloads
- `assets/icons/` — optional icons

## Publishing

Push this folder to the GitHub repository named `ruanqin0706.github.io`. GitHub Pages will serve the site at `https://ruanqin0706.github.io`.

## Add a work item or article

1. Copy the appropriate `TEMPLATE.html` in `work/` or `writing/` and give it a short filename, such as `my-project.html` or `2026-09-08-first-note.html`.
2. Replace the template text with the real content.
3. In that folder's `index.html`, replace the empty state with an entry link. Use this pattern:

```html
<a class="entry-link" href="my-project.html">
  <span class="entry-date">2026</span>
  <h2>My project title</h2>
  <span class="entry-arrow">View →</span>
</a>
```
