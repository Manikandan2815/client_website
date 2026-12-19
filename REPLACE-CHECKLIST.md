# Replace Checklist — Adv. Jayakumar Portfolio Template

This site is a **placeholder template**. Everything a new advocate needs to replace is
listed below. In `index.html` and `404.html`, every placeholder item is preceded by an
`<!-- EDIT: ... -->` comment — search those files for `EDIT:` to find them all.
Search-engine and hosting placeholders (domain, OG image, JSON-LD, `robots.txt`,
`sitemap.xml`) are collected in **section 1b** below.

Files in the template:

| File | Purpose |
| --- | --- |
| `index.html` | All page content (text, images, links, phone, email), SEO/Open Graph/Twitter tags and JSON-LD structured data |
| `style.css` | Theme: colors, fonts and spacing live in the `:root` block at the top |
| `script.js` | Mobile menu, smooth scroll, About counters/reveal, FAQ accordion, consultation-form validation + WhatsApp handoff, floating WhatsApp links, back-to-top. **WhatsApp number constant is at the top of this file.** |
| `404.html` | Standalone "Page Not Found" page (same header/footer style, "Go Home" button). It loads only `style.css` — no JavaScript. |
| `robots.txt` | Search-engine crawl rules + sitemap URL |
| `sitemap.xml` | XML sitemap with the homepage URL |
| `images/` | Portrait placeholder, favicon, Open Graph share image (`og-image.jpg`) and placeholder artwork |
| `README.md` | Project overview, technologies, how to run locally and GitHub Pages deployment notes |
| `.nojekyll` | Empty file — tells GitHub Pages to serve the files as-is (no Jekyll processing) |
| `.gitignore` | Ignores `.DS_Store`, `node_modules/` and `.env` |

All asset paths in the HTML, CSS and JavaScript are **relative** (no leading `/`), so the
site works both from a domain root and from the GitHub Pages project subfolder
`https://manikandan2815.github.io/client_website/`.

---

## 1. Identity & browser details

| Placeholder | Current value | Where to change |
| --- | --- | --- |
| Page title | `Adv. Jayakumar \| Advocate in Chennai \| Civil, Criminal, Corporate Law` | `index.html` `<title>` (comment: *Page title*). Format: `Adv. [Name] \| Advocate in [City] \| Civil, Criminal, Corporate Law` |
| Meta description | "Adv. Jayakumar is an advocate in Chennai at the Madras High Court, advising clients on civil, criminal, corporate, property, family and documentation matters." (158 characters) | `index.html` `<meta name="description">` (comment: *Meta description*). Keep it roughly 150–160 characters. |
| Canonical URL | `https://manikandan2815.github.io/client_website/` | `index.html` `<link rel="canonical">` (comment: *EDIT: replace with the real domain*) |
| Browser theme color | `#0B1F3A` | `index.html` `<meta name="theme-color">` and `404.html` (match `--navy`) |
| Favicon | `images/favicon.svg` (JK monogram) | Replace the file in `images/` when final brand artwork is ready, or change the `<link rel="icon">` (and `apple-touch-icon`) href in `index.html` |
| Web fonts | Playfair Display + Inter (Google Fonts, `display=swap`, preconnect) | `index.html` **and** `404.html` `<link>` tags to Google Fonts **and** `--font-display` / `--font-body` in `style.css` |
| Advocate name | ✅ **Done — Adv. Jayakumar** | Applied in `index.html` (`<title>`, meta description, Open Graph/Twitter tags, JSON-LD, header brand, hero `<h1>`, About heading and bio, footer brand, copyright, image `alt` texts, aria-labels) and `404.html` (title, description, brand and copyright) |
| Court & city | ✅ **Done — Madras High Court, Chennai, Tamil Nadu** | Applied in `index.html` (hero eyebrow, intro, credentials, captions, About, timeline, education, Courts of Practice, FAQ, contact address, map, footer, JSON-LD) and `404.html` |
| Initials / monogram | ✅ **Done — `JK`** | Applied in `index.html` (header and footer `.brand-mark`), `404.html` header, `images/favicon.svg`, `images/portrait-placeholder.svg` and `images/og-image.jpg` |
| Role / title | ✅ **Done — `Advocate · Madras High Court`** (displayed uppercase) | Applied in `index.html` header and footer `.brand-role`, and `404.html` header |
| Court of practice (Courts of Practice strip) | ✅ **Done — Madras High Court, District Courts, Tribunals** | `index.html` `<!-- EDIT: Courts badge 1..3 label -->` |
| Tagline | "Clear counsel. Confident representation." | `index.html`: hero `.hero__tagline` and footer `.footer__tagline` (also the tagline on `images/og-image.jpg`) |

---

## 1b. Search engines, social sharing & SEO placeholders

The site is currently configured for GitHub Pages at the project-subfolder base URL
**`https://manikandan2815.github.io/client_website/`**. That base URL is used consistently in
every SEO URL below and each spot is marked **`EDIT: replace with the real domain`**
(`<!-- EDIT: replace with the real domain -->` in HTML, `#` / `<!-- -->` comments in
`robots.txt` / `sitemap.xml`). When the client buys a custom domain, replace the base URL
`https://manikandan2815.github.io/client_website/` with the new domain (https, with or without
`www` — whichever you use, use the same one everywhere) in **all** of these places:

