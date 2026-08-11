# Yolo Cafe — Cafe Website

A polished, production-quality demo website built for **Yolo Cafe**, a cafe in Ismailia, Egypt.

> **Demo / pitch site.** No real menu items, prices, social media accounts, or specific claims have been fabricated. Every replaceable field is clearly marked.

---

## 📁 File overview

| File | What it is | When to edit it |
| --- | --- | --- |
| `index.html` | **Arabic (default).** All page content + structured data (JSON-LD) | When you want to change Arabic text, the menu, hours, or SEO/structured data |
| `en.html` | **English** mirror of the site (same content, same structure) | When you want to change the English text |
| `styles.css` | All visual styling (incl. RTL + Arabic-font overrides) | When you want to change colours, fonts, spacing, or layout |
| `main.js` | Mobile menu, scroll animations, sticky header, language persistence | Rarely — only if you want to change interactions |
| `README.md` | This file | — |

There is **no build step**. Open `index.html` directly in a browser to preview, or upload all files to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, etc.).

> **Note on the two files:** `index.html` is `<html lang="ar" dir="rtl">` (Arabic, right-to-left) and is the default landing page. `en.html` is `<html lang="en" dir="ltr">` (English). Keep the two in sync when you edit content — both carry a full copy of every section.

---

## 🌐 Languages (Arabic default + English)

The site ships bilingual:

- **`index.html` — Arabic (default).** Loads with `dir="rtl"`; Arabic web fonts (Tajawal + El Messiri) load automatically. RTL mirroring + Arabic typography live in `styles.css` under the `/* 22. RTL OVERRIDES */` block.
- **`en.html` — English.** Standard LTR.

**Switching:** every page has a language button in the desktop nav and inside the mobile menu (a globe/العربية / English tile). Clicking it:

1. saves the choice to `localStorage` (`adore-lang` = `ar` | `en`), and
2. navigates to the matching file.

On the next visit, a tiny `<head>` script reads that stored value and silently redirects to the visitor's last-chosen language — so the default (Arabic) shows for first-time visitors, and returning visitors land on whatever they picked.

> To change which language is the *default* for brand-new visitors, swap which file is the "entry": keep `index.html` as Arabic (recommended for an Egyptian audience) or rename/repoint as needed. The redirect logic in both files' `<head>` keeps them in sync.

**Editing copy in both languages:** the two files are independent copies. When the real menu, hours, or wording are finalised, make the same change in *both* `index.html` and `en.html` (and the JSON-LD block in each). The language button and persistence logic don't need touching.

---

## ✏️ Edit-by-section guide

> Tip: open `index.html` in any text editor and use **Find & Replace** (`Ctrl/Cmd + F`) with the placeholders below.

### 1. Business name & tagline
Search for: `Yolo Cafe`

- Hero `<h1>` and the `Y` wordmark in the header and footer
- Page `<title>` and meta description (top of file, inside `<head>`)
- Footer copyright

### 2. Phone, WhatsApp, links
Search the file for: `201284562334` and `0128 456 2334`

- Replace with the new number (Egypt format: `+20` + 10-digit mobile, drop leading 0)
- Update the `tel:` href, the `wa.me/` link, the JSON-LD `telephone`, the visible number in header / hero / contact / footer

### 3. Address
Search for: `J76V+C8C` and `Ismailia`

- Section: Location card address
- Section: Footer address
- Section: Google Maps iframe `src=` and the two `<a href=…>` "Get Directions" / "View on Google Maps" buttons (the site uses the Plus Code `J76V+C8C Ismailia Egypt`)

### 4. Opening hours
The site ships with **dummy** opening hours (a day-by-day table in the `.hours-card` block) in **both** `index.html` and `en.html`, plus an `openingHoursSpecification` in the JSON-LD. These are placeholder values for the demo — replace them with the real hours when confirmed.

Each `<div class="hours-row">` row represents one day. Edit the times (and add/remove days) in **both** files and update the JSON-LD to match.

> ⚠️ Confirm actual opening hours with the business before going live.

### 5. Menu
The site ships with a **dummy** menu (cafe drinks, cold drinks, desserts, and light bites) in **both** `index.html` (Arabic) and `en.html` (English). These are placeholder items/prices for the demo — swap them for the real menu when ready.

- Each `<div class="menu-category">` block is one category (heading in `<h3>`)
- Each `<li class="menu-item">` is one item
- The `<h4>` is the item name, `<span class="menu-price">` the price, `<p class="menu-desc">` the description
- The dotted leader between name and price is `<span class="menu-dots">`
- To add an item: copy a `<li class="menu-item">…</li>` block inside the same `<ul class="menu-list">`

> ⚠️ Edit **both** `index.html` and `en.html` to keep them in sync.

### 6. Photography
Search for: `https://images.unsplash.com/`

