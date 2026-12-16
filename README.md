# Roger Ramírez Espejo — Multilingual GitHub Pages Profile

Static multilingual personal website showcasing the professional engineering leadership, cloud architecture, and academic research profile of **Roger Ramírez Espejo**, hosted at [https://roger8849.github.io](https://roger8849.github.io).

## Languages & URL Structure

- **English (Default / `x-default`):** `/` ([`index.html`](index.html)) · Ph.D. Progress Report: `/phd-progress/` ([`phd-progress/index.html`](phd-progress/index.html))
- **Español:** `/es/` ([`es/index.html`](es/index.html)) · Reporte Doctoral: `/es/phd-progress/` ([`es/phd-progress/index.html`](es/phd-progress/index.html))
- **Português (Brasil):** `/pt/` ([`pt/index.html`](pt/index.html)) · Relatório de Doutorado: `/pt/phd-progress/` ([`pt/phd-progress/index.html`](pt/phd-progress/index.html))

Each language page is a dedicated static HTML5 document with localized `<html lang>`, `<title>`, `<meta name="description">`, Open Graph `og:locale`, JSON-LD `Person` metadata, and bidirectional `hreflang` links so search engines index and surface your profile in English, Spanish, and Portuguese.

## Repository Structure

- `index.html`, `es/index.html`, `pt/index.html` — Localized semantic HTML5 profile pages
- `styles/index.css` — Shared responsive Vanilla CSS design system (light/dark themes, language switcher, print stylesheet)
- `scripts/main.js` — Shared interactive JS (localized notifications/labels, hash-preserving language switch, theme toggle, domain filter, email & BibTeX clipboard copy)
- `assets/favicon.svg` & `assets/roger-ramirez-espejo.{webp,jpg}` — Minimal typographic monogram icon and EXIF-stripped portrait photo
- `.nojekyll` — Disables Jekyll preprocessing on GitHub Pages for direct static hosting
- `robots.txt` & `sitemap.xml` — Search engine crawling and multilingual `hreflang` sitemap

## Local Preview

```bash
python3 -m http.server 8000
```

Then open:
- English: `http://localhost:8000/`
- Español: `http://localhost:8000/es/`
- Português: `http://localhost:8000/pt/`

## Deployment (GitHub Pages)

1. Push this directory's contents to the `main` branch of `github.com/roger8849/roger8849.github.io`.
2. In the repository on GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Wait ~1–2 minutes and visit `https://roger8849.github.io`.

> **Custom Domain Note:** All internal links, assets, and language switcher URLs use relative paths, so the site works out of the box on any future custom domain. When you add a custom domain later, optionally find-and-replace `https://roger8849.github.io` in `index.html`, `es/index.html`, `pt/index.html`, `sitemap.xml`, and `robots.txt` so canonical and `hreflang` tags point to your new domain.

> **Privacy Note:** This site intentionally excludes phone numbers, identification numbers, postal/street addresses, and work/institutional email addresses—publishing only the personal contact email (`roger8849@gmail.com`) and public professional/academic profiles.