| Placeholder | Current value | File / location |
| --- | --- | --- |
| Canonical URL | `https://manikandan2815.github.io/client_website/` | `index.html` `<link rel="canonical">` — `<!-- EDIT: replace with the real domain -->` |
| Open Graph URL | `https://manikandan2815.github.io/client_website/` | `index.html` `<meta property="og:url">` — `<!-- EDIT: replace with the real domain -->` |
| Open Graph image URL | `https://manikandan2815.github.io/client_website/images/og-image.jpg` | `index.html` `<meta property="og:image">` — `<!-- EDIT: replace with the real domain -->` |
| Twitter card image URL | `https://manikandan2815.github.io/client_website/images/og-image.jpg` | `index.html` `<meta name="twitter:image">` — `<!-- EDIT: replace with the real domain -->` |
| JSON-LD URLs (`@id`, `url`, `image`, `logo`) | `https://manikandan2815.github.io/client_website/#legalservice`, `…/client_website/`, `…/client_website/images/og-image.jpg`, `…/client_website/images/favicon.svg` | `index.html` `<script type="application/ld+json">` — preceded by `<!-- EDIT: replace with the real domain -->` |
| Sitemap URL in robots file | `https://manikandan2815.github.io/client_website/sitemap.xml` | `robots.txt` → `Sitemap:` line — `# EDIT: replace with the real domain` |
| Sitemap homepage URL + lastmod | `https://manikandan2815.github.io/client_website/` · `2026-12-19` | `sitemap.xml` → `<loc>` and `<lastmod>` (update `<lastmod>` whenever content changes; add more `<url>` blocks if you add pages) — `<!-- EDIT: replace with the real domain -->` |
| Social share image | `images/og-image.jpg` (1200 × 630 px JPEG) | Already updated for **Adv. Jayakumar** (JK monogram, "Madras High Court, Chennai", "Chennai, Tamil Nadu"). Replace the file in `images/` with your own photo/branding if preferred (same file name, 1200 × 630, under ~1 MB). |
| Open Graph / Twitter title, description, image alt | "Adv. Jayakumar \| Advocate in Chennai …" | `index.html` `<meta property="og:title">`, `og:description`, `og:image:alt`, `og:site_name`, and the matching `twitter:title`, `twitter:description`, `twitter:image:alt` tags. Keep them in sync with `<title>` and the meta description. ✅ Name, court and city already updated. |
| Structured data (JSON-LD) | `LegalService` + `Attorney` schema for "Adv. Jayakumar" | `index.html` `<script type="application/ld+json">` — name, court, city, region (`Chennai`, `Tamil Nadu`) and founder are **done**. Remaining placeholders to replace: `telephone` (`+91-98765-43210`), `email` (`adv.jayakumar@example.com`), `streetAddress` + `postalCode` (`Chamber No. 12, Madras High Court Campus`, `600104`), `openingHours` / `openingHoursSpecification` (Mo–Sa 10:00–18:00) and `knowsAbout` (review). Keep the details identical to the Contact section and footer. After replacing the social links, add a `"sameAs": ["<LinkedIn URL>", "<Facebook URL>", "<Instagram URL>", "<X URL>"]` array inside the object. Validate the edited block at <https://validator.schema.org/>. |
| Crawl rules | `User-agent: *` / `Allow: /` | `robots.txt` |
| 404 page | `404.html` — title, message, buttons, brand, copyright and disclaimer | `404.html` (8 `EDIT:` comments). The "Go Home" button links to `index.html`; the secondary button links to `index.html#contact`. Keep brand/copyright/disclaimer in sync with `index.html`. Most hosts serve `404.html` automatically for unknown URLs — check your host's documentation. |
| Google Search Console / sitemap submission | — | After publishing, submit `https://manikandan2815.github.io/client_website/sitemap.xml` (or `https://<real-domain>/sitemap.xml`) in Google Search Console and test the homepage with the Rich Results Test. |

Accessibility helpers already wired in `index.html`: `lang="en"`, a skip link to
`<main id="main">`, one `<h1>` with ordered `<h2>`/`<h3>` headings, `aria-label`s on the
icon-only social links and floating buttons, and `:focus-visible` outlines (navy on light
surfaces, gold on dark surfaces). `404.html` has `<meta name="robots" content="noindex, follow">`
so error pages are not indexed.

---

## 2. Contact details

The same phone/email/location appears in several places — update **all** of them.

| Placeholder | Current value | Where to change |
| --- | --- | --- |
| Phone number | `+91 98765 43210` / `tel:+919876543210` | `index.html`: top bar (`.topbar`), Contact section (`.contact-card__link`), footer (`.footer__contact-list`) — update both the `tel:` link and the visible text |
| Email address | `adv.jayakumar@example.com` / `mailto:adv.jayakumar@example.com` (placeholder) | `index.html`: top bar, Contact section, footer — update both the `mailto:` link and the visible text (the consultation form sends to WhatsApp, not email) |
| WhatsApp number | `919876543210` (placeholder, digits only with country code) | `script.js` → `var WHATSAPP_NUMBER = "919876543210";` at the very top (single constant used by the form, the "Chat on WhatsApp" button and the floating WhatsApp button). Also update the fallback `href="https://wa.me/919876543210?text=..."` on those two buttons in `index.html` (search for `wa.me`) |
| Chambers address | "Chamber No. 12, Madras High Court Campus, Chennai, Tamil Nadu – 600104 (Placeholder)" | `index.html`: Contact section (`<!-- EDIT: Office address -->`) and footer (`<!-- EDIT: Footer office address -->`) |
| Office hours | "Mon – Sat, 10:00 AM – 6:00 PM" | `index.html`: Contact section (`<!-- EDIT: Office hours -->`) and footer (`<!-- EDIT: Footer office hours -->`) |
| Map location | "Madras High Court, Chennai, Tamil Nadu" | `index.html`: Contact section `<!-- EDIT: Google Maps embed placeholder -->` — replace the `<iframe src>` with your own Google Maps embed link |
| Social links | Placeholder platform URLs (LinkedIn, Facebook, Instagram, X home pages) | `index.html`: footer `.footer__social` list — `<!-- EDIT: Social media links -->` and the per-icon `<!-- EDIT: ... profile link (placeholder) -->` comments; update the `href` and `aria-label` for each |

