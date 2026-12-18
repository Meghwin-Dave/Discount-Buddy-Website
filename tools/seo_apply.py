"""Apply the keyword map to every page head of the Discount Buddy website and write SEO_KEYWORDS.md."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(sys.argv[1])
SITE = "https://discountbuddyapp.co.uk"
API = "https://discountbuddy.markitupgroup.com"
OG_IMAGE = f"{SITE}/assets/img/og-image.jpg"
PUBLISHED = "2026-12-02"
APP_STORE = "https://apps.apple.com/gb/app/discount-buddy-deals/id6760362068"
PLAY_STORE = "https://play.google.com/store/apps/details?id=com.discountbuddy.app"

# page -> keyword map. title <= 60 chars, description <= 160 chars.
PAGES = {
    "index.html": dict(
        path="/", crumb=None, intent="Commercial / navigational",
        primary="restaurant deals app",
        secondary=["restaurant deals near me", "2 for 1 restaurant deals", "restaurant discounts UK", "eat out for less", "dining discount app", "restaurant offers"],
        title="Restaurant Deals & 2-for-1 Offers Near You | Discount Buddy",
        desc="Save on eating out with Discount Buddy: exclusive restaurant deals, 2-for-1 offers, discounts and digital loyalty cards across the UK. Free on iPhone & Android.",
        eyebrow="Free restaurant deals app · UK",
    ),
    "restaurants.html": dict(
        path="/restaurants.html", crumb="Restaurants", intent="Commercial / local",
        primary="restaurant deals near me",
        secondary=["restaurant deals [city]", "restaurant offers London", "2 for 1 dining", "[cuisine] restaurant deals", "food deals today"],
        title="Restaurant Deals & Discounts Near You | Discount Buddy",
        desc="Browse restaurants with live deals: 2-for-1 mains, money off the bill, combos and free extras. Filter by city and cuisine, then redeem free in the app.",
    ),
    "restaurant.html": dict(
        path="/restaurant.html", crumb=None, intent="Local / transactional",
        primary="[restaurant name] deals",
        secondary=["[restaurant name] offers", "[restaurant name] menu", "[restaurant name] [city]", "[restaurant name] discount code"],
        title="Restaurant deals | Discount Buddy",
        desc="Live deals, menu, opening hours and reviews for this restaurant on Discount Buddy.",
        dynamic=True,
    ),
    "how-it-works.html": dict(
        path="/how-it-works.html", crumb="How it works", intent="Informational",
        primary="how restaurant discount apps work",
        secondary=["how to redeem restaurant deals", "restaurant deal QR code", "book a table and save", "restaurant loyalty app"],
        title="How Discount Buddy Works: Find, Book & Save on Dining",
        desc="Find a restaurant, pick a deal, reserve a table and redeem with a QR code. See how Discount Buddy's deals, loyalty cards and Spin to Win work.",
    ),
    "pricing.html": dict(
        path="/pricing.html", crumb="Pricing", intent="Commercial investigation",
        primary="free restaurant discount app",
        secondary=["restaurant discount app no subscription", "dining card alternative", "free dining deals", "restaurant membership free"],
        title="Free Restaurant Deals App, No Subscription | Discount Buddy",
        desc="Discount Buddy is free for diners: no subscription, no membership card, no hidden fees. Restaurants can join as founding partners with a free promo reel.",
    ),
    "partners.html": dict(
        path="/partners.html", crumb="For restaurants", intent="B2B commercial",
        primary="get more customers for my restaurant",
        secondary=["restaurant marketing app", "list my restaurant", "fill empty restaurant tables", "restaurant loyalty programme", "restaurant promotion platform UK"],
        title="List Your Restaurant & Get More Customers | Discount Buddy",
        desc="Fill quiet tables and turn first-time diners into regulars. Offers you control, table requests, digital loyalty cards and a merchant dashboard. Join free.",
        eyebrow=None,
    ),
    "faq.html": dict(
        path="/faq.html", crumb="FAQ", intent="Informational / support",
        primary="Discount Buddy FAQ",
        secondary=["how to redeem a restaurant deal", "is Discount Buddy free", "restaurant loyalty card app", "spin to win app"],
        title="Discount Buddy FAQ: Deals, Bookings & Loyalty Cards",
        desc="Answers about Discount Buddy: redeeming deals, booking tables, loyalty cards, Spin to Win, your account and becoming a restaurant partner.",
    ),
    "about.html": dict(
        path="/about.html", crumb="About us", intent="Navigational / brand",
        primary="Discount Buddy",
        secondary=["Discount Buddy app", "MarkitUp Group", "UK restaurant discovery app"],
        title="About Discount Buddy, the UK Restaurant Deals App",
        desc="Discount Buddy is a MarkitUp Group venture helping great independent restaurants get discovered and helping diners across the UK eat out for less.",
    ),
    "contact.html": dict(
        path="/contact.html", crumb="Contact", intent="Navigational / support",
        primary="Discount Buddy contact",
        secondary=["Discount Buddy support", "Discount Buddy customer service", "restaurant partnership enquiry"],
        title="Contact Discount Buddy: Support & Partnerships",
        desc="Get in touch with the Discount Buddy team for app support, help with a deal or booking, restaurant partnerships, press and general enquiries.",
    ),
    "blog.html": dict(
        path="/blog.html", crumb="Blog", intent="Informational",
        primary="eating out tips",
        secondary=["save money eating out", "restaurant guides UK", "restaurant marketing tips"],
        title="Eating Out Tips & Restaurant Guides | Discount Buddy Blog",
        desc="Money-saving tips for eating out, food guides and growth advice for restaurant owners from the Discount Buddy team.",
    ),
    "blog-2-for-1-guide.html": dict(
        path="/blog-2-for-1-guide.html", crumb="2-for-1 guide", parent=("Blog", "/blog.html"), intent="Informational",
        primary="2 for 1 restaurant deals",
        secondary=["how to use 2 for 1 deals", "2 for 1 meal deals tips", "save money eating out"],
        title="2-for-1 Restaurant Deals: How to Save More | Discount Buddy",
        desc="Make the most of 2-for-1 and discount restaurant deals: check the terms, book ahead, go off-peak and stack loyalty rewards for bigger savings.",
        article=True,
    ),
    "blog-loyalty-cards.html": dict(
        path="/blog-loyalty-cards.html", crumb="Digital loyalty cards", parent=("Blog", "/blog.html"), intent="Informational",
        primary="digital loyalty cards",
        secondary=["digital stamp card app", "restaurant loyalty card", "paper vs digital loyalty cards"],
        title="Digital Loyalty Cards vs Paper Stamp Cards | Discount Buddy",
        desc="Digital loyalty stamp cards are easier for diners and more useful for restaurants. Here's how they work and why they beat paper cards.",
        article=True,
    ),
    "blog-fill-quiet-tables.html": dict(
        path="/blog-fill-quiet-tables.html", crumb="Fill quiet tables", parent=("Blog", "/blog.html"), intent="Informational (B2B)",
        primary="how to fill empty restaurant tables",
        secondary=["restaurant quiet days ideas", "midweek restaurant promotions", "increase restaurant footfall"],
        title="How to Fill Quiet Restaurant Tables Midweek | Discount Buddy",
        desc="Five practical ways for restaurant owners to bring in guests on quiet days without devaluing the brand: targeted offers, loyalty and more.",
        article=True,
    ),
    "careers.html": dict(
        path="/careers.html", crumb="Careers", intent="Navigational",
        primary="Discount Buddy careers",
        secondary=["food tech jobs UK", "startup jobs London"],
        title="Careers at Discount Buddy: Join Our UK Team",
        desc="Join the Discount Buddy team and help great restaurants get discovered across the UK. See how to get in touch about open roles.",
    ),
    "privacy.html": dict(path="/privacy.html", crumb="Privacy Policy", intent="Legal", primary="Discount Buddy privacy policy", secondary=[], title=None, desc=None),
    "terms.html": dict(path="/terms.html", crumb="Terms & Conditions", intent="Legal", primary="Discount Buddy terms", secondary=[], title=None, desc=None),
    "cookies.html": dict(path="/cookies.html", crumb="Cookie Policy", intent="Legal", primary="Discount Buddy cookies", secondary=[], title=None, desc=None),
    "404.html": dict(path=None, crumb=None, intent="—", primary="—", secondary=[], title=None, desc="Sorry, we could not find that page. Browse restaurant deals near you or head back to the Discount Buddy home page.", noindex=True),
}

ORG = {
    "@type": "Organization", "@id": f"{SITE}/#organization", "name": "Discount Buddy",
    "url": f"{SITE}/", "logo": f"{SITE}/assets/img/icon.png",
    "parentOrganization": {"@type": "Organization", "name": "MarkitUp Group Limited", "legalName": "MarkitUp Group Ltd", "url": "https://markitupgroup.com",
                           "address": {"@type": "PostalAddress", "streetAddress": "Office 339, Regus Admirals Park, Victory Way, Crossways Business Park",
                                       "addressLocality": "Dartford", "addressRegion": "Kent", "postalCode": "DA2 6QD", "addressCountry": "GB"}},
    "contactPoint": {"@type": "ContactPoint", "contactType": "customer support", "email": "discountbuddy@markitupgroup.com", "areaServed": "GB", "availableLanguage": "en-GB"},
}
WEBSITE = {
    "@type": "WebSite", "@id": f"{SITE}/#website", "url": f"{SITE}/", "name": "Discount Buddy",
    "inLanguage": "en-GB", "publisher": {"@id": f"{SITE}/#organization"},
    "potentialAction": {"@type": "SearchAction", "target": {"@type": "EntryPoint", "urlTemplate": f"{SITE}/restaurants.html?q={{search_term_string}}"}, "query-input": "required name=search_term_string"},
}
APP = {
    "@type": "MobileApplication", "@id": f"{SITE}/#app", "name": "Discount Buddy", "operatingSystem": "iOS, Android",
    "applicationCategory": "LifestyleApplication", "inLanguage": "en-GB",
    "offers": {"@type": "Offer", "price": "0", "priceCurrency": "GBP"},
    "downloadUrl": [APP_STORE, PLAY_STORE], "installUrl": PLAY_STORE,
    "publisher": {"@id": f"{SITE}/#organization"},
    "description": "Discover restaurants near you and save with exclusive deals, 2-for-1 offers, digital loyalty cards and table reservations.",
}


def esc(s):
    return s.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;")


def breadcrumbs(cfg):
    items = [("Home", "/")]
    if cfg.get("parent"):
        items.append(cfg["parent"])
    items.append((cfg["crumb"], cfg["path"]))
    return {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + p} for i, (n, p) in enumerate(items)]}


def head_block(name, cfg, title, desc):
    url = SITE + cfg["path"] if cfg.get("path") else None
    out = ["  <!-- SEO (generated from SEO_KEYWORDS.md keyword map) -->"]
    if cfg.get("noindex"):
        out.append('  <meta name="robots" content="noindex, follow">')
    else:
        out.append('  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">')
    # Templates whose URL depends on the query string get their canonical from main.js only;
    # a static one here would collapse every city/restaurant URL onto the bare template.
    query_template = name in ("restaurants.html", "restaurant.html")
    if not cfg.get("noindex") and not query_template:
        out.append(f'  <link rel="canonical" href="{url}">')
        out.append(f'  <link rel="alternate" hreflang="en-GB" href="{url}">')
        out.append(f'  <link rel="alternate" hreflang="x-default" href="{url}">')
    og_type = "article" if cfg.get("article") else "website"
    out += [
        f'  <meta property="og:type" content="{og_type}">',
        '  <meta property="og:site_name" content="Discount Buddy">',
        '  <meta property="og:locale" content="en_GB">',
        f'  <meta property="og:title" content="{esc(title)}">',
        f'  <meta property="og:description" content="{esc(desc)}">',
    ]
    if url and not query_template:
        out.append(f'  <meta property="og:url" content="{url}">')
    out += [
        f'  <meta property="og:image" content="{OG_IMAGE}">',
        '  <meta property="og:image:width" content="1200">',
        '  <meta property="og:image:height" content="630">',
        '  <meta property="og:image:alt" content="Discount Buddy — restaurant deals, 2-for-1s and rewards">',
        '  <meta name="twitter:card" content="summary_large_image">',
        f'  <meta name="twitter:title" content="{esc(title)}">',
        f'  <meta name="twitter:description" content="{esc(desc)}">',
        f'  <meta name="twitter:image" content="{OG_IMAGE}">',
        '  <meta name="apple-itunes-app" content="app-id=6760362068">',
        '  <link rel="manifest" href="site.webmanifest">',
        f'  <link rel="preconnect" href="{API}" crossorigin>',
        f'  <link rel="dns-prefetch" href="{API}">',
    ]
    graph = []
    if name == "index.html":
        graph += [ORG, WEBSITE, APP]
    elif not cfg.get("noindex") and not cfg.get("dynamic") and cfg.get("crumb"):
        graph.append(breadcrumbs(cfg))
        page_type = {"about.html": "AboutPage", "contact.html": "ContactPage", "faq.html": "FAQPage"}.get(name, "WebPage")
        if page_type != "FAQPage":  # FAQPage is emitted by main.js with the live questions
            graph.append({"@type": page_type, "@id": url + "#webpage", "url": url, "name": title, "description": desc,
                          "inLanguage": "en-GB", "isPartOf": {"@id": f"{SITE}/#website"}})
    if cfg.get("article"):
        graph.append({
            "@type": "BlogPosting", "headline": title.split(" | ")[0], "description": desc, "image": OG_IMAGE,
            "datePublished": PUBLISHED, "dateModified": PUBLISHED, "inLanguage": "en-GB",
            "author": {"@type": "Organization", "name": "The Discount Buddy team", "url": f"{SITE}/about.html"},
            "publisher": {"@id": f"{SITE}/#organization", "@type": "Organization", "name": "Discount Buddy", "logo": {"@type": "ImageObject", "url": f"{SITE}/assets/img/icon.png"}},
            "mainEntityOfPage": url, "keywords": ", ".join([cfg["primary"]] + cfg["secondary"]),
        })
    if graph:
        if name != "index.html":
            graph.insert(0, {"@type": "Organization", "@id": f"{SITE}/#organization", "name": "Discount Buddy", "url": f"{SITE}/"})
        out.append('  <script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False) + "</script>")
    out.append("  <!-- /SEO -->")
    return "\n".join(out)


def apply(name, cfg):
    p = ROOT / name
    s = p.read_text(encoding="utf-8")
    # strip anything a previous run (or the original page) added
    s = re.sub(r"\n\s*<!-- SEO \(generated.*?<!-- /SEO -->", "", s, flags=re.S)
    s = re.sub(r'\n\s*<meta (?:property="og:[^"]*"|name="twitter:[^"]*"|name="robots")[^>]*>', "", s)
    s = re.sub(r'\n\s*<link rel="(?:canonical|manifest|alternate)"[^>]*>', "", s)
    s = re.sub(r'\n\s*<script type="application/ld\+json">.*?</script>', "", s, flags=re.S)

    title = cfg.get("title") or re.search(r"<title>(.*?)</title>", s).group(1).replace("&amp;", "&")
    desc = cfg.get("desc") or re.search(r'<meta name="description" content="([^"]*)"', s).group(1)
    safe_title = title.replace("&", "&amp;").replace("<", "&lt;")
    s = re.sub(r"<title>.*?</title>", lambda m: f"<title>{safe_title}</title>", s, count=1)
    if re.search(r'<meta name="description"', s):
        s = re.sub(r'<meta name="description" content="[^"]*">', lambda m: f'<meta name="description" content="{esc(desc)}">', s, count=1)
    else:
        s = s.replace("</title>", f'</title>\n  <meta name="description" content="{esc(desc)}">', 1)

    block = head_block(name, cfg, title, desc)
    s = re.sub(r'(<meta name="description" content="[^"]*">)', lambda m: m.group(1) + "\n" + block, s, count=1)

    # Defer scripts: they only touch the DOM after parsing, and order is preserved.
    s = re.sub(r'<script src="(/?assets/js/(?:data|main)\.js)"></script>', r'<script src="\1" defer></script>', s)
    # Apple touch icon everywhere
    if "apple-touch-icon" not in s:
        s = s.replace('<link rel="icon" type="image/png" href="assets/img/favicon.png">',
                      '<link rel="icon" type="image/png" href="assets/img/favicon.png">\n  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">', 1)
    p.write_text(s, encoding="utf-8")
    return title, desc


rows = []
for name, cfg in PAGES.items():
    title, desc = apply(name, cfg)
    rows.append((name, cfg, title, desc))

# ---- keyword map document ----
md = [
    "# SEO keyword map — Discount Buddy website",
    "",
    f"Domain: `{SITE}` · Market: United Kingdom (en-GB) · Generated by `python tools/seo_apply.py .` — edit the keyword map in that script and re-run it; keep this file and the page heads in sync.",
    "",
    "## Strategy",
    "",
    "- **One primary keyword per URL** (no cannibalisation). Diners: deal/discount intent. Restaurants: customer-acquisition intent.",
    "- **Programmatic local pages:** `restaurants.html?city=<city>` and `?city=<city>&cuisine=<cuisine>` target \"restaurant deals in <city>\" / \"<cuisine> restaurant deals <city>\"; every live restaurant gets its own page (`restaurant.html?slug=<slug>`) targeting \"<restaurant> deals / menu\". All are listed in the live sitemap from the API.",
    "- **Index control:** search, sort, open-now, favourites and page 2+ listing URLs are `noindex, follow` with a canonical to the clean city/cuisine URL, so crawl budget goes to real landing pages.",
    "- **Structured data:** Organization, WebSite (+ sitelinks SearchAction), MobileApplication (home); BreadcrumbList + WebPage/AboutPage/ContactPage on inner pages; FAQPage (live FAQs); BlogPosting on articles; ItemList on listings; Restaurant + Offer + AggregateRating + BreadcrumbList on restaurant pages.",
    "- **Content clusters:** blog posts link to the money pages (restaurants, partners). Add a post per city/cuisine cluster over time (e.g. \"Best 2-for-1 deals in London\").",
    "",
    "## Page map",
    "",
    "| Page | Intent | Primary keyword | Secondary keywords | Title | Meta description |",
    "|---|---|---|---|---|---|",
]
for name, cfg, title, desc in rows:
    md.append(f"| `{name}` | {cfg['intent']} | {cfg['primary']} | {', '.join(cfg['secondary']) or '—'} | {title} ({len(title)}) | {desc} ({len(desc)}) |")
md += [
    "",
    "## Dynamic pages (set in `assets/js/main.js`)",
    "",
    "| URL pattern | Title template | Description template | Canonical / robots |",
    "|---|---|---|---|",
    "| `restaurants.html?city=london` | `Restaurant Deals in London — 2-for-1s & Discounts \\| Discount Buddy` | `Browse N restaurants in London with live deals…` | self, indexable |",
    "| `restaurants.html?city=london&cuisine=italian` | `Italian Restaurant Deals in London \\| Discount Buddy` | `N Italian restaurants in London with live deals…` | self, indexable |",
    "| `restaurants.html?q=…`, `&sort=…`, `&page=2`, open now / favourites | (as above) | (as above) | canonical → clean city/cuisine URL, `noindex, follow` |",
    "| `restaurant.html?slug=<slug>` | `<Name> Deals & Menu, <Area/City> \\| Discount Buddy` | `<Best deal> at <Name>, <City>. See live offers, menu, opening hours and reviews…` | self, indexable; `noindex` if not found |",
    "",
    "## Off-page / setup checklist",
    "",
    "1. Verify `discountbuddyapp.co.uk` in **Google Search Console** and **Bing Webmaster Tools**; submit `/sitemap.xml` and the live sitemap `https://discountbuddy.markitupgroup.com/api/web/v1/sitemap.xml` (it is also referenced from `robots.txt`).",
    "2. Redirect `www` → apex and `http` → `https` with 301s; serve `404.html` with a real 404 status.",
    "3. Create a **Google Business Profile** for Discount Buddy (MarkitUp Group) and link the site.",
    "4. Ask every partner restaurant to link to its Discount Buddy page (\"Find our deals on Discount Buddy\") — local backlinks + referral traffic.",
    "5. List the app on UK deal/foodie directories and press (Time Out, local food blogs, student sites).",
    "6. Use the same name, logo and links on App Store, Google Play, Instagram, TikTok and LinkedIn; add those profile URLs in Django admin → Website → Site settings (they appear in the footer).",
    "7. Keep titles ≤ 60 characters and descriptions ≤ 160 characters when editing copy.",
]
(ROOT / "SEO_KEYWORDS.md").write_text("\n".join(md) + "\n", encoding="utf-8")
for name, cfg, title, desc in rows:
    flag = " <-- LONG" if len(title) > 60 or len(desc) > 160 else ""
    print(f"{name:28} {len(title):3} {len(desc):3}{flag}")
