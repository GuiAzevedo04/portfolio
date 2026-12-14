# Guilherme L. Azevedo — Portfolio

Static, dependency-free, bilingual (`EN` / `PT-BR`) portfolio site built for GitHub Pages.

## Features

- **Automatic language detection + toggle:** Defaults to English, detects Portuguese (`pt*`) automatically from `navigator.languages`, and persists user choice via `localStorage` (`EN | PT`).
- **Auto light/dark theme + toggle:** Respects `prefers-color-scheme` with a manual override (`Auto / Light / Dark`).
- **Bilingual PDF resumes:** One-click links to `assets/resume/resume-en.pdf` and `assets/resume/resume-pt.pdf`.
- **Relative paths only:** Works identically on GitHub Pages project URLs (`https://guiazevedo04.github.io/portfolio/`), local `http.server`, or a custom domain (`CNAME`).

## Adding Resume PDFs

Drop your exported PDFs into `assets/resume/`:

- `assets/resume/resume-en.pdf`
- `assets/resume/resume-pt.pdf`

## Adding Data Engineering Projects

1. Add an entry to `dataEngineering` in `assets/js/projects.js` (an example template is commented in that file). While `dataEngineering` is empty, the Data Engineering Projects section stays hidden on the home page.
2. Optionally create a dedicated case-study page at `projects/<slug>/index.html` using one of the existing pages under `projects/` as a template.

## Local Preview

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`.