---

## 3. Images

Replace the files inside `images/` (keep the same file names so no code changes are needed),
or change the `src` in `index.html` / `style.css`.

| Image | File | Used in |
| --- | --- | --- |
| Portrait (hero) | `images/advocate-portrait.png` | `index.html` hero `<figure class="portrait">` — eager-loaded, `fetchpriority="high"`, `decoding="async"`, explicit `width="640" height="800"`, `alt` text. Do **not** add `loading="lazy"` here (it is the largest above-the-fold image). |
| Portrait (About) | `images/advocate-portrait.png` | `index.html` About section `<figure class="about-figure">` — `loading="lazy"`, `decoding="async"`, `width="640" height="800"`, `alt` text. |
| Portrait fallback | `images/portrait-placeholder.svg` | Shown automatically via `onerror` if the PNG is missing (both portraits). Its own colors are hard-coded inside the SVG. |
| Hero background photo | `images/hero-bg.jpg` | Optional. Loaded in `script.js` (`heroBg.src`) and set in `style.css` (`.hero.has-hero-bg`). If missing, the navy gradient fallback is shown. |
| Favicon | `images/favicon.svg` | `index.html` and `404.html` `<head>` |
| Open Graph / social share image | `images/og-image.jpg` (1200 × 630 JPEG) | Referenced by `og:image`, `og:image:width/height`, `twitter:image` and JSON-LD `image` in `index.html`. Branded artwork with Adv. Jayakumar, the JK monogram and Chennai — replace it with your own branded card if preferred. |

Image recommendations: portrait **4:5** ratio (e.g. 640×800), social share image **1200 × 630** (1.91:1), hero background landscape.
All content images use `max-width: 100%; height: auto;`, have explicit `width`/`height`
(prevents layout shift) and `alt` text. Only the hero portrait is loaded eagerly; the About
portrait uses `loading="lazy"`. The small "insight" image tiles and the decorative icons are
inline SVG/CSS, so they need no image attributes. If you swap an insight tile for a real
`<img>`, give it `loading="lazy"`, `width`, `height` and `alt`.

---

## 4. Hero section

| Placeholder | Where to change (`index.html`) |
| --- | --- |
| Eyebrow: "Advocate · Madras High Court, Chennai" (done) | `<!-- EDIT: Hero eyebrow text -->` |
| Heading: "Adv. Jayakumar" (done) | `<!-- EDIT: Advocate name (hero heading) -->` (first line `Adv.` plain white, name in `<em>Jayakumar</em>` for the gold italic second line) |
| Tagline | `<!-- EDIT: Hero tagline -->` |
| Introduction paragraph | `<!-- EDIT: Hero introduction -->` |
| Primary button "Book a Consultation" (`#contact`) | `<!-- EDIT: Hero CTA buttons -->` |
| Secondary button "Practice Areas" (`#practice-areas`) | same block |
| Credentials: `10+` Years at the Bar · `500+` Matters Advised · `Chennai` Chambers | `<!-- EDIT: Hero credentials / counters -->` (`ul.hero__meta`) |
| Portrait & alt text | `<!-- EDIT: Hero portrait image -->` |
| Caption "Chambers · Chennai" | `<!-- EDIT: Portrait caption -->` |

---

## 5. Practice areas (cards overlapping the hero)

| Placeholder | Where to change (`index.html`) |
| --- | --- |
| Card 1 — Civil Law / "Property, family and civil disputes." / link / label | `<!-- EDIT: Practice area card 1 -->`, plus title/description/link comments inside it |
| Card 2 (gold, featured) — Criminal Law / "Bail, trial defence and appeals." | `<!-- EDIT: Practice area card 2 -->` |
| Card 3 — Corporate Law / "Contracts, compliance and advisory." | `<!-- EDIT: Practice area card 3 -->` |
| Card icons (inline SVG) | Inside each card (`.practice-card__icon svg`). To add/remove a card, copy or delete a whole `<li class="practice-card">` block; the grid adapts (1 col phone → 3 cols tablet+). |

The block itself has the id `practice-overview`; its heading "Practice Areas" is
screen-reader-only (`#practice-heading`).

---

## 5b. Areas of Practice (six-card grid after About)

The main "Areas of Practice" section (`<section id="practice-areas">`, directly after
About) is the target of the header/footer "Practice Areas" links and the hero
"Practice Areas" button.

| Placeholder | Where to change (`index.html`) |
| --- | --- |
| Gold eyebrow "Legal Services" | `<!-- EDIT: Practice Areas eyebrow text -->` |
| Heading "Areas of Practice" | `<!-- EDIT: Practice Areas heading -->` (`<em>Practice</em>` is the gold italic part) |
| Ornament line | `<span class="areas__ornament">` — color comes from `--gold` in `style.css` |
| Intro line | `<!-- EDIT: Practice Areas introduction line -->` |
| 6 cards (Civil Law, Criminal Law, Corporate Law, Property Law, Family Law, Documentation and Advisory) | Each `<li class="area-card reveal">` is marked `<!-- EDIT: Practice area N -->` with separate comments for the link, title and description |
| Card icons | Inline gold SVGs inside `.area-card__icon` (swap any icon or paste a new path) |
| "Learn more" arrow | `.area-card__more` inside each card; the whole card is the link (`href="#contact"` by default — point it to your own page or keep it as an enquiry link) |

