# Axlehouse Auto Service — portfolio demo (Grok Sites)

Static, mobile-first sample website for **Axlehouse Auto Service**, a *fictional* independent auto repair shop in the Railspur area of **Dunhurst** (a fictional town). Built as a portfolio demo for [Grok Sites](https://gs-groksites.pages.dev).

Plain HTML/CSS/JS. No build step. **Demo only** — every page is `noindex, nofollow`. A slim banner and footer line state that this is a demo and that the business is fictional.

Live: https://gs-demo-auto.pages.dev  
Cloudflare Pages project: `gs-demo-auto`  
GitHub: https://github.com/brandlancaster/groksites-client-demo-auto

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, expectations, services, visit steps, sample testimonial, specials teaser |
| `services.html` | Diagnostics, brakes, oil & filters, air conditioning, engine work, and inspections |
| `why.html` | Why us, how a visit works, and sample parts-and-labor warranty terms (`#warranty`) |
| `schedule.html` | Appointment request form (year, make, model, service, preferred time) |
| `specials.html` | Sample retail coupons and a sample fleet program (`#fleet`) |
| `contact.html` | Sample address and hours, map placeholder, short message form |
| `404.html` | Not-found page (Cloudflare Pages serves it automatically) |
| `styles.css` | Shared styles. Theme colors are CSS variables in `:root` |
| `script.js` | Mobile menu, sample form confirmation, footer year |
| `favicon.svg`, `og-image.jpg` | Icon and 1200×630 social preview |
| `images/` | Generated sample photographs (optimized WebP). Source JPEGs live in `images/src/` and are not deployed |

Preview locally:

```bash
python3 -m http.server 8992
```

Then open http://127.0.0.1:8992/

## How to edit

**Colors and typography.** Change the CSS variables at the top of `styles.css` (`--ink`, `--bg`, `--graphite`, `--amber`, `--steel`, and the font stacks `--font` / `--display` / `--mono`). The site uses Barlow Condensed, IBM Plex Sans, and IBM Plex Mono from Google Fonts, with system-ui fallbacks.

**Copy.** Edit the HTML files directly. Header, nav, and footer are repeated on every page — if you change a nav label, phone number, or email, update all seven HTML files.

**Forms.** `#schedule-form` and `#contact-form` are front-end only. In `script.js`, the submit handler prevents the default action and shows a sample confirmation. Nothing is sent. To wire a form later, replace that handler with a form service or backend.

**Sample content.** Testimonials are labeled “Sample testimonial.” Hours, prices, coupon codes, and warranty terms are marked as samples. This demo does not invent a license number, certification badge, years in business, or staff names. Phone `(555) 555-0184`, email `hello@axlehouse.example.com`, and the Railspur Road address are placeholders.

**Photographs.** Replace files in `images/` with real, approved shop photos (keep the same filenames, or update the `src` attributes). Keep images reasonably small; the current WebP files are resized for a fast static site. Originals can be stored in `images/src/` (gitignored).

**Map.** The contact page uses a stylized SVG placeholder, not a live map embed. Replace `.map-ph` on `contact.html` with a real map only when a real address is approved.

## Fictional business details

- **Name:** Axlehouse Auto Service
- **Location:** Railspur, Dunhurst (fictional)
- **Address:** 216 Railspur Road, Dunhurst
- **Phone:** (555) 555-0184
- **Email:** hello@axlehouse.example.com
- **Palette:** graphite `#1C2127`, concrete `#EEF0F3`, ink `#16191D`, amber `#D3941A`, steel `#3D4A55`

**Photographs on GitHub.** `images/*.webp` and `og-image.jpg` are committed in this repo and deployed to Cloudflare Pages.

## Deploy notes

This repo is static and can be published from the repo root (no output directory). Do not deploy `_preview/` or `images/src/`. A custom 404 should point at `404.html`.