There are seven Unsplash images used as demo photography. Replace any URL with your own hosted image.

Recommended image sizes (Unsplash gives you a CDN with on-the-fly resizing):

| Slot | Current URL | Suggested size |
| --- | --- | --- |
| Hero | `photo-1517248135467-4c7edcad34c4` | ≥ 1920×1080, landscape |
| About | `photo-1414235077428-338989a2e8c0` | ≥ 1200×1500, portrait |
| Gallery × 6 | see file | ≥ 1200×1200, square or landscape |

> 💡 For best performance, export photos as `.webp` and host them yourself before going live.

### 7. Reviews
Search for: `<article class="review-card">` and `Google review`

Each `<article>` is one review card:

- `<h3 class="review-card-title">` — short title (e.g., "Great food, well worth returning for.")
- `<p class="review-card-body">` — short summary, with a bold "Summary of customer feedback:" prefix
- `<p class="review-card-source">` — attribution (e.g., "— Ahmed M. · Google review")

> ⚠️ The current reviews are clearly labelled as **summaries** of recurring themes, not direct quotes. When the business is signed on, replace them with real quotes from real customers — with their permission.

### 8. SEO & structured data
Near the top of `index.html`, inside `<head>`:

- `<title>` — sets browser tab + Google title
- `<meta name="description">` — sets Google snippet
- Open Graph + Twitter tags — used when sharing on social media
- The JSON-LD block (`@type: Restaurant`) — used by Google for the "Knowledge Panel" / map result

**To enable exact coordinates on the map (recommended):**

```jsonc
"geo": {
  "@type": "GeoCoordinates",
  "latitude": "30.6042",
  "longitude": "32.2727"
}
```

(Use Google Maps → right-click the pin → "What's here?" to get precise numbers.)

### 9. Logo
The current "logo" is a simple `<span class="brand-mark">Y</span>` letterform circle.

To replace with a real logo:

1. Save your logo as `logo.svg` next to `index.html`
2. Replace the `<span class="brand-mark">A</span>` with:
   ```html
   <img src="logo.svg" alt="Yolo Cafe" class="brand-logo" width="38" height="38" />
   ```
3. Add this to `styles.css`:
   ```css
   .brand-logo { width: 38px; height: 38px; border-radius: 50%; }
   ```

### 10. Colours & fonts
All colours and fonts are defined as CSS custom properties at the top of `styles.css` under `:root { … }`. Change those values to rebrand the whole site in one place.

---

## 🚀 Deployment

### Option A — Netlify Drop
1. Visit [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `Yolo Cafe` folder onto the page
3. Done — you get a live URL

### Option B — GitHub Pages
1. Create a repo, push these files
2. Settings → Pages → Deploy from `main` branch, `/` root
3. Live in ~30 seconds

### Option C — Any web host
Upload `index.html`, `styles.css`, `main.js` to the web root. No build step.

---

## ♿ Accessibility built in

- Semantic landmarks: `<header>`, `<main>`, `<footer>`, `<nav>`, `<address>`, `role="list"` / `role="row"`
- Skip-to-main link (press Tab once on load to reveal)
- Visible keyboard focus styles
- `prefers-reduced-motion` honoured throughout
- Alt text on all informative images
- `aria-expanded` on the mobile menu, `aria-label`s on icon-only buttons
- High colour-contrast typography (WCAG AA on body text)

---

## 🔧 Browser support

Modern evergreen browsers: Chrome, Edge, Firefox, Safari (last 2 versions). Uses standard CSS (Grid, custom properties, clamp), no polyfills required.

---

## ❓ FAQ

**Q: I don't have a real menu yet — is this OK to show clients?**
A: Yes. The menu and opening hours are pre-filled with **dummy** items, prices, and times (clearly placeholder values for the demo). Replace them in both `index.html` and `en.html` when the business supplies real details.

**Q: Can I add a real online reservation widget?**
A: Yes — once you pick a provider (OpenTable, Resy, Calendly, WhatsApp booking, etc.), paste its embed code into a new section between `#reviews` and `#location` in `index.html`.

**Q: How do I add social media?**
A: Only once the business confirms the actual handles. The site intentionally ships with **no social icons** to avoid fake links. When ready, add them in the footer `<div class="footer-cols">` block, just before `</div>`.

**Q: The map shows a generic area — how do I get the exact pin?**
A: The current embed uses a Google Maps *search* URL (no API key needed). For a precise pin:
1. Open Google Maps, search the business
2. Click "Share" → "Embed a map" → copy the `<iframe>` code
3. Replace the `<div class="location-map">` `<iframe>` in `index.html` with that code

---

Made for Yolo Cafe · Demo pitch site · Built with semantic HTML, mobile-first CSS, and zero dependencies.
# yolo-cafe