Each card fades in as it scrolls into view (staggered slightly). If you add or remove
cards, copy or delete a whole `<li class="area-card reveal">` block; the grid adapts
(1 column mobile → 2 columns tablet → 3 columns laptop).

---

## 6. Trust strip

Four labels under the cards: `Experienced Counsel`, `Client Focused`, `Confidential`,
`Court Practice` — each marked `<!-- EDIT: Trust strip item N label -->`.
Icons are inline SVGs inside `.trust-item__icon`.

---

## 7. About section

| Placeholder | Where to change (`index.html`) |
| --- | --- |
| Portrait image + alt | `<!-- EDIT: About portrait image -->` (alt: "Adv. Jayakumar, Advocate, Madras High Court, Chennai") |
| Portrait badge "10+ Years in Chennai" | `<!-- EDIT: Experience badge -->` (number in `<strong>`, label in text) |
| Eyebrow "About the Advocate" | `<!-- EDIT: About eyebrow text -->` |
| Heading "Adv. Jayakumar: Trusted Counsel in Chennai" | `<!-- EDIT: About heading -->` |
| Bio paragraph 1 | `<!-- EDIT: About paragraph 1 -->` |
| Bio paragraph 2 | `<!-- EDIT: About paragraph 2 -->` |
| Four highlights (Civil and Corporate Matters; Criminal Defence; Property and Family Law; Contract Drafting and Advisory) | `<!-- EDIT: About highlights -->` (`ul.about__list`, check icon is inline SVG) |
| Button "Book a Consultation" | `<!-- EDIT: About CTA button -->` |
| Counters strip | `<!-- EDIT: Counters strip -->` inside `#about-counters` |

### Counters (animated once on scroll)

Each counter has three linked values — change **all three** per counter:

| Counter | `data-count` on `.counter__num` | `aria-label` on `<li class="counter">` | Visible `.counter__label` |
| --- | --- | --- | --- |
| 1 | `10` | `"10 years of practice"` | `Years of Practice` |
| 2 | `3` | `"3 courts of practice"` | `Courts of Practice` |
| 3 | `6` | `"6 practice areas"` | `Practice Areas` |

The number starts as `0` and counts up to `data-count` when the strip scrolls into view
(`script.js`, section 7). Keep the hero credentials ("10+ Years at the Bar") consistent
with counter 1.

---

## 8. Experience & Credentials (navy two-column band)

`<section id="experience">` sits directly after Areas of Practice. Left column is a career
timeline; right column holds education/enrolment cards; a "Courts of Practice" strip spans
the bottom. Every field is marked with an `EDIT:` comment.

| Placeholder | Where to change (`index.html`) |
| --- | --- |
| Left eyebrow "Career & Practice" | `<!-- EDIT: Experience eyebrow text -->` |
| Left heading "Professional Experience" | `<!-- EDIT: Experience heading -->` (`<em>Experience</em>` is gold italic) |
| Timeline (4 entries): year range, role/title, court or chamber, one-line description | Each `<li class="timeline__item reveal">` inside `ol.timeline`; every field has its own `<!-- EDIT: Timeline item N ... -->` comment (`2021 — Present` etc.) |
| Right eyebrow "Academics & Enrolment" | `<!-- EDIT: Education eyebrow text -->` |
| Right heading "Education and Enrolment" | `<!-- EDIT: Education heading -->` (`<em>Enrolment</em>` is gold italic) |
| Card 1: LL.B. degree title, year, college/university | `<!-- EDIT: Education card 1 ... -->` inside `ul.edu-cards` (currently "LL.B. — Bachelor of Laws", `2013`, "Dr. Ambedkar Government Law College, Chennai" — placeholder) |
| Card 2: Enrolment with State Bar Council — title, year, bar council + enrolment number | `<!-- EDIT: Education card 2 ... -->` (Bar Council of Tamil Nadu and Puducherry; the enrolment number is still a placeholder: `MS/1234/2014`) |
| Card 3: Certification & membership — title, year, association, certification note | `<!-- EDIT: Education card 3 ... -->` (currently "Madras High Court Advocates Association"; membership and certificate text are placeholders) |
| Courts of Practice strip: label + 3 badge labels (Madras High Court, District Courts, Tribunals) | `<!-- EDIT: Courts of Practice strip -->` and `<!-- EDIT: Courts badge 1..3 label -->`; badge icons are inline SVGs in `.court-badge__icon` |

- Timeline dots/icons are CSS/HTML only: gold line comes from `.timeline::before`, dots from
  `.timeline__item::before`; colours follow `--gold` / `--gold-light` / `--off-white-rgb`.
- Timeline items and education cards use the shared `.reveal` class and fade/slide in one
  after another with a small CSS stagger (`script.js` IntersectionObserver, section 7).
- To add or remove a timeline entry, copy/delete a whole `<li class="timeline__item reveal">`
  block; the vertical line adjusts automatically.

---

## 9. Insights / articles

`<section id="insights">` is the off-white "Articles and Updates" band after Experience.
It has a centered head (eyebrow "Legal Insights", heading "Articles and Updates",
gold ornament line, intro line) followed by three article cards.

