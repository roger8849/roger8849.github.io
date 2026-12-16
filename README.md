# Roger Steven Ramírez Espejo — GitHub Pages Profile

Static personal website showcasing the professional engineering leadership, cloud architecture, and academic research profile of **Roger Steven Ramírez Espejo**, hosted at [https://roger8849.github.io](https://roger8849.github.io).

## Structure

- `index.html` — Semantic HTML5 profile (Executive Overview, Experience, Doctoral Research & Education, Engineering Systems, Publications & Credentials, Contact)
- `styles/index.css` — Responsive Vanilla CSS design system with light/dark reading modes and print stylesheet
- `scripts/main.js` — Progressive-enhancement UI interactions (theme toggle, scroll progress, systems domain filter, BibTeX & email clipboard copy)
- `assets/favicon.svg` — Minimal typographic monogram icon
- `.nojekyll` — Disables Jekyll preprocessing on GitHub Pages for direct static hosting
- `robots.txt` & `sitemap.xml` — Search engine indexing metadata

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deployment (GitHub Pages)

1. Push this directory's contents to the `main` branch of `github.com/roger8849/roger8849.github.io`.
2. In the repository on GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Wait ~1–2 minutes and visit `https://roger8849.github.io`.

> **Privacy Note:** This site intentionally excludes phone numbers, identification numbers, postal/street addresses, and work/institutional email addresses—publishing only the personal contact email (`roger8849@gmail.com`) and public professional/academic profiles.
