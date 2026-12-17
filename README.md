# Roger Ramírez Espejo — Multilingual GitHub Pages Profile

Static multilingual personal website showcasing the professional engineering leadership, cloud architecture, and academic research profile of **Roger Ramírez Espejo**, hosted on GitHub Pages at [https://rapejo.com](https://rapejo.com).

## Languages & URL Structure

- **English (Default / `x-default`):** `https://rapejo.com/` ([`index.html`](index.html))
- **Español:** `https://rapejo.com/es/` ([`es/index.html`](es/index.html))
- **Português (Brasil):** `https://rapejo.com/pt/` ([`pt/index.html`](pt/index.html))

Each language page is a dedicated static HTML5 document with localized `<html lang>`, `<title>`, `<meta name="description">`, Open Graph `og:locale`, JSON-LD `@graph` (`WebSite` + `ProfilePage` + `Person` + `Thesis` + ORCID `identifier`/`sameAs`), and bidirectional `hreflang` links so search engines index and surface the profile in English, Spanish, and Portuguese.

## Repository Structure

- `CNAME` — Custom domain binding (`rapejo.com`) for GitHub Pages
- `index.html`, `es/index.html`, `pt/index.html` — Localized semantic HTML5 profile pages
- `styles/index.css` — Shared responsive Vanilla CSS design system (light/dark themes, language switcher, print stylesheet)
- `scripts/main.js` — Shared interactive JS (localized notifications/labels, hash-preserving language switch, theme toggle, domain filter, email & BibTeX clipboard copy)
- `assets/favicon.svg` & `assets/roger-ramirez-espejo.{webp,jpg}` — Minimal typographic monogram icon and EXIF-stripped portrait photo
- `.nojekyll` — Disables Jekyll preprocessing on GitHub Pages for direct static hosting
- `robots.txt` & `sitemap.xml` — Search engine crawling and multilingual `hreflang` + image sitemap
- `google4c9c86c38129d12b.html` — Google Search Console verification file

## Local Preview

```bash
python3 -m http.server 8000
```

Then open:
- English: `http://localhost:8000/`
- Español: `http://localhost:8000/es/`
- Português: `http://localhost:8000/pt/`

## Deployment (GitHub Pages + Cloudflare DNS)

1. Push this directory's contents to the `main` branch of `github.com/roger8849/roger8849.github.io`.
2. In Cloudflare DNS for `rapejo.com`, import the BIND zone file pointing apex (`@`) to GitHub Pages IPv4/IPv6 addresses and `www` (`CNAME`) to `roger8849.github.io.` (keep **DNS only / Gray cloud** while GitHub issues your TLS certificate).
3. In the repository on GitHub, open **Settings → Pages**, verify **Custom domain** is set to `rapejo.com` (from `CNAME`), and check **Enforce HTTPS**.

> **Privacy Note:** This site intentionally excludes phone numbers, identification numbers, postal/street addresses, and private/institutional email addresses—publishing only the dedicated contact alias (`contact@rapejo.com`) and public professional/academic profiles.