| Placeholder | Where to change (`index.html`) |
| --- | --- |
| Eyebrow "Legal Insights" | `<!-- EDIT: Insights eyebrow text -->` |
| Heading "Articles and Updates" | `<!-- EDIT: Insights heading -->` (`<em>Updates</em>` is the gold italic part) |
| Gold ornament line | `<span class="section__ornament">` (shared with FAQ; color comes from `--gold`) |
| Intro line | `<!-- EDIT: Insights introduction line -->` |
| Article list (3 cards) | Each `<li class="insight-item reveal">` has its own `<!-- EDIT: Article N card -->`; copy or delete a whole block to add or remove one |

Inside each `article.insight-card`, every field has its own `EDIT:` comment:

| Field | Element |
| --- | --- |
| Image placeholder (gradient tile + inline SVG icon) | `.insight-card__media > .insight-card__media-inner > .insight-card__placeholder-icon` — swap the `<svg>` for an `<img loading="lazy" alt="...">` if preferred. Add `.insight-card__media--gold` to the media wrapper for the gold tile (currently on article 2). |
| Category tag | `.insight-card__tag` ("Property Law", "Criminal Law", "Corporate Law") |
| Title + link | `h3.insight-card__title a` (`href` currently `#contact`) |
| Two-line summary | `p.insight-card__text` (reserves two lines so dates align across cards) |
| Publication date | `time.insight-card__date` — display text and `datetime="YYYY-MM-DD"` |
| "Read more" link | `a.insight-card__link` (`href` currently `#contact`) |

Grid: 1 column on phones, 2 columns from 768px, 3 columns from 1024px. Hovering or
keyboard-focusing a card lifts it, turns its border gold and zooms the image tile slightly.

---

## 9b. FAQ accordion (navy band)

`<section id="faq">` sits directly after Insights and before Contact. It has a centered
head (eyebrow, heading, gold ornament line) and six accordion items.

| Placeholder | Where to change (`index.html`) |
| --- | --- |
| Eyebrow "Common Questions" | `<!-- EDIT: FAQ eyebrow text -->` |
| Heading "Frequently Asked Questions" | `<!-- EDIT: FAQ heading -->` (`<em>Questions</em>` is the gold italic part) |
| Question 1-6 | `<!-- EDIT: FAQ question N -->` inside each `.faq-item__trigger` (`.faq-item__question` span). Button ids `faq-trigger-1..6` and `aria-controls="faq-panel-1..6"` must stay unique. |
| Answer 1-6 | `<!-- EDIT: FAQ answer N -->` inside each `.faq-item__panel p`; panel ids `faq-panel-1..6` with `aria-labelledby="faq-trigger-1..6"` and `role="region"` |

**How the accordion works:** each trigger is a real `<button>` inside an `<h3>`, so
keyboard Enter and Space work natively and screen readers hear `aria-expanded`. The
handler in `script.js` (section 8) closes every other item before opening the clicked one
(one answer open at a time) and updates `aria-expanded` on the button plus `aria-hidden`
on the panel. The first item starts open (`class="faq-item is-open"`, `aria-expanded="true"`).
The open/close animation is the `.faq-item__panel` CSS grid row transition (`0fr` to `1fr`);
the `.faq-item__icon` gold plus rotates into a minus. To add or remove a question, copy or
delete a whole `<div class="faq-item">` block and renumber its ids, `aria-controls` and
`aria-labelledby`.

---

## 10. Contact section, consultation form & map

`<section id="contact">` sits directly after the FAQ on an off-white background. It has a
centered head, then two columns on laptops (left: contact info cards + "Chat on WhatsApp"
button; right: consultation form), followed by a full-width Google Maps embed.

| Placeholder | Where to change (`index.html`) |
| --- | --- |
| Eyebrow "Get in Touch" | `<!-- EDIT: Contact eyebrow text -->` |
| Heading "Book a Consultation" | `<!-- EDIT: Contact heading -->` (`<em>Consultation</em>` is the gold italic part) |
| Gold ornament line | `<span class="section__ornament">` (shared with Insights/FAQ; color comes from `--gold`) |
| Intro line | `<!-- EDIT: Contact introduction line -->` |
| Info card 1 — Office address | `<!-- EDIT: Contact info card 1 -->` and `<!-- EDIT: Office address -->` inside the first `.contact-card` (mirror in the footer) |
| Info card 2 — Phone (link + text) | `<!-- EDIT: Contact info card 2 -->` and `<!-- EDIT: Phone number — tel: link + displayed number -->` |
| Info card 3 — Email (link + text) | `<!-- EDIT: Contact info card 3 -->` and `<!-- EDIT: Email address — mailto: link + displayed email -->` |
| Info card 4 — Office hours | `<!-- EDIT: Contact info card 4 -->` and `<!-- EDIT: Office hours -->` |
| "Chat on WhatsApp" button | `<!-- EDIT: "Chat on WhatsApp" button -->` — the link is built from `WHATSAPP_NUMBER` in `script.js`; the `href` is a no-JS fallback and `data-whatsapp` holds the pre-filled greeting |
| Form title "Request a consultation" | `<!-- EDIT: Consultation form title -->` |
| Field labels & placeholders | `<!-- EDIT: Consultation form -->`, plus `<!-- EDIT: Full Name field placeholder -->`, `<!-- EDIT: Phone field placeholder -->`, `<!-- EDIT: Email field placeholder -->`, `<!-- EDIT: Message placeholder text -->` |
| Practice Area dropdown (6 options) | `<!-- EDIT: Practice Area options -->` inside `<select id="cf-practice">`: Civil Law, Criminal Law, Corporate Law, Property Law, Family Law, Documentation and Advisory — keep in sync with `#practice-areas` |
| Preferred Date field | `<!-- EDIT: Preferred Date field -->` — the earliest selectable date is set to today by `script.js`, and past dates are rejected |
| Consent checkbox text | "I understand this form is not a legal engagement" (inside `.form-check`) |
| Submit button text "Send via WhatsApp" | `<!-- EDIT: Form submit button text -->` |
| Disclaimer under the form | `<!-- EDIT: Form disclaimer -->` |
| Google Maps embed | `<!-- EDIT: Google Maps embed placeholder -->` — replace the `<iframe src="https://www.google.com/maps?q=...">` with your embed link (Google Maps → Share → Embed a map) and update its `title`. The iframe is full width, rounded (`.contact__map`), and lazy loaded (`loading="lazy"`) |

