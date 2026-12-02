# Discount Buddy — Website

Standalone marketing website for the **Discount Buddy** app (a MarkitUp Group venture).
Plain HTML, CSS and JavaScript — no framework and no build step. Host it on any static host
(Netlify, Vercel, Cloudflare Pages, S3, cPanel, Nginx, etc.).

**All content is live.** Restaurants, deals, reviews, cities, cuisines, FAQs, stats, social links
and the Spin to Win wheel are loaded from the Django backend's public website API
(`/api/web/v1/…` — see `Discount-Buddy/docs/WEBSITE_API.md` in the backend repo). Contact,
partner and newsletter/waitlist forms post to the same API and are managed in
Django admin → **Website**. There is no sample or dummy data in this repo.

## Run locally

```powershell
# backend (from the Discount-Buddy repo, DJANGO_DEBUG=True)
python manage.py runserver 127.0.0.1:8000
# website
python -m http.server 5520 --directory "Discount Buddy Website"
```

Then open http://localhost:5520. With `DJANGO_DEBUG=True` the backend accepts any `localhost`
origin. (Opening `index.html` from disk won't work: browsers block API calls from `file://`.)

## API base URL

Resolved in `assets/js/data.js`, first match wins:

1. `<meta name="db-api-base" content="https://api.example.com">` in a page's `<head>`
2. `window.DB_API_BASE = "…"` set before `data.js`
3. On `localhost` / `127.0.0.1` → `http://127.0.0.1:8000`
4. Otherwise → `https://discountbuddy.markitupgroup.com`

## Pages

| Page | File |
|---|---|
| Home (featured deals, cities, reviews, spin wheel — all live) | `index.html` |
| Restaurants (city + cuisine filters, search, open now, sort incl. nearest, favourites, pagination) | `restaurants.html?city=london&cuisine=pizza` |
| Restaurant detail (live deals, menu, reviews, hours, info, similar places) | `restaurant.html?slug=<restaurant-slug>` (old `?id=` links still work) |
| How it works | `how-it-works.html` |
| Pricing | `pricing.html` |
| Become a partner (lead form → API) | `partners.html` |
| FAQ (from Django admin) | `faq.html` |
| About, Contact (form → API), Careers, Blog + 3 articles | `about.html`, `contact.html`, `careers.html`, `blog*.html` |
| Legal | `privacy.html`, `terms.html`, `cookies.html` |
| 404 | `404.html` |

## Structure

```
assets/
  css/styles.css   Design system (colours & fonts match the Flutter app: lib/design/app_colors.dart)
  js/data.js       Configuration only: API base URL + bootstrap store links
  js/main.js       API client, shared header/footer, home, listing, detail, FAQs, forms, cookie banner
  img/             Logo, icons, app screenshot
```

The header and footer are injected by `main.js`, so nav changes are made in one place.
Favourites are stored per browser (localStorage) by restaurant slug.

## Before going live — checklist

1. **Backend.** Deploy the backend `website` app: `pip install -r requirements.txt`,
   `python manage.py migrate` and restart Django. CORS already allows
   `https://discountbuddyapp.co.uk` and `https://www.discountbuddyapp.co.uk` (override with `WEBSITE_ORIGINS`).
2. **Site settings.** In Django admin → Website → Site settings, add your social profile URLs
   (blank ones are hidden) and check the store links and contact emails.
3. **Domain.** Live at `https://discountbuddyapp.co.uk` (`robots.txt` and `sitemap.xml` use it);
   redirect `www` to the apex (or the reverse) at the host.
4. **Legal pages** are templates — have them reviewed before publishing.
5. **404.** Configure your host to serve `404.html` for missing pages.
6. **Analytics.** The cookie banner stores the choice in `localStorage` (`db_consent`). Load your
   analytics script only when `level === "all"`.

If the API can't be reached, pages show a retry message, and the partner/contact forms fall back
to a pre-filled email so no lead is lost.

## External resources

- Google Fonts (Poppins, Inter)
- Unsplash image CDN for blog cover photos (fall back to emoji tiles if they fail)
- `qrcode-generator@1.4.4` from cdnjs for the "scan to download" QR codes (hidden if it fails)
