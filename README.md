# Advocate Portfolio Website — Adv. Jayakumar

A single-page portfolio website for **Adv. Jayakumar**, an advocate at the **Madras
High Court, Chennai, Tamil Nadu**, with a separate 404 page. It presents the
advocate's profile, practice areas, experience and education, articles, frequently
asked questions, and a consultation request form that hands off to WhatsApp. The
layout is fully responsive and works without a build step.

> **Note:** The advocate's name, court and city are set to the real details (Adv.
> Jayakumar, Madras High Court, Chennai). The remaining details — portrait photo,
> phone number, email address, chamber address, enrolment number, social links,
> statistics and article/FAQ text — are **placeholder content** for template purposes
> only. Replace them before publishing to a real client. See `REPLACE-CHECKLIST.md`
> for every placeholder and where to change it.

## Technologies used

- **HTML5** — semantic markup (`index.html`, `404.html`)
- **CSS3** — custom properties, Flexbox, CSS Grid, media queries (`style.css`)
- **JavaScript (vanilla, ES5-compatible IIFE)** — mobile menu, smooth scrolling,
  scroll reveal, animated counters, FAQ accordion, consultation-form validation and
  WhatsApp handoff, floating WhatsApp button, back-to-top (`script.js`)
- **Google Fonts** — Playfair Display and Inter
- No frameworks, no build tools, no dependencies.

## How to run locally

- **Open directly:** double-click `index.html` (or drag it into a browser). All paths
  are relative, so the site works straight from the file system.
- **Live Server (recommended for development):** in VS Code, install the *Live Server*
  extension, right-click `index.html` and choose **Open with Live Server**. Any static
  server works too, for example `python -m http.server` in this folder.

## Deployment (GitHub Pages)

The site is configured to be served from a project subfolder:
`https://manikandan2815.github.io/client_website/`

1. Push the contents of this folder to the `main` branch of the repository.
2. In the repository, open **Settings → Pages** and choose **Deploy from a branch** →
   `main` → `/ (root)`.
3. The `.nojekyll` file tells GitHub Pages to serve the files as-is (no Jekyll
   processing).

All asset paths are relative, so the site works from the `/client_website/`
subfolder. The canonical URL, Open Graph URL/image, Twitter image, JSON-LD URLs,
`sitemap.xml` and `robots.txt` currently use the GitHub Pages address. They are
marked with `EDIT: replace with the real domain` so they can be updated in one pass
when a custom domain is purchased.

## File overview

| File | Purpose |
| --- | --- |
| `index.html` | The single-page site, SEO/Open Graph tags and JSON-LD |
| `404.html` | "Page Not Found" page with a **Go Home** button (`index.html`) |
| `style.css` | All styling, colours and responsive rules |
| `script.js` | All interactivity (`WHATSAPP_NUMBER` constant at the top) |
| `images/` | Portrait placeholder, favicon and Open Graph share image |
| `robots.txt` / `sitemap.xml` | Search-engine crawl rules and sitemap |
| `REPLACE-CHECKLIST.md` | Complete list of placeholder content to replace |
| `.nojekyll` / `.gitignore` | GitHub Pages and Git housekeeping files |