**How the form works:** it is front-end only. On submit, `script.js` (section 5) validates:

| Field | Rule | Error message shown under the field |
| --- | --- | --- |
| Full Name | Required, at least 2 characters | "Please enter your full name." / "(at least 2 characters)" |
| Phone | Required, exactly 10 digits after ignoring spaces/dashes; an optional `+91` / `91` country code is accepted | "Please enter a valid 10-digit phone number." |
| Email | Required, basic email format (`name@domain.tld`) | "Please enter a valid email address (e.g. name@example.com)." |
| Practice Area | Required (must pick one of the six options) | "Please select a practice area." |
| Preferred Date | Required, today or a later date | "Please choose a preferred date." / "Please choose today or a later date." |
| Message | Required | "Please briefly describe your matter." |
| Consent checkbox | Must be ticked | "Please confirm that you understand this form is not a legal engagement." |

Errors are written into the `.form-error` paragraph under each field, the field wrapper gets
`.is-invalid` and the input gets `aria-invalid="true"`; focus jumps to the first invalid field
and the messages clear as the visitor fixes each field. On a valid submit, `script.js` builds
a pre-filled message from the form data (Full Name, Phone, Email, Practice Area, Preferred
Date, Message) and opens `https://wa.me/<WHATSAPP_NUMBER>?text=...` in a new tab (same tab if
the pop-up is blocked), then shows a success message in `#form-status`. No data is stored.

**To change the WhatsApp number:** edit the single constant `var WHATSAPP_NUMBER = "919876543210";`
at the top of `script.js` (digits only, including country code, no `+` or spaces). Also update
the two fallback `href="https://wa.me/919876543210?text=..."` links in `index.html` (the
"Chat on WhatsApp" button and the floating WhatsApp button) so they match when JavaScript is off.

---

## 11. Footer

`<footer class="site-footer">` is a navy band with 4 columns on laptops (2×2 on tablets,
stacked on phones): brand + short line + social icons, quick links, practice areas, and
contact details. The bottom bar holds the copyright and the disclaimer. The floating WhatsApp
button and the back-to-top button sit at the bottom-right; the bottom bar reserves extra
right/bottom padding so they never cover its text.

| Placeholder | Where to change (`index.html`) |
| --- | --- |
| Brand (name, role, initials) | `<!-- EDIT: Footer brand -->` — keep in sync with the header |
| Short line (tagline) | `<!-- EDIT: Footer short line (tagline) -->` — keep in sync with the hero tagline |
| Social links (LinkedIn, Facebook, Instagram, X) | `<!-- EDIT: Social media links -->` and the per-icon comments `<!-- EDIT: LinkedIn / Facebook / Instagram / X profile link (placeholder) -->` — replace the platform home URLs with your own profile links and update each `aria-label` |
| Quick links | `<!-- EDIT: Footer quick links -->` — keep in sync with header navigation and section ids |
| Practice areas links (6) | `<!-- EDIT: Footer practice area links -->` — keep in sync with the six areas in `#practice-areas`; each links to `#practice-areas` |
| Contact details (address, phone, email, office hours) | `<!-- EDIT: Footer contact details -->` plus the per-item comments (`<!-- EDIT: Footer office address -->`, `<!-- EDIT: Footer phone number ... -->`, `<!-- EDIT: Footer email address ... -->`, `<!-- EDIT: Footer office hours -->`) — mirror the Contact section / top bar |
| Copyright line + year | `<!-- EDIT: Copyright line -->` — currently `© 2026 Adv. Jayakumar. All rights reserved.` (done) |
| Disclaimer | `<!-- EDIT: Footer disclaimer -->` — required text: "This website is for information purposes only and does not constitute solicitation or advertisement. The content should not be treated as legal advice." |
| Floating WhatsApp button | `<!-- EDIT: Floating WhatsApp button -->` — sits after the footer, fixed bottom-right on all screens. Link is built from `WHATSAPP_NUMBER` in `script.js`; `href` is a fallback; `data-whatsapp` holds the pre-filled greeting; `aria-label` is "Chat with chambers on WhatsApp" |

---

## 12. Navigation & CTAs (links)

- Header navigation (`ul.nav-list`) and footer quick links point to section ids:
  `#home`, `#about`, `#practice-areas`, `#experience`, `#insights`, `#contact`.
  `#practice-areas` is the six-card "Areas of Practice" section after About (the
  earlier three-card band overlapping the hero uses `#practice-overview`).
  `#faq` (the FAQ accordion) sits between `#insights` and `#contact`; it is included in
  the `sectionIds` array in `script.js` (so no nav link is falsely highlighted while it
  is in view) but is not listed in the header/footer link lists.
  If you rename a section id, update the matching `href`s in the header, footer and CTAs.
