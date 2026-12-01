# Discount Buddy — Website

Standalone marketing website for the **Discount Buddy** app (a MarkitUp Group venture).
Plain HTML, CSS and JavaScript — no framework and no build step. Host it on any static host
(Netlify, Vercel, Cloudflare Pages, S3, cPanel, Nginx, etc.).

## Run locally

```powershell
python -m http.server 5520 --directory "Discount Buddy Website"
```

Then open http://localhost:5520. (Opening `index.html` directly from disk also works, but a local
server is closer to production.)

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Restaurants (city + cuisine filters, search, sort, favourites, pagination) | `restaurants.html?city=london&cuisine=pizza` |
| Restaurant detail (deals, menu, reviews, hours, similar places) | `restaurant.html?id=<restaurant-id>` |
| How it works | `how-it-works.html` |
| Pricing | `pricing.html` |
| Become a partner (lead form → backend) | `partners.html` |
| FAQ (diners / restaurants / account tabs) | `faq.html` |
| About, Contact, Careers, Blog + 3 articles | `about.html`, `contact.html`, `careers.html`, `blog*.html` |
| Legal | `privacy.html`, `terms.html`, `cookies.html` |
| 404 | `404.html` |

## Structure

```
assets/
  css/styles.css   Design system (colours & fonts match the Flutter app: lib/design/app_colors.dart)
  js/data.js       ALL editable content: store links, email, cities, cuisines, restaurants, reviews, FAQs
  js/main.js       Shared header/footer, filters, detail page, forms, cookie banner, spin wheel
  img/             Logo, icons, app screenshot, avatars
```

The header and footer are injected by `main.js`, so nav changes are made in one place.

## Before going live — checklist

1. **Replace sample content in `assets/js/data.js`.**
   - `restaurants` are demo listings (names, deals and ratings are illustrative).
   - `reviews` are illustrative — swap in genuine App Store / Google Play reviews.
   - `config.socials` point to the platforms' home pages — add your real profile URLs.
2. **Domain.** Replace `YOUR-DOMAIN` in `robots.txt` and `sitemap.xml`; optionally add
   `<link rel="canonical">` and absolute `og:image` URLs.
3. **Partner form CORS.** `partners.html` POSTs to the existing Django endpoint
   `POST https://discountbuddy.markitupgroup.com/user/api/restaurants/partner-requests` (no trailing slash)
   (fields: `restaurant_name, contact_name, email, phone, city_name, website, comments`).
   CORS is configured in the backend (`discount_buddy/settings.py`, `django-cors-headers`) and only
   covers the public `/api/restaurants/` and `/user/api/restaurants/` paths. Set the website's origin
   on the server, then restart Django:
   ```
   CORS_ALLOWED_ORIGINS=https://your-website-domain,https://www.your-website-domain
   ```
   `http://localhost:5520` is allowed automatically when `DJANGO_DEBUG=True`. If the request still
   fails, the form falls back to a pre-filled email so no lead is lost.
4. **Legal pages** are templates — have them reviewed before publishing.
5. **404.** Configure your host to serve `404.html` for missing pages.
6. **Analytics.** The cookie banner stores the choice in `localStorage` (`db_consent`). Load your
   analytics script only when `level === "all"`.

## Optional next step: live restaurant data

The backend already exposes public, unauthenticated endpoints (`/user/api/restaurants/cities`,
`/user/api/restaurants/cuisines`, `/user/api/restaurants/restaurants/`). Once CORS is enabled,
`data.js` can be switched to fetch these instead of the sample arrays.

## External resources

- Google Fonts (Poppins, Inter)
- Unsplash image CDN for food photos (images fall back to emoji tiles if they fail)
- `qrcode-generator@1.4.4` from cdnjs for the "scan to download" QR codes (hidden if it fails)