- If you add a new section, add its id to the `sectionIds` array in `script.js`
  (section 6, active-link highlighting) and the hero background/section smooth-scroll
  works automatically for any `href="#id"`.
- Call-to-action buttons ("Book a Consultation", "Schedule a Consultation" in the hero) currently
  scroll to `#contact` (`href="#contact"`). Replace with a booking URL if preferred.
- WhatsApp links: the "Chat on WhatsApp" button in the Contact section and the floating round
  WhatsApp button (after the footer, on all screens) are both driven by `var WHATSAPP_NUMBER` at
  the top of `script.js` and their `data-whatsapp` greetings. Update the constant once, plus the
  fallback `wa.me` hrefs in `index.html`.
- Back-to-top button appears after scrolling 600px (threshold + smooth scroll behaviour in
  `script.js`, section 9). It is positioned directly above the floating WhatsApp button on the
  right so the two never overlap; both are covered by the mobile-menu scrim while the menu is open.

---

## 13. Theme — colors, fonts and spacing

All design tokens are at the top of `style.css` in `:root`. Change them once there:

- **Colors (RGB triplets + named colors):** `--navy-rgb`, `--navy-deep-rgb`,
  `--navy-soft-rgb`, `--gold-rgb`, `--off-white-rgb`, `--white-rgb` drive the derived
  `--navy`, `--navy-deep`, `--navy-soft`, `--gold`, `--off-white`, `--white` and every
  `rgba(var(--…-rgb), alpha)` tint. Supporting colors: `--gold-light`, `--gold-ink`,
  `--gold-shade`, `--gold-bronze`, `--gold-card`, `--gold-card-mid`, `--cream`, `--paper`,
  `--surface-input`, `--footer-bg`, `--hero-top`, `--navy-light`, `--text`, `--muted`,
  `--muted-2`, `--faint`, `--placeholder`, `--brown`, `--dot`, `--success`, `--error`,
  `--whatsapp`, `--whatsapp-dark` (floating WhatsApp button + "Chat on WhatsApp" button).
- **Contrast-tuned values (WCAG AA):** `--gold-ink: #7E6410` (gold text on paper/white),
  `--muted-2: #646E80`, `--faint: #687283` (small grey text, form disclaimer) and
  `--placeholder: #6B7482` (form placeholders on white). These were darkened from lighter
  shades so small text passes 4.5:1 — keep them dark if you re-theme, or re-check contrast.
  Gold on navy bands uses `--gold-light: #E3C766` / `--gold: #C9A227`.
- **Focus ring:** `:focus-visible` is navy on light surfaces and `--gold-light` on dark
  surfaces (top bar, hero, trust strip, about counters, Experience, FAQ, footer, floating
  buttons, skip link, 404 page). If you add a new dark section, add it to the gold-ring
  selector list near the top of `style.css` (section 2).
- **Minimum type size:** all visible text resolves to at least **12px** (`0.75rem`) at
  every breakpoint (320px upward); the body base stays `1rem`.
- **Fonts:** `--font-display` (headings) and `--font-body` (body). Remember to update the
  Google Fonts `<link>` in `index.html` if you change families.
- **Spacing scale:** `--space-1` … `--space-16`. **Layout:** `--container`,
  `--container-pad`, `--section-pad-y`, `--nav-h`, `--topbar-h`, `--card-overlap`.
  **Sizes:** `--touch` (44px minimum touch target), `--btn-h`, `--icon-sm`,
  `--icon-md`, `--icon-lg`, `--radius-xs`, `--radius-sm`, `--radius-round`,
  `--float-size` / `--float-offset` (floating WhatsApp button size and corner offset).
  **Motion:** `--ease`, `--dur`.

A few colors are hard-coded outside `:root` on purpose and need manual updates if the
palette changes:

- `index.html` and `404.html` → `<meta name="theme-color" content="#0B1F3A">`
- `style.css` → the `.form-select` chevron data-URI (encodes `#0B1F3A`)
- `style.css` → `.btn--whatsapp` box-shadow uses `rgba(23, 132, 74, …)` (mirrors `--whatsapp`)
- `images/portrait-placeholder.svg`, `images/favicon.svg` and `images/og-image.jpg` (artwork colors)
- `404.html` → the inline Google Fonts link (keep in sync with `index.html`)

Housekeeping note: unused CSS from earlier drafts (`.stats-grid`, `.stat-card*`,
`.experience-cta*`, `.section__head--row`, `.section__head-note`, `.section__lead--light`)
has been removed from `style.css`. The only stylesheet is `style.css`, and the only script
is `script.js`, loaded once at the end of `<body>` with `defer` in `index.html`
(`404.html` intentionally loads no script). The tiny inline script in the `<head>` only
adds the `js` class to `<html>` so scroll-reveal styles don't hide content when JS is off.

---

## 14. Responsive behaviour (mobile-first)

Breakpoints are mobile-first (`min-width`) in `style.css`:

| Range | Target | Highlights |
| --- | --- | --- |
| base (320px+) | small phones | Single column everywhere, stacked/compact counters, 2×2 trust strip, hamburger menu, full-width hero buttons, 1-col contact (info cards stacked above the form), 1-col form fields, stacked footer; floating WhatsApp button (56px, bottom-right) with back-to-top stacked above it; Experience columns stack with the timeline line on the left. **Below 480px** the decorative top-bar icons and the header brand tagline are hidden (the tagline reappears from 480px up) and the top bar is centered so the full phone number and email fit at 12px; 404 page buttons stack full-width. |
| `480px+` | phones | Brand role appears, hero buttons go inline, credentials row with dividers, 2-col form rows, larger portrait, 404 page buttons sit side by side |
| `768px+` | tablets | 3-col hero practice cards, 4-col trust strip with dividers, 2-col Areas of Practice cards, Experience becomes two balanced columns (timeline left / education right) with Courts of Practice on one row, 2-col Insights article cards, 3-col counters, 2-col About highlights, 2×2 footer columns, floating buttons grow to 60px; hamburger menu still shown |
| `1024px+` | laptops | Full horizontal navigation on one line (hamburger hidden; between 1024–1199px the header tagline is hidden and the hero credentials use slightly tighter spacing so the links, "Book a Consultation" and all three credentials fit without shrinking text), 2-col hero with tall hero, 2-col About, 3-col Areas of Practice cards, 2-col Experience with wider timeline column, 3-col Insights article cards, 2-col contact (info cards + WhatsApp button on the left, form on the right), 4-col footer |
| `1200px+` | desktops | Roomier navigation spacing and the header tagline reappears; layout unchanged from 1024px |
| `1440px+` | large screens | Wider container (1280px) and a little extra section/card spacing |
| `1920px+` | wide screens | Same 1280px container, centered with generous outer margins; no element stretches edge to edge |

- All buttons/links key controls have a minimum 44px touch height (`--touch`); form inputs
  are at least 48px tall (`--btn-h`) and use real `<label for>` elements, `aria-describedby`
  error links and `aria-invalid` states. The floating WhatsApp button links have a 56–60px
  round target and the back-to-top button is 44–48px.
- The Contact section's Google Maps iframe is `loading="lazy"`, full width and clipped to
  rounded corners (`.contact__map`).
- Images are `max-width: 100%`; only the About portrait is lazy-loaded (the hero portrait
  stays eager); both have `alt` text, explicit `width`/`height` and `decoding="async"`.
- `prefers-reduced-motion: reduce` disables reveals (including timeline items/cards),
  counters animation and smooth scroll.
- The mobile menu uses the hamburger below 1024px and the full menu at 1024px and above.
- Audited at **320, 390, 768, 1024, 1440 and 1920 px**: no horizontal scrolling, no text
  smaller than 12px, the floating WhatsApp and back-to-top buttons never overlap each other
  or cover the footer, and the page remains usable down to 300px.
- `404.html` uses the same responsive header (brand + "Go Home"), stacked buttons on
  phones, side-by-side buttons from 480px, and a single-column centered footer.

---

## 15. Final checks after replacing content

1. Search `index.html` and `404.html` for `EDIT:` and confirm every marker has been reviewed.
2. Search the project for `manikandan2815.github.io` and `replace with the real domain`
   and replace **every** URL with your live domain: canonical, `og:url`, `og:image`,
   `twitter:image`, JSON-LD (`@id`, `url`, `image`, `logo`) in `index.html`, the
   `Sitemap:` line in `robots.txt` and the `<loc>` in `sitemap.xml`. Also search for
   `example.com` and replace the placeholder email `adv.jayakumar@example.com`
   (footer/contact/top bar/JSON-LD), the form placeholder `you@example.com` (optional)
   and the four social link placeholders (LinkedIn, Facebook, Instagram, X). Then
   update `<lastmod>` in `sitemap.xml`.
   Note: the identity rebrand is **done** — Adv. Jayakumar, Madras High Court, Chennai.
   No old name, city or monogram placeholders remain anywhere in the project (the
   remaining `example.com` hits are the placeholder email and the form hint only).
3. `images/og-image.jpg` and `images/favicon.svg` are already branded for Adv.
   Jayakumar (JK monogram, Chennai). Replace `images/og-image.jpg` with your own
   1200 × 630 share image if preferred, and replace `images/advocate-portrait.png` with
   the real portrait. Confirm the About/hero fallback placeholder is no longer shown.
4. Check the phone/email/address/office hours in all places (top bar, Contact section,
   footer, JSON-LD). Set the WhatsApp number in two places: `WHATSAPP_NUMBER` at the top of
   `script.js` **and** the fallback `wa.me` hrefs on the "Chat on WhatsApp" and floating
   WhatsApp buttons in `index.html`.
5. Replace the Google Maps iframe `src` with your chambers' embed link and the four footer
   social placeholder URLs with your profiles. After that, add the same profile URLs to the
   JSON-LD `"sameAs"` array.
6. Validate the structured data at <https://validator.schema.org/> and the sharing preview
   with Facebook Sharing Debugger / LinkedIn Post Inspector / X Card Validator (they cache
   previews — re-scrape after changes).
7. View the site at 320, 390, 768, 1024, 1440 and 1920 px wide: no horizontal scrolling, menu
   works (hamburger below 1024px, full nav at 1024px+), counters animate once, leaving the
   contact form empty shows an error under each required field, a valid submit opens
   WhatsApp with the pre-filled message and shows the success note, the floating WhatsApp
   button stays bottom-right without covering footer text, the back-to-top button appears
   after scrolling, and the footer columns stack neatly on mobile.
8. Keyboard check: press Tab from the top of the page — the first stop is the "Skip to
   content" link, every link/button/field shows a visible focus ring, the mobile menu opens
   with Enter/Space, the FAQ accordion works with Enter/Space, and focus is never trapped.
9. Open `404.html` directly (and test an unknown URL on your host once deployed): the page
   renders with the header, message, "Go Home" and "Book a Consultation" buttons, and the
   copyright/disclaimer footer; both buttons navigate correctly.
