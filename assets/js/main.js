/* =========================================================
   Discount Buddy — site behaviour
   Shared header/footer, UI helpers and page controllers.
   All restaurant, deal, review, city and FAQ content is loaded
   live from the Django website API (see data.js for the base URL).
   No build step and no framework: works from any static host.
   ========================================================= */
(function () {
  "use strict";
  const { config: C } = window.DB;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page || "";

  /* ---------------- Icons ---------------- */
  const I = {
    apple: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.27-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.27 1.23-2.51 1.25-2.57-.03-.01-2.4-.92-2.37-3.69zM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.01.61-2.66 1.37-.58.67-1.1 1.76-.96 2.8 1.01.08 2.05-.52 2.68-1.28z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34A853" d="M3.6 2.2 13.4 12l-9.8 9.8c-.36-.2-.6-.6-.6-1.07V3.27c0-.47.24-.87.6-1.07z"/><path fill="#FBBC04" d="m16.8 15.4-3.4-3.4 3.4-3.4 3.83 2.18c1.1.62 1.1 1.82 0 2.44z"/><path fill="#4285F4" d="M16.8 15.4 13.4 12l-9.8 9.8c.38.2.86.2 1.36-.08z"/><path fill="#EA4335" d="M16.8 8.6 4.96 2.28c-.5-.28-.98-.28-1.36-.08L13.4 12z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5S3.5 15.4 3.5 9.2A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.6c0 6.2-8.5 11.3-8.5 11.3z"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.5S3.5 15.4 3.5 9.2A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.6c0 6.2-8.5 11.3-8.5 11.3z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18h2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="8" cy="8" r="1.5"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 3c.3 2.2 1.6 3.7 3.8 3.9v3.1c-1.4.1-2.7-.3-3.8-1v6.3c0 4.4-4.8 7-8.3 4.6-3.7-2.5-2.4-8.5 2.6-8.4v3.3c-.4-.1-.8-.1-1.2 0-1.9.5-1.9 3.4.3 3.6 1.4.1 2.4-.9 2.4-2.6V3z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2.2L14 2.2c-3.3 0-4 2.4-4 4v2.3H8v3.6h2V22h4v-9.9h2.7l.4-3.6z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.84-2.06 3.78-2.06 4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>'
  };
  I.x = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>';
  I.globe = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"/></svg>';
  I.route = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 21 3l-8 18-2-8z"/></svg>';
  window.DB.icons = I;

  /* ---------------- Small utils ---------------- */
  const fmtInt = (n) => Number(n || 0).toLocaleString("en-GB");
  const plural = (n, one, many) => `${fmtInt(n)} ${n === 1 ? one : many || one + "s"}`;
  const emojiOr = (icon, fb = "🍽️") => (icon && !/^[\w\s-]+$/.test(icon) ? icon : fb);
  const restIcon = (r) => emojiOr(r.cuisines && r.cuisines[0] && r.cuisines[0].icon);
  const initials = (name) => (name || "?").split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  const timeAgo = (iso) => {
    const s = (Date.now() - new Date(iso).getTime()) / 1000;
    const units = [[31536000, "year"], [2592000, "month"], [604800, "week"], [86400, "day"], [3600, "hour"], [60, "minute"]];
    for (const [sec, u] of units) if (s >= sec) { const n = Math.floor(s / sec); return `${n} ${u}${n > 1 ? "s" : ""} ago`; }
    return "just now";
  };
  const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  /* ---------------- SEO helpers (dynamic pages) ---------------- */
  const SITE_URL = "https://discountbuddyapp.co.uk";
  function upsert(selector, create) {
    let el = document.head.querySelector(selector);
    if (!el) { el = create(); document.head.appendChild(el); }
    return el;
  }
  function metaTag(attr, key, value) {
    if (value == null) return;
    upsert(`meta[${attr}="${key}"]`, () => { const m = document.createElement("meta"); m.setAttribute(attr, key); return m; }).setAttribute("content", value);
  }
  function linkTag(rel, href, hreflang) {
    const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
    upsert(sel, () => { const l = document.createElement("link"); l.rel = rel; if (hreflang) l.hreflang = hreflang; return l; }).href = href;
  }
  function setMeta({ title, description, path, robots, image }) {
    if (title) { document.title = title; metaTag("property", "og:title", title); metaTag("name", "twitter:title", title); }
    if (description) { metaTag("name", "description", description); metaTag("property", "og:description", description); metaTag("name", "twitter:description", description); }
    if (path) {
      const url = SITE_URL + path;
      linkTag("canonical", url); linkTag("alternate", url, "en-GB"); linkTag("alternate", url, "x-default");
      metaTag("property", "og:url", url);
    }
    if (robots) metaTag("name", "robots", robots);
    if (image) { metaTag("property", "og:image", image); metaTag("name", "twitter:image", image); }
  }
  function setJsonLd(id, data) {
    const el = upsert(`script#${id}`, () => { const sc = document.createElement("script"); sc.type = "application/ld+json"; sc.id = id; return sc; });
    el.textContent = JSON.stringify(data);
  }
  const crumbsLd = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + path })) });
  const INDEX = "index, follow, max-image-preview:large, max-snippet:-1";
  const NOINDEX = "noindex, follow";

  /* ---------------- Storage helpers (never required) ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("db_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("db_" + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  const session = {
    get(k) { try { const v = JSON.parse(sessionStorage.getItem("db_" + k)); return v && v.exp > Date.now() ? v.data : null; } catch (e) { return null; } },
    set(k, data, ttl) { try { sessionStorage.setItem("db_" + k, JSON.stringify({ data, exp: Date.now() + ttl })); } catch (e) { /* ignore */ } }
  };

  /* ---------------- API client ---------------- */
  const API_ROOT = C.apiBase + C.apiPath;
  async function api(path, { method = "GET", body, timeout = 15000 } = {}) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeout);
    try {
      const res = await fetch(API_ROOT + path, {
        method,
        mode: "cors",
        credentials: "omit",
        headers: body ? { "Content-Type": "application/json", Accept: "application/json" } : { Accept: "application/json" },
        body: body ? JSON.stringify(body) : undefined,
        signal: ctrl.signal
      });
      let data = null;
      try { data = await res.json(); } catch (e) { /* empty body */ }
      if (!res.ok) {
        const err = new Error((data && data.detail) || `Request failed (${res.status})`);
        err.status = res.status; err.data = data; throw err;
      }
      return data;
    } catch (e) {
      if (!e.status) { const err = new Error("network"); err.status = 0; err.cause = e; throw err; }
      throw e;
    } finally { clearTimeout(t); }
  }
  // Short-lived per-tab cache for data shared across pages (cities, site settings, FAQs).
  function cachedApi(path, ttlMs = 5 * 60 * 1000) {
    const hit = session.get("api:" + path);
    if (hit) return Promise.resolve(hit);
    return api(path).then((d) => { session.set("api:" + path, d, ttlMs); return d; });
  }
  window.DB.api = api;

  function errorBox(msg, retryLabel = "Try again") {
    return `<div class="empty api-error" style="grid-column:1/-1"><div class="big">📡</div><h3>We couldn't load this right now</h3><p class="muted">${esc(msg)}</p><button class="btn btn--primary" type="button" data-retry>${retryLabel}</button></div>`;
  }
  const skeletonCards = (n) => Array.from({ length: n }, () => `<div class="rest-card is-skeleton" aria-hidden="true"><div class="rest-img sk"></div><div class="rest-body"><div class="sk sk-line" style="width:70%"></div><div class="sk sk-line" style="width:45%"></div><div class="sk sk-line" style="width:55%"></div></div></div>`).join("");

  /* ---------------- Store badges ---------------- */
  const links = { appStore: store.get("site", {}).app_store_url || C.appStore, playStore: store.get("site", {}).play_store_url || C.playStore };
  const storeBadges = (extra = "") => `
    <div class="stores ${extra}">
      <a class="store-badge" data-store="ios" href="${esc(links.appStore)}" target="_blank" rel="noopener" aria-label="Download Discount Buddy on the App Store">${I.apple}<span><small>Download on the</small><strong>App Store</strong></span></a>
      <a class="store-badge" data-store="android" href="${esc(links.playStore)}" target="_blank" rel="noopener" aria-label="Get Discount Buddy on Google Play">${I.play}<span><small>GET IT ON</small><strong>Google Play</strong></span></a>
    </div>`;
  window.DB.storeBadges = storeBadges;
  $$("[data-stores]").forEach((el) => (el.outerHTML = storeBadges(el.dataset.stores)));

  /* ---------------- Header ---------------- */
  const navItems = [
    ["restaurants.html", "Restaurants", "restaurants"],
    ["how-it-works.html", "How it works", "how"],
    ["pricing.html", "Pricing", "pricing"],
    ["faq.html", "FAQ", "faq"],
    ["blog.html", "Blog", "blog"]
  ];
  const headerEl = $("#site-header");
  if (headerEl) {
    headerEl.outerHTML = `
    <a class="sr-only" href="#main">Skip to content</a>
    <header class="site-header" id="top">
      <div class="container">
        <a class="brand" href="index.html" aria-label="Discount Buddy home">
          <img src="assets/img/logo.png" alt="" width="46" height="46">
          <span>Discount <b>Buddy</b></span>
        </a>
        <nav class="nav" aria-label="Main">
          ${navItems.map(([h, l, k]) => `<a href="${h}" class="${page === k ? "is-active" : ""}">${l}</a>`).join("")}
        </nav>
        <div class="header-cta">
          <a class="btn btn--ghost btn--sm" href="partners.html">For restaurants</a>
          <button class="btn btn--primary btn--sm" data-download type="button">Get the app</button>
        </div>
        <button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span></button>
      </div>
    </header>
    <nav class="mobile-nav" aria-label="Mobile">
      <a href="index.html">Home</a>
      ${navItems.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}
      <a href="partners.html">Become a partner</a>
      <a href="about.html">About us</a>
      <a href="contact.html">Contact</a>
      <button class="btn btn--primary" data-download type="button">Get the app — it's free</button>
    </nav>`;
  }

  /* ---------------- Footer ---------------- */
  const footerEl = $("#site-footer");
  if (footerEl) {
    const year = new Date().getFullYear();
    footerEl.outerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <div class="footer-brand">
            <a class="brand" href="index.html"><img src="assets/img/logo.png" alt="" width="46" height="46"><span>Discount <b>Buddy</b></span></a>
            <p>Discover great restaurants near you and save with exclusive deals, rewards and easy table reservations.</p>
            <div class="socials" id="footer-socials"></div>
          </div>
          <div>
            <h4>Discover</h4>
            <ul id="footer-cities">
              <li><a href="restaurants.html">All restaurants</a></li>
              <li><a href="restaurants.html?ending_soon=1">Deals ending soon</a></li>
            </ul>
          </div>
          <div>
            <h4>Discount Buddy</h4>
            <ul>
              <li><a href="how-it-works.html">How it works</a></li>
              <li><a href="pricing.html">Pricing</a></li>
              <li><a href="about.html">About us</a></li>
              <li><a href="blog.html">Blog</a></li>
              <li><a href="careers.html">Careers</a></li>
              <li><a href="faq.html">FAQ</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>For restaurants</h4>
            <ul>
              <li><a href="partners.html">Become a partner</a></li>
              <li><a href="partners.html#founding">Founding partner offer</a></li>
              <li><a href="partners.html#dashboard">Merchant dashboard</a></li>
              <li><a href="faq.html#partners">Partner FAQ</a></li>
              <li><a href="contact.html?topic=partner">Partner support</a></li>
            </ul>
          </div>
          <div>
            <h4>Get the app</h4>
            <div class="footer-stores">${storeBadges()}</div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${year} Discount Buddy — a <a href="${C.parentSite}" target="_blank" rel="noopener">${C.company}</a> venture. Company no. ${C.companyNumber}. Registered office: ${C.registeredOffice}.</span>
          <div class="links">
            <a href="privacy.html">Privacy Policy</a>
            <a href="terms.html">Terms &amp; Conditions</a>
            <a href="cookies.html">Cookies</a>
            <a href="#" data-cookie-settings>Cookie settings</a>
          </div>
        </div>
      </div>
    </footer>
    <div class="modal" id="download-modal" role="dialog" aria-modal="true" aria-labelledby="dl-title">
      <div class="modal-box">
        <button class="close" type="button" aria-label="Close">×</button>
        <img src="assets/img/logo.png" alt="" width="72" height="72" style="margin:0 auto 10px;border-radius:18px">
        <h3 id="dl-title">Get Discount Buddy</h3>
        <p class="muted" style="margin:0">Free on iPhone and Android. Discover restaurants near you and start saving today.</p>
        <div class="qr" data-qr="${esc(links.playStore)}" aria-hidden="true"></div>
        <small class="muted qr-caption">Scan with your phone camera</small>
        ${storeBadges()}
      </div>
    </div>
    <div class="cookie" id="cookie" role="dialog" aria-label="Cookie consent">
      <p>🍪 We use essential cookies to make this site work. With your permission we'd also like to use analytics cookies to understand how it's used. See our <a href="cookies.html">cookie policy</a>.</p>
      <div class="row">
        <button class="btn btn--primary btn--sm" data-cookie="all" type="button">Accept all</button>
        <button class="btn btn--ghost btn--sm" data-cookie="essential" type="button">Essential only</button>
      </div>
    </div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  }

  /* ---------------- Toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-on"), 3000);
  }
  window.DB.toast = toast;

  /* ---------------- Live site settings (links, socials, contact) ---------------- */
  function applySite(s) {
    if (!s) return;
    if (s.app_store_url) { links.appStore = s.app_store_url; $$('[data-store="ios"]').forEach((a) => (a.href = s.app_store_url)); }
    if (s.play_store_url) {
      links.playStore = s.play_store_url;
      $$('[data-store="android"]').forEach((a) => (a.href = s.play_store_url));
      $$("[data-qr]").forEach((q) => { if (q.dataset.qr !== s.play_store_url) { q.dataset.qr = s.play_store_url; delete q.dataset.done; } });
      renderQRs();
    }
    if (s.contact_email) {
      C.email = s.contact_email;
      $$("[data-contact-email]").forEach((a) => { a.textContent = s.contact_email; if (a.tagName === "A") a.href = "mailto:" + s.contact_email; });
    }
    const soc = $("#footer-socials");
    if (soc) soc.innerHTML = Object.entries(s.socials || {}).filter(([k]) => I[k]).map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${k[0].toUpperCase() + k.slice(1)}">${I[k]}</a>`).join("");
    const fp = s.founding_partner;
    if (fp) {
      $$("[data-founding-slots]").forEach((el) => (el.textContent = fmtInt(fp.slots)));
      $$("[data-founding-remaining]").forEach((el) => {
        el.hidden = false;
        el.textContent = fp.remaining > 0 ? `${plural(fp.remaining, "founding spot")} left` : "All founding spots have been claimed";
      });
    }
  }
  const sitePromise = cachedApi("site").then((s) => { store.set("site", s); applySite(s); return s; }).catch(() => null);

  // Footer city links (live cities with partners)
  const citiesPromise = cachedApi("cities").catch(() => []);
  citiesPromise.then((cities) => {
    const ul = $("#footer-cities"); if (!ul || !cities.length) return;
    const live = cities.filter((c) => c.status === "live").slice(0, 4);
    ul.children[0].insertAdjacentHTML("afterend", live.map((c) => `<li><a href="restaurants.html?city=${encodeURIComponent(c.slug)}">Restaurants in ${esc(c.name)}</a></li>`).join(""));
  });

  /* ---------------- Header behaviour ---------------- */
  const header = $(".site-header");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const toggle = $(".menu-toggle");
  if (toggle) toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });
  $$(".mobile-nav a").forEach((a) => a.addEventListener("click", () => { document.body.classList.remove("menu-open"); document.body.style.overflow = ""; }));

  /* ---------------- QR codes (optional library) ---------------- */
  function renderQRs() {
    $$("[data-qr]").forEach((el) => {
      if (el.dataset.done) return;
      if (typeof window.qrcode !== "function") { el.style.display = "none"; const cap = el.nextElementSibling; if (cap && cap.classList.contains("qr-caption")) cap.style.display = "none"; const box = el.closest(".qr-box"); if (box) box.style.display = "none"; return; }
      el.style.display = ""; const cap = el.nextElementSibling; if (cap && cap.classList.contains("qr-caption")) cap.style.display = "";
      const q = window.qrcode(0, "M"); q.addData(el.dataset.qr); q.make();
      el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      const svg = el.querySelector("svg"); if (svg) { svg.style.width = "100%"; svg.style.height = "100%"; }
      el.dataset.done = "1";
    });
  }
  if (typeof window.qrcode !== "function") {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
    s.onload = renderQRs; s.onerror = renderQRs; document.head.appendChild(s);
  } else renderQRs();

  /* ---------------- Download modal ---------------- */
  const modal = $("#download-modal");
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  function openDownload() {
    if (isMobile) { window.location.href = /Android/i.test(navigator.userAgent) ? links.playStore : links.appStore; return; }
    if (!modal) return;
    modal.classList.add("is-on"); $(".close", modal).focus();
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-download]");
    if (t) { e.preventDefault(); openDownload(); }
  });
  if (modal) {
    modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".close")) modal.classList.remove("is-on"); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") modal.classList.remove("is-on"); });
  }

  /* ---------------- Cookie consent ---------------- */
  const cookie = $("#cookie");
  if (cookie && !store.get("consent", null)) setTimeout(() => cookie.classList.add("is-on"), 900);
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cookie]");
    if (b) { store.set("consent", { level: b.dataset.cookie, at: Date.now() }); cookie.classList.remove("is-on"); toast(b.dataset.cookie === "all" ? "Cookie preferences saved" : "Only essential cookies will be used"); }
    if (e.target.closest("[data-cookie-settings]")) { e.preventDefault(); cookie.classList.add("is-on"); }
  });

  /* ---------------- Image fallback ---------------- */
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName !== "IMG" || !img.dataset.fallback) return;
    img.style.display = "none";
    const fb = document.createElement("div"); fb.className = "fallback"; fb.textContent = img.dataset.fallback;
    img.parentNode.insertBefore(fb, img);
  }, true);

  /* ---------------- Reveal on scroll ---------------- */
  function observeReveals(root = document) {
    const els = $$(".reveal:not(.is-in)", root);
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -60px 0px" });
    els.forEach((el) => io.observe(el));
  }
  observeReveals();

  /* ---------------- Favourites (stored on this device, by restaurant slug) ---------------- */
  const favs = new Set(store.get("favs", []));
  const favHTML = (slug) => (favs.has(slug) ? I.heartFill : I.heart);
  function toggleFav(slug) {
    if (favs.has(slug)) { favs.delete(slug); toast("Removed from favourites"); } else { favs.add(slug); toast("Saved to favourites ❤"); }
    store.set("favs", [...favs]);
    $$(`.fav-btn[data-id="${CSS.escape(slug)}"]`).forEach((x) => { x.classList.toggle("is-on", favs.has(slug)); x.innerHTML = favHTML(slug); });
    document.dispatchEvent(new CustomEvent("db:favs"));
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".fav-btn"); if (!b) return;
    e.preventDefault(); e.stopPropagation(); toggleFav(b.dataset.id);
  });

  /* ---------------- Restaurant card ---------------- */
  function dealChip(d) {
    const cls = d.type === "two_for_one" || d.type === "combo" ? "chip--purple" : d.type === "other" ? "chip--green" : "";
    return `<span class="chip ${cls}">${I.bolt}${esc(d.title)}</span>`;
  }
  function openChip(st) {
    if (!st) return "";
    return `<span class="open-state ${st.is_open ? "is-open" : ""}">${esc(st.short_label)}${st.detail ? ` · ${esc(st.detail)}` : ""}</span>`;
  }
  function restCard(r) {
    const top = r.deals[0];
    const more = r.deals_count > 2 ? `<span class="chip chip--purple">+${r.deals_count - 2} more</span>` : "";
    const where = [r.area, r.city.name].filter(Boolean).join(", ");
    const img = r.image
      ? `<img src="${esc(r.image.medium)}" alt="${esc(r.name)}" loading="lazy" data-fallback="${esc(restIcon(r))}">`
      : `<div class="fallback" aria-hidden="true">${restIcon(r)}</div>`;
    return `
    <a class="rest-card reveal" href="restaurant.html?slug=${encodeURIComponent(r.slug)}">
      <div class="rest-img">
        ${img}
        ${top ? `<div class="rest-badge">${esc(top.badge)}<small>${top.ending_soon ? "Ending soon" : esc(top.type_label)}</small></div>` : ""}
        ${r.is_new ? '<span class="rest-flag">NEW</span>' : ""}
        <button class="fav-btn ${favs.has(r.slug) ? "is-on" : ""}" data-id="${esc(r.slug)}" type="button" aria-label="Save ${esc(r.name)}">${favHTML(r.slug)}</button>
      </div>
      <div class="rest-body">
        <div class="rest-top"><h3>${esc(r.name)}</h3><span class="rating">${r.reviews_count ? `${I.star}${r.rating.toFixed(1)} <small>(${fmtInt(r.reviews_count)})</small>` : '<small class="muted">No reviews yet</small>'}</span></div>
        <div class="rest-meta"><span>${I.pin}${esc(where)}</span>${r.cuisines.length ? `<span>${r.cuisines.slice(0, 2).map((c) => esc(c.name)).join(" · ")}</span>` : ""}<span>${esc(r.price_label)}</span>${r.distance_miles != null ? `<span>${r.distance_miles} mi</span>` : ""}</div>
        ${openChip(r.opening_status)}
        <div class="rest-deals">${r.deals.length ? r.deals.slice(0, 2).map(dealChip).join("") + more : '<span class="chip chip--purple">New deals coming soon</span>'}</div>
      </div>
    </a>`;
  }
  window.DB.restCard = restCard;

  function renderStars(n) { const k = Math.round(n); return `${"★".repeat(k)}${"☆".repeat(5 - k)}`; }
  function avatarHTML(rv, size = 36) {
    return rv.avatar
      ? `<img src="${esc(rv.avatar)}" alt="" width="${size}" height="${size}" loading="lazy">`
      : `<span class="av" aria-hidden="true">${esc(initials(rv.name))}</span>`;
  }

  /* ---------------- Home ---------------- */
  function renderCityGrid(el, cities) {
    if (!el) return;
    if (!cities.length) { el.closest("section").hidden = true; return; }
    const grads = ["linear-gradient(135deg,#7C3AED,#F97316)", "linear-gradient(135deg,#4C1D95,#D946EF)", "linear-gradient(135deg,#C026D3,#F97316)", "linear-gradient(135deg,#8B5CF6,#06B6D4)", "linear-gradient(135deg,#EA580C,#D946EF)"];
    el.innerHTML = cities.map((c, i) => {
      const live = c.status === "live";
      const media = c.image ? `<img src="${esc(c.image.medium)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="city-emoji" aria-hidden="true">${c.country_code === "GB" ? "🇬🇧" : "🏙️"}</span>`;
      return `<a class="city reveal" href="restaurants.html?city=${encodeURIComponent(c.slug)}" style="background:${grads[i % grads.length]}">${media}${live ? "" : '<span class="soon">SOON</span>'}<div><b>${esc(c.name)}</b><small>${live ? `${plural(c.restaurants_count, "partner restaurant")} · Live now` : "Coming soon"}</small></div></a>`;
    }).join("");
    observeReveals(el);
  }

  function renderTestimonials(list) {
    const wraps = $$("[data-reviews]");
    if (!wraps.length) return;
    const section = wraps[0].closest("section");
    if (list.length < 3) { if (section) section.hidden = true; return; }
    wraps.forEach((wrap, w) => {
      const half = Math.ceil(list.length / 2);
      let items = wraps.length > 1 ? (w === 0 ? list.slice(0, half) : list.slice(half)) : list;
      if (items.length < 3) items = list;
      while (items.length < 6) items = items.concat(items); // fill the marquee track
      const html = items.map((r) => `
        <figure class="quote">
          <div class="stars" aria-label="${r.rating} out of 5 stars">${renderStars(r.rating)}</div>
          <p>“${esc(r.comment)}”</p>
          <footer>${avatarHTML(r)}<span><b>${esc(r.name)}</b><small><a href="restaurant.html?slug=${encodeURIComponent(r.restaurant.slug)}">${esc(r.restaurant.name)}</a> · ${esc(r.city)}</small></span></footer>
        </figure>`).join("");
      wrap.innerHTML = `<div class="marquee-track">${html}${html.replace(/<figure class="quote">/g, '<figure class="quote" aria-hidden="true">')}</div>`;
    });
  }

  function renderSpinWheel(campaign) {
    const wheel = $("#wheel"); if (!wheel) return;
    const col = wheel.closest(".reveal");
    if (!campaign) {
      if (col) col.innerHTML = `<div class="card center" style="background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12)"><div style="font-size:3rem">🎡</div><h3 style="color:#fff">The next Spin to Win campaign is on its way</h3><p style="color:#B9B2D0">Turn on notifications in the app so you don't miss it.</p><button class="btn btn--orange" data-download type="button">Get the app</button></div>`;
      return;
    }
    const items = campaign.items, n = items.length, step = 360 / n;
    const palette = ["#8B5CF6", "#F97316", "#D946EF", "#F59E0B", "#7C3AED", "#EA580C", "#C026D3", "#FBBF24"];
    wheel.style.background = `conic-gradient(${items.map((_, i) => `${palette[i % palette.length]} ${i * step}deg ${(i + 1) * step}deg`).join(",")})`;
    wheel.innerHTML = items.map((p, i) => `<span style="transform: rotate(${i * step + step / 2 - 90}deg) translate(38px, -7px)">${esc((p.title || "").slice(0, 16))}</span>`).join("");
    const title = $("#spin-title"); if (title && campaign.title) title.textContent = campaign.title;
    let rot = 0, busy = false;
    $("#spin-btn").addEventListener("click", () => {
      if (busy) return; busy = true;
      const idx = Math.floor(Math.random() * n);
      rot = rot - (rot % 360) + 360 * 5 + (360 - (idx * step + step / 2));
      wheel.style.transform = `rotate(${rot}deg)`;
      $("#spin-result").textContent = "Spinning…";
      setTimeout(() => {
        busy = false;
        const p = items[idx];
        $("#spin-result").textContent = p.is_prize ? `🎉 You landed on ${p.title} — spin for real prizes in the app` : "So close! Spin for real in the app during the campaign 🎡";
      }, 4300);
    });
  }

  function renderHome(h) {
    const featured = $("#featured-restaurants");
    const cityName = h.city ? h.city.name : "the UK";
    const fc = $("#featured-city"); if (fc) fc.textContent = `Trending in ${cityName}`;
    const fl = $("#featured-link"); if (fl && h.city) fl.href = `restaurants.html?city=${encodeURIComponent(h.city.slug)}`;
    if (featured) {
      featured.innerHTML = h.featured.length ? h.featured.map(restCard).join("") : `<div class="empty" style="grid-column:1/-1"><div class="big">🍽️</div><h3>New partner restaurants are joining now</h3><p class="muted">Get the app to be the first to know when deals go live near you.</p><button class="btn btn--primary" data-download type="button">Get the app</button></div>`;
      observeReveals(featured);
    }

    // Hero: real live deal + social proof from real reviews/redemptions
    const withDeal = h.featured.find((r) => r.deals.length);
    const heroDeal = $("#hero-deal");
    if (heroDeal) {
      if (withDeal) {
        heroDeal.innerHTML = `<span class="ic" style="background:#FFEDD5">${restIcon(withDeal)}</span><span>${esc(withDeal.deals[0].title)}<small>${esc(withDeal.name)} · ${esc(withDeal.area || withDeal.city.name)}</small></span>`;
        heroDeal.hidden = false;
      } else heroDeal.hidden = true;
    }
    const proof = $("#hero-proof");
    if (proof) {
      const people = h.testimonials.filter((p) => p.avatar || !p.is_anonymous).slice(0, 4);
      const av = $(".avatars", proof);
      if (av) { av.innerHTML = people.map((p) => avatarHTML(p, 34)).join(""); av.hidden = !people.length; }
      const st = h.stats;
      const txt = $("[data-proof-text]", proof);
      if (txt) {
        txt.textContent = st.redemptions >= 25 ? `${fmtInt(st.redemptions)} deals redeemed so far`
          : st.reviews >= 10 ? `Rated ${st.average_rating.toFixed(1)}★ across ${fmtInt(st.reviews)} diner reviews`
          : st.restaurants ? `${plural(st.restaurants, "partner restaurant")} and counting`
          : "Join the foodies saving across the UK";
      }
    }

    // "How it works" step 1 preview uses real places
    const mini = $("#mini-rests");
    if (mini) {
      const top = h.featured.slice(0, 2);
      mini.innerHTML = top.map((r) => `<div class="mini-rest"><div class="img" style="${r.image ? `background-image:url('${esc(r.image.medium)}');` : ""}background-color:#F3E8FF">${r.image ? "" : `<span style="font-size:1.6rem">${restIcon(r)}</span>`}${r.deals[0] ? `<span class="tag">${esc(r.deals[0].badge)}</span>` : ""}</div><div class="meta">${esc(r.name)} ${r.reviews_count ? `<small>★ ${r.rating.toFixed(1)}</small>` : ""}</div></div>`).join("");
      const chips = $("#mini-chips");
      const cuis = [...new Map(h.featured.flatMap((r) => r.cuisines).map((c) => [c.slug, c])).values()].slice(0, 2);
      if (chips && cuis.length) chips.innerHTML = `<span class="on">All</span>${cuis.map((c) => `<span>${emojiOr(c.icon, "")} ${esc(c.name)}</span>`).join("")}`;
    }

    // Loyalty card preview from a real partner running a loyalty programme
    const ls = h.loyalty_spotlight;
    const lc = $("#loyalty-card");
    if (lc && ls && ls.required_visits) {
      const total = Math.min(ls.required_visits, 10), done = Math.max(0, total - 1);
      $("#loyalty-name", lc).textContent = ls.name;
      $("#loyalty-progress-label", lc).textContent = `${done} of ${total}`;
      $(".progress span", lc).style.width = `${Math.round((done / total) * 100)}%`;
      $(".stamps", lc).innerHTML = Array.from({ length: total }, (_, i) => i < done ? '<span class="on">✓</span>' : i === total - 1 ? `<span class="gift">🎁</span>` : "<span></span>").join("");
      $("#loyalty-reward", lc).textContent = `Next reward: ${ls.reward || "a treat on the house"}`;
      $("#loyalty-left", lc).textContent = "1 more visit";
    }

    renderSpinWheel(h.spin_wheel);
    renderTestimonials(h.testimonials);
    renderCityGrid($("#city-grid"), h.cities);
  }

  if (page === "home") {
    const featured = $("#featured-restaurants");
    const load = () => {
      if (featured) featured.innerHTML = skeletonCards(6);
      api("home").then(renderHome).catch((err) => {
        if (featured) featured.innerHTML = errorBox(err.status ? err.message : "Please check your connection and try again.");
        renderSpinWheel(null);
        renderTestimonials([]);
        citiesPromise.then((c) => renderCityGrid($("#city-grid"), c));
      });
    };
    if (featured) featured.addEventListener("click", (e) => { if (e.target.closest("[data-retry]")) load(); });
    load();
  }

  /* ---------------- Example restaurant card (how-it-works) ---------------- */
  const example = $("[data-example-restaurant]");
  if (example) {
    api("restaurants?has_deals=1&page_size=1").then((d) => {
      const r = d.results[0]; if (!r) return;
      example.innerHTML = `
        <h3>${esc(r.name)}</h3>
        <p style="margin-bottom:16px">${esc([r.area || r.city.name, r.cuisines[0] && r.cuisines[0].name].filter(Boolean).join(" · "))}${r.reviews_count ? ` · ★ ${r.rating.toFixed(1)}` : ""}</p>
        <div class="deal-list">${r.deals.slice(0, 2).map((dl) => `<div class="deal-card"><div class="amt">${esc(dl.badge)}</div><div><h4>${esc(dl.title)}</h4><p>${esc(dl.short_description || dl.type_label)}</p></div></div>`).join("")}</div>
        <a class="btn btn--primary btn--block" style="margin-top:18px" href="restaurant.html?slug=${encodeURIComponent(r.slug)}">View restaurant</a>`;
    }).catch(() => { /* keep the generic illustration */ });
  }

  /* ---------------- Restaurants listing ---------------- */
  if (page === "restaurants") {
    const params = new URLSearchParams(location.search);
    const state = {
      city: params.get("city") || "all",
      cuisine: params.get("cuisine") || "all",
      q: params.get("q") || "",
      endingSoon: params.get("ending_soon") === "1" || params.get("cuisine") === "flash",
      open: false,
      favOnly: false,
      sort: params.get("sort") || "recommended",
      page: Number(params.get("page")) || 1,
      lat: null, lng: null
    };
    if (state.cuisine === "flash") state.cuisine = "all";
    const PER = 12;
    const citySel = $("#city-filter"), grid = $("#rest-grid"), count = $("#result-count"), title = $("#listing-title"), pag = $("#pagination"), search = $("#rest-search"), row = $("#cuisine-row"), sortSel = $("#sort");
    let cities = [], cuisines = [], reqId = 0;

    search.value = state.q;
    if ([...sortSel.options].some((o) => o.value === state.sort)) sortSel.value = state.sort;
    const cityObj = () => cities.find((c) => c.slug === state.city);
    const titleCase = (slug) => slug.replace(/-/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase());
    const cityName = () => (state.city === "all" ? "the UK" : (cityObj() || {}).name || titleCase(state.city));

    function drawCities() {
      citySel.innerHTML = `<option value="all">All cities</option>` + cities.map((c) => `<option value="${esc(c.slug)}">${esc(c.name)}${c.status === "live" ? "" : " (soon)"}</option>`).join("");
      citySel.value = cities.some((c) => c.slug === state.city) ? state.city : "all";
    }
    function drawCuisines() {
      const list = cuisines.filter((c) => c.restaurants_count > 0 || c.slug === state.cuisine);
      row.innerHTML = `<button type="button" class="cuisine" data-c="all">✨ All</button><button type="button" class="cuisine" data-c="__ending">⚡ Ending soon</button>` +
        list.map((c) => `<button type="button" class="cuisine" data-c="${esc(c.slug)}">${emojiOr(c.icon, "")} ${esc(c.name)}</button>`).join("");
      markCuisine();
    }
    function markCuisine() {
      $$(".cuisine", row).forEach((b) => b.classList.toggle("is-on", state.endingSoon ? b.dataset.c === "__ending" : b.dataset.c === state.cuisine));
    }
    function drawSeoLinks() {
      const box = $("#seo-links"); if (!box) return;
      const city = cityObj();
      const cuisineLinks = cuisines.filter((c) => c.restaurants_count > 0).map((c) => city
        ? `<a href="restaurants.html?city=${encodeURIComponent(city.slug)}&amp;cuisine=${encodeURIComponent(c.slug)}">${esc(c.name)} restaurant deals in ${esc(city.name)}</a>`
        : `<a href="restaurants.html?cuisine=${encodeURIComponent(c.slug)}">${esc(c.name)} restaurant deals</a>`);
      const cityLinks = cities.filter((c) => c.status === "live" && (!city || c.slug !== city.slug)).map((c) => `<a href="restaurants.html?city=${encodeURIComponent(c.slug)}">Restaurant deals in ${esc(c.name)}</a>`);
      box.innerHTML = (cuisineLinks.length ? `<h3 style="font-size:1.05rem;margin:22px 0 0">Popular cuisines${city ? " in " + esc(city.name) : ""}</h3><nav class="seo-links" aria-label="Cuisines">${cuisineLinks.join("")}</nav>` : "")
        + (cityLinks.length ? `<h3 style="font-size:1.05rem;margin:22px 0 0">${city ? "Other cities" : "Cities"}</h3><nav class="seo-links" aria-label="Cities">${cityLinks.join("")}</nav>` : "");
    }
    function loadCuisines() {
      return cachedApi("cuisines" + (state.city !== "all" ? `?city=${encodeURIComponent(state.city)}` : "")).then((c) => { cuisines = c; drawCuisines(); headings(); drawSeoLinks(); }).catch(() => { cuisines = []; drawCuisines(); });
    }

    function query() {
      const u = new URLSearchParams();
      if (state.city !== "all") u.set("city", state.city);
      if (state.cuisine !== "all") u.set("cuisine", state.cuisine);
      if (state.q) u.set("q", state.q);
      if (state.endingSoon) u.set("ending_soon", "1");
      if (state.open) u.set("open_now", "1");
      if (state.favOnly) u.set("slugs", [...favs].join(","));
      if (state.sort !== "recommended") u.set("sort", state.sort);
      if (state.sort === "distance" && state.lat != null) { u.set("lat", state.lat.toFixed(4)); u.set("lng", state.lng.toFixed(4)); }
      u.set("page", state.page); u.set("page_size", PER);
      return u;
    }
    function syncUrl() {
      const u = new URLSearchParams();
      if (state.city !== "all") u.set("city", state.city);
      if (state.cuisine !== "all") u.set("cuisine", state.cuisine);
      if (state.q) u.set("q", state.q);
      if (state.endingSoon) u.set("ending_soon", "1");
      if (state.sort !== "recommended" && state.sort !== "distance") u.set("sort", state.sort);
      if (state.page > 1) u.set("page", state.page);
      history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : ""));
    }
    let lastTotal = null;
    function headings(total = lastTotal) {
      lastTotal = total;
      const cuisineName = state.cuisine !== "all" && (cuisines.find((c) => c.slug === state.cuisine) || {}).name;
      const city = state.city === "all" ? null : cityName();
      const where = city ? `in ${city}` : "across the UK";
      title.textContent = state.endingSoon ? `Restaurant deals ending soon ${where}` : cuisineName ? `${cuisineName} restaurant deals ${where}` : city ? `Restaurant deals in ${city}` : "Restaurant deals near you";
      const pageTitle = cuisineName && city ? `${cuisineName} Restaurant Deals in ${city} | Discount Buddy`
        : cuisineName ? `${cuisineName} Restaurant Deals & Offers | Discount Buddy`
        : city ? `${city} Restaurant Deals & 2-for-1 Offers | Discount Buddy`
        : "Restaurant Deals & Discounts Near You | Discount Buddy";
      const kind = `${cuisineName ? cuisineName + " " : ""}restaurant${total === 1 ? "" : "s"}`;
      const description = `Browse ${total ? fmtInt(total) + " " : ""}${kind} ${where} with live deals: 2-for-1 mains, money off the bill, combos and free extras. Redeem free in the Discount Buddy app.`;
      const u = new URLSearchParams();
      if (state.city !== "all") u.set("city", state.city);
      if (state.cuisine !== "all") u.set("cuisine", state.cuisine);
      const comingSoon = !!(city && cityObj() && cityObj().status !== "live");
      const indexable = !state.q && !state.open && !state.favOnly && !state.endingSoon && state.page === 1 && ["recommended", "distance"].includes(state.sort) && !comingSoon;
      setMeta({ title: pageTitle, description, path: "/restaurants.html" + (u.toString() ? "?" + u : ""), robots: indexable ? INDEX : NOINDEX });
      const crumbs = [["Home", "/"], ["Restaurants", "/restaurants.html"]];
      if (city) crumbs.push([city, `/restaurants.html?city=${encodeURIComponent(state.city)}`]);
      if (cuisineName && city) crumbs.push([cuisineName, `/restaurants.html?${u}`]);
      setJsonLd("ld-breadcrumbs", { "@context": "https://schema.org", ...crumbsLd(crumbs) });
      const seoH = $("#seo-heading"); if (seoH) seoH.textContent = city ? `Restaurant deals in ${city} with Discount Buddy` : "Restaurant deals with Discount Buddy";
      count.textContent = total == null ? "" : `${plural(total, "place")} ${state.favOnly ? "saved" : "on Discount Buddy"}`;
    }
    function emptyState() {
      const c = cityObj();
      if (state.favOnly && !favs.size) return `<div class="empty" style="grid-column:1/-1"><div class="big">💜</div><h3>No favourites yet</h3><p class="muted">Tap the heart on any restaurant to save it here on this device.</p><button class="btn btn--primary" type="button" data-reset>Browse restaurants</button></div>`;
      if (c && c.status !== "live") return `<div class="empty" style="grid-column:1/-1"><div class="big">🏙️</div><h3>We're coming to ${esc(c.name)} soon</h3><p class="muted">We're onboarding partner restaurants now. Leave your email and we'll tell you when deals go live.</p><form data-waitlist data-city="${esc(c.slug)}" class="inline-form"><input type="email" required placeholder="Your email address" aria-label="Email address"><button class="btn btn--primary" type="submit">Notify me</button></form></div>`;
      return `<div class="empty" style="grid-column:1/-1"><div class="big">🍽️</div><h3>No matches yet</h3><p class="muted">Try a different cuisine, clear your search or switch city.</p><button class="btn btn--primary" type="button" data-reset>Clear filters</button></div>`;
    }
    function render() {
      const id = ++reqId;
      lastTotal = null; headings(); markCuisine(); syncUrl();
      if (state.favOnly && !favs.size) { grid.innerHTML = emptyState(); pag.innerHTML = ""; count.textContent = ""; return; }
      grid.innerHTML = skeletonCards(6); pag.innerHTML = "";
      api("restaurants?" + query()).then((d) => {
        if (id !== reqId) return;
        headings(d.count);
        if (state.page > d.pages && d.count) { state.page = d.pages; return render(); }
        grid.innerHTML = d.results.length ? d.results.map(restCard).join("") : emptyState();
        setJsonLd("ld-itemlist", { "@context": "https://schema.org", "@type": "ItemList", numberOfItems: d.count, itemListElement: d.results.map((r, i) => ({ "@type": "ListItem", position: (d.page - 1) * d.page_size + i + 1, url: `${SITE_URL}/restaurant.html?slug=${encodeURIComponent(r.slug)}`, name: r.name })) });
        observeReveals(grid); bindWaitlists(grid);
        const pages = d.pages, cur = d.page;
        const nums = [];
        for (let i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - cur) <= 2) nums.push(i); else if (nums[nums.length - 1] !== "…") nums.push("…");
        pag.innerHTML = pages < 2 ? "" :
          `<button type="button" data-p="${cur - 1}" ${cur === 1 ? "disabled" : ""} aria-label="Previous page">‹</button>` +
          nums.map((n) => n === "…" ? '<span class="gap">…</span>' : `<button type="button" data-p="${n}" class="${n === cur ? "is-on" : ""}">${n}</button>`).join("") +
          `<button type="button" data-p="${cur + 1}" ${cur === pages ? "disabled" : ""} aria-label="Next page">›</button>`;
      }).catch((err) => {
        if (id !== reqId) return;
        grid.innerHTML = errorBox(err.status ? err.message : "Please check your connection and try again.");
      });
    }

    row.addEventListener("click", (e) => {
      const b = e.target.closest(".cuisine"); if (!b) return;
      if (b.dataset.c === "__ending") { state.endingSoon = !state.endingSoon; state.cuisine = "all"; }
      else { state.cuisine = b.dataset.c; state.endingSoon = false; }
      state.page = 1; render();
    });
    citySel.addEventListener("change", () => { state.city = citySel.value; state.cuisine = "all"; state.page = 1; loadCuisines(); render(); });
    search.addEventListener("input", debounce(() => { state.q = search.value.trim(); state.page = 1; render(); }, 300));
    $("#open-now").addEventListener("change", (e) => { state.open = e.target.checked; state.page = 1; render(); });
    $("#fav-only").addEventListener("change", (e) => { state.favOnly = e.target.checked; state.page = 1; render(); });
    document.addEventListener("db:favs", () => { if (state.favOnly) render(); });
    sortSel.addEventListener("change", () => {
      const v = sortSel.value;
      if (v === "distance" && state.lat == null) {
        if (!navigator.geolocation) { toast("Location isn't available in this browser"); sortSel.value = state.sort; return; }
        toast("Finding restaurants near you…");
        navigator.geolocation.getCurrentPosition((pos) => {
          state.lat = pos.coords.latitude; state.lng = pos.coords.longitude; state.sort = "distance"; state.page = 1; render();
        }, () => { toast("We couldn't get your location — showing recommended"); sortSel.value = state.sort; }, { timeout: 10000, maximumAge: 600000 });
        return;
      }
      state.sort = v; state.page = 1; render();
    });
    pag.addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (!b || b.disabled) return; state.page = Number(b.dataset.p); render(); grid.scrollIntoView({ behavior: "smooth", block: "start" }); });
    grid.addEventListener("click", (e) => {
      if (e.target.closest("[data-retry]")) render();
      if (e.target.closest("[data-reset]")) { Object.assign(state, { cuisine: "all", q: "", open: false, favOnly: false, endingSoon: false, page: 1 }); search.value = ""; $("#open-now").checked = false; $("#fav-only").checked = false; render(); }
    });
    if (state.sort === "distance") state.sort = sortSel.value = "recommended";

    citiesPromise.then((c) => { cities = c; drawCities(); headings(); drawSeoLinks(); });
    loadCuisines();
    render();
  }

  /* ---------------- Restaurant detail ---------------- */
  if (page === "restaurant") {
    const params = new URLSearchParams(location.search);
    const slug = params.get("slug") || params.get("id");
    const root = $("#detail");

    function notFound() {
      setMeta({ title: "Restaurant not found | Discount Buddy", robots: "noindex, follow" });
      root.innerHTML = `<div class="container" style="padding:96px 0"><div class="empty"><div class="big">🔎</div><h1 style="font-size:1.8rem">We couldn't find that restaurant</h1><p class="muted">It may have left Discount Buddy or the link is incorrect.</p><a class="btn btn--primary" href="restaurants.html">Browse restaurants</a></div></div>`;
    }
    function dealCard(d) {
      const bits = [d.short_description || d.type_label];
      if (d.minimum_spend) bits.push(`Min. spend £${Number(d.minimum_spend).toFixed(2).replace(/\.00$/, "")}`);
      bits.push(`Ends ${new Date(d.ends_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`);
      return `<div class="deal-card"><div class="amt">${esc(d.badge)}</div><div><h4>${esc(d.title)}${d.ending_soon ? ' <span class="chip" style="margin-left:6px">Ending soon</span>' : ""}</h4><p>${esc(bits.join(" · "))}</p>${d.description ? `<p class="muted" style="margin-top:6px">${esc(d.description)}</p>` : ""}${d.terms ? `<details class="terms"><summary>Terms</summary><p>${esc(d.terms)}</p></details>` : ""}</div></div>`;
    }
    function reviewHTML(x) {
      return `<div class="review"><div class="review-head">${avatarHTML(x, 40)}<div><b>${esc(x.name)}</b>${x.is_verified ? ' <small class="chip chip--green" style="padding:2px 8px">Verified visit</small>' : ""}<div class="stars">${renderStars(x.rating)}</div></div><small class="muted" style="margin-left:auto">${timeAgo(x.created_at)}</small></div>${x.comment ? `<p style="margin:0;color:#3B3552">${esc(x.comment)}</p>` : ""}</div>`;
    }

    function renderDetail(r) {
      const where = [r.area, r.city.name].filter(Boolean).join(", ");
      const hero = r.image || r.gallery[0];
      const lead = r.deals[0] ? `${r.deals[0].title} at ${r.name}, ${r.city.name}.` : `${r.name}, ${where}.`;
      const cuisineTxt = r.cuisines.length ? ` ${r.cuisines.map((c) => c.name).join(" & ")} restaurant.` : "";
      setMeta({
        title: `${r.name} Deals & Menu, ${r.area || r.city.name} | Discount Buddy`,
        description: `${lead}${cuisineTxt} See live offers, menu, opening hours and reviews, then redeem free in the Discount Buddy app.`,
        path: `/restaurant.html?slug=${encodeURIComponent(r.slug)}`,
        robots: INDEX,
        image: hero ? hero.large : undefined
      });
      const totalReviews = Object.values(r.rating_distribution).reduce((a, b) => a + b, 0);
      const best = r.deals[0];
      const menuHTML = r.menu.length
        ? r.menu.map((cat) => `<h3 class="menu-cat">${esc(cat.name)}</h3>${cat.items.map((m) => `<div class="menu-item"><div><h4>${esc(m.name)}${m.is_vegan ? ' <small class="diet">VG</small>' : m.is_vegetarian ? ' <small class="diet">V</small>' : ""}${m.is_gluten_free ? ' <small class="diet">GF</small>' : ""}</h4>${m.description ? `<p>${esc(m.description)}</p>` : ""}</div><span class="menu-price">£${Number(m.price).toFixed(2)}</span></div>`).join("")}`).join("")
        : r.menu_images.length
          ? `<div class="menu-images">${r.menu_images.map((m) => `<a href="${esc(m.large)}" target="_blank" rel="noopener"><img src="${esc(m.medium)}" alt="Menu page" loading="lazy"></a>`).join("")}</div>`
          : `<p class="muted">This restaurant hasn't published its menu online yet — ask staff or check the app for updates.</p>`;

      root.innerHTML = `
      <div class="detail-hero">${hero ? `<img src="${esc(hero.large)}" alt="${esc(r.name)}" data-fallback="${esc(restIcon(r))}">` : `<div class="fallback" aria-hidden="true">${restIcon(r)}</div>`}</div>
      <div class="container">
        <div class="detail-wrap">
          <article class="detail-main">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a>›<a href="restaurants.html?city=${encodeURIComponent(r.city.slug)}">${esc(r.city.name)}</a>›<span>${esc(r.name)}</span></nav>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">${r.is_new ? '<span class="chip chip--purple">NEW</span>' : ""}${r.has_ending_soon ? `<span class="chip">${I.bolt}Deal ending soon</span>` : ""}${r.cuisines.map((c) => `<span class="chip chip--purple">${esc(c.name)}</span>`).join("")}${r.loyalty_card_enabled ? '<span class="chip chip--green">Loyalty card</span>' : ""}</div>
            <h1>${esc(r.name)}</h1>
            <div class="rest-meta" style="font-size:1rem;margin-bottom:18px">${r.reviews_count ? `<span class="rating">${I.star}${r.rating.toFixed(1)} <small>(${plural(r.reviews_count, "review")})</small></span>` : '<span class="muted">No reviews yet</span>'}<span>${I.pin}${esc(where)}</span><span>${esc(r.price_label)}</span>${openChip(r.opening_status)}</div>
            ${r.description ? `<p style="font-size:1.08rem;color:#3B3552;white-space:pre-line">${esc(r.description)}</p>` : ""}
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              ${r.bookings_enabled ? '<button class="btn btn--primary" data-download type="button">Reserve a table in the app</button>' : '<button class="btn btn--primary" data-download type="button">Open in the app</button>'}
              <button class="btn btn--ghost" type="button" data-share>${I.share} Share</button>
              <button class="btn btn--ghost" type="button" data-fav-inline>${favHTML(r.slug)} <span>${favs.has(r.slug) ? "Saved" : "Save"}</span></button>
            </div>
            ${r.gallery.length > 1 ? `<div class="gallery-strip">${r.gallery.slice(0, 8).map((g) => `<a href="${esc(g.large)}" target="_blank" rel="noopener"><img src="${esc(g.medium)}" alt="${esc(g.alt)}" loading="lazy"></a>`).join("")}</div>` : ""}
            <div class="tabs" role="tablist">
              <button class="is-on" data-tab="deals" role="tab">Deals${r.deals.length ? ` (${r.deals.length})` : ""}</button>
              <button data-tab="menu" role="tab">Menu</button>
              <button data-tab="reviews" role="tab">Reviews${r.reviews_count ? ` (${r.reviews_count})` : ""}</button>
              <button data-tab="info" role="tab">Info</button>
            </div>
            <div class="tab-panel is-on" id="tab-deals">
              ${r.deals.length ? `<div class="deal-list">${r.deals.map(dealCard).join("")}</div>` : `<div class="empty"><div class="big">⏳</div><h3>No live deals right now</h3><p class="muted">Save this restaurant and check back soon — new offers are added regularly.</p></div>`}
              <p class="muted" style="margin-top:16px;font-size:.9rem">Deals are redeemed in the Discount Buddy app — show your QR code to staff and they'll validate it in seconds.</p>
              ${r.loyalty ? `<div class="card" style="margin-top:16px;padding:20px"><h3 style="margin-bottom:6px">🎟️ Loyalty card</h3><p style="margin:0">Collect ${plural(r.loyalty.required_visits || 0, "visit")} to earn: <b>${esc(r.loyalty.reward || "a reward")}</b>.</p></div>` : ""}
            </div>
            <div class="tab-panel" id="tab-menu"><span id="menu"></span>${menuHTML}</div>
            <div class="tab-panel" id="tab-reviews">
              ${totalReviews ? `<div class="rating-summary"><div class="big-score">${r.rating.toFixed(1)}<div class="stars">${renderStars(r.rating)}</div><small class="muted">${plural(totalReviews, "review")}</small></div><div class="bars">${Object.entries(r.rating_distribution).map(([k, v]) => `<div class="bar"><span>${k}★</span><i><b style="width:${totalReviews ? Math.round((v / totalReviews) * 100) : 0}%"></b></i><small>${v}</small></div>`).join("")}</div></div>` : ""}
              <div id="review-list">${r.reviews.length ? r.reviews.map(reviewHTML).join("") : '<p class="muted">No reviews yet. Visit, redeem a deal and be the first to review in the app.</p>'}</div>
              ${r.reviews_count > r.reviews.length ? '<button class="btn btn--ghost btn--block" type="button" id="more-reviews" style="margin-top:12px">Show more reviews</button>' : ""}
            </div>
            <div class="tab-panel" id="tab-info">
              <ul class="info-list">
                <li>${I.pin}<span>${esc([r.address, r.address.includes(r.postcode) ? "" : r.postcode, r.address.toLowerCase().includes(r.city.name.toLowerCase()) ? "" : r.city.name].filter(Boolean).join(", "))}${r.directions_url ? ` · <a href="${esc(r.directions_url)}" target="_blank" rel="noopener">Get directions</a>` : ""}</span></li>
                ${r.phone ? `<li>${I.phone}<span><a href="tel:${esc(r.phone.replace(/\s+/g, ""))}">${esc(r.phone)}</a></span></li>` : ""}
                ${r.website ? `<li>${I.globe}<span><a href="${esc(r.website)}" target="_blank" rel="noopener nofollow">${esc(r.website.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</a></span></li>` : ""}
                <li>${I.tag}<span>Price range ${esc(r.price_label)}${r.bookings_enabled ? " · Table bookings via the app" : ""}</span></li>
                ${r.opening_status ? `<li>${I.clock}<span>${esc(r.opening_status.label)} · Currently ${esc(r.occupancy_label.toLowerCase())}</span></li>` : ""}
              </ul>
              ${r.facilities.length ? `<h3 style="margin:22px 0 10px;font-size:1.05rem">Facilities</h3><div style="display:flex;gap:8px;flex-wrap:wrap">${r.facilities.map((f) => `<span class="chip chip--purple">${emojiOr(f.icon, "")} ${esc(f.name)}</span>`).join("")}</div>` : ""}
            </div>
          </article>
          <aside class="detail-side">
            <div class="card" style="padding:24px">
              <h3 style="margin-bottom:6px">${best ? "Today's best deal" : "Deals"}</h3>
              ${best ? `<div class="deal-card" style="margin:12px 0 16px"><div class="amt">${esc(best.badge)}</div><div><h4>${esc(best.title)}</h4><p>${esc(best.short_description || best.type_label)}</p></div></div><button class="btn btn--primary btn--block" data-download type="button">Redeem in the app</button>` : `<p class="muted">No live deals right now. Get the app to be notified when this restaurant adds one.</p><button class="btn btn--primary btn--block" data-download type="button">Get the app</button>`}
              <p class="muted center" style="font-size:.82rem;margin:10px 0 0">Free for diners · No subscription</p>
            </div>
            <div class="card" style="padding:24px">
              <h3 style="margin-bottom:12px">Opening hours</h3>
              ${r.weekly_hours.some((d) => !d.is_closed) ? `<table class="hours">${r.weekly_hours.map((d) => `<tr class="${d.is_today ? "today" : ""}"><td>${esc(d.day_name)}</td><td>${esc(d.label)}</td></tr>`).join("")}</table>` : '<p class="muted" style="margin:0">Opening hours haven\'t been published yet.</p>'}
            </div>
          </aside>
        </div>
        ${r.similar.length ? `<section class="section" style="padding-bottom:0"><h2 style="font-size:1.8rem">More places in ${esc(r.city.name)}</h2><div class="rest-grid" style="margin-top:24px">${r.similar.map(restCard).join("")}</div></section>` : ""}
      </div>`;
      observeReveals(root);

      // JSON-LD for SEO — built only from real data
      const ld = { "@context": "https://schema.org", "@type": "Restaurant", name: r.name, url: `${SITE_URL}/restaurant.html?slug=${encodeURIComponent(r.slug)}`, servesCuisine: r.cuisines.map((c) => c.name), priceRange: r.price_label, address: { "@type": "PostalAddress", streetAddress: r.address, postalCode: r.postcode || undefined, addressLocality: r.city.name, addressCountry: "GB" } };
      if (hero) ld.image = hero.large;
      if (r.phone) ld.telephone = r.phone;
      if (r.latitude != null) ld.geo = { "@type": "GeoCoordinates", latitude: r.latitude, longitude: r.longitude };
      if (r.reviews_count) ld.aggregateRating = { "@type": "AggregateRating", ratingValue: r.rating, reviewCount: r.reviews_count, bestRating: 5, worstRating: 1 };
      if (r.description) ld.description = r.description;
      if (r.website) ld.sameAs = [r.website];
      if (r.menu.length || r.menu_images.length) ld.hasMenu = `${ld.url}#menu`;
      ld.acceptsReservations = !!r.bookings_enabled;
      if (r.deals.length) ld.makesOffer = r.deals.map((d) => ({ "@type": "Offer", name: d.title, description: d.description || d.short_description || d.type_label, validFrom: d.starts_at, validThrough: d.ends_at, url: ld.url }));
      const written = r.reviews.filter((x) => x.comment).slice(0, 5);
      if (written.length) ld.review = written.map((x) => ({ "@type": "Review", author: { "@type": "Person", name: x.name }, datePublished: x.created_at.slice(0, 10), reviewBody: x.comment, reviewRating: { "@type": "Rating", ratingValue: x.rating, bestRating: 5 } }));
      setJsonLd("ld-restaurant", ld);
      setJsonLd("ld-breadcrumbs", { "@context": "https://schema.org", ...crumbsLd([["Home", "/"], [r.city.name, `/restaurants.html?city=${encodeURIComponent(r.city.slug)}`], [r.name, `/restaurant.html?slug=${encodeURIComponent(r.slug)}`]]) });

      $(".tabs", root).addEventListener("click", (e) => {
        const b = e.target.closest("[data-tab]"); if (!b) return;
        $$(".tabs button", root).forEach((x) => x.classList.toggle("is-on", x === b));
        $$(".tab-panel", root).forEach((p) => p.classList.toggle("is-on", p.id === "tab-" + b.dataset.tab));
      });
      $("[data-share]", root).addEventListener("click", async () => {
        const data = { title: r.name + " on Discount Buddy", text: best ? `${best.title} at ${r.name}` : r.name, url: location.href };
        try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); toast("Link copied to clipboard"); } } catch (e) { /* cancelled */ }
      });
      $("[data-fav-inline]", root).addEventListener("click", (e) => {
        toggleFav(r.slug);
        e.currentTarget.innerHTML = `${favHTML(r.slug)} <span>${favs.has(r.slug) ? "Saved" : "Save"}</span>`;
      });
      const more = $("#more-reviews", root);
      if (more) {
        let next = 2; const per = 6;
        more.addEventListener("click", () => {
          more.disabled = true; more.textContent = "Loading…";
          api(`restaurants/${encodeURIComponent(r.slug)}/reviews?page=${next}&page_size=${per}`).then((d) => {
            $("#review-list", root).insertAdjacentHTML("beforeend", d.results.map(reviewHTML).join(""));
            next += 1;
            if (next > d.pages) more.remove(); else { more.disabled = false; more.textContent = "Show more reviews"; }
          }).catch(() => { more.disabled = false; more.textContent = "Try again"; });
        });
      }
    }

    function load() {
      if (!slug) { notFound(); return; }
      root.innerHTML = `<div class="detail-hero sk"></div><div class="container"><div class="detail-wrap"><div class="detail-main"><div class="sk sk-line" style="width:40%;height:22px;margin-top:24px"></div><div class="sk sk-line" style="width:70%;height:40px"></div><div class="sk sk-line" style="width:90%"></div><div class="sk sk-line" style="width:80%"></div></div></div></div>`;
      api(`restaurants/${encodeURIComponent(slug)}`).then(renderDetail).catch((err) => {
        if (err.status === 404) return notFound();
        root.innerHTML = `<div class="container" style="padding:96px 0">${errorBox(err.status ? err.message : "Please check your connection and try again.")}</div>`;
        $("[data-retry]", root).addEventListener("click", load);
      });
    }
    load();
  }

  /* ---------------- FAQs (managed in Django admin) ---------------- */
  const faqRoot = $("#faq-root");
  const inlineFaqs = $$("[data-faq]");
  if (faqRoot || inlineFaqs.length) {
    const faqHTML = (list) => list.map((f, i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(f.question)}</summary><div><p>${esc(f.answer)}</p></div></details>`).join("");
    cachedApi("faqs").then((data) => {
      inlineFaqs.forEach((el) => {
        const list = data.faqs[el.dataset.faq] || [];
        if (!list.length) { const sec = el.closest("section"); if (sec && !faqRoot) sec.hidden = true; return; }
        el.innerHTML = faqHTML(list.slice(0, Number(el.dataset.limit) || list.length));
      });
      if (faqRoot) {
        const groups = data.groups.filter((g) => (data.faqs[g.key] || []).length);
        const tabs = $("#faq-tabs");
        let current = (location.hash || "").replace("#", "");
        if (!groups.some((g) => g.key === current)) current = groups.length ? groups[0].key : "";
        tabs.innerHTML = groups.map((g) => `<button type="button" data-g="${esc(g.key)}">${esc(g.label)}</button>`).join("");
        const draw = () => {
          $$("button", tabs).forEach((b) => b.classList.toggle("is-on", b.dataset.g === current));
          faqRoot.innerHTML = faqHTML(data.faqs[current] || []);
        };
        tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; current = b.dataset.g; history.replaceState(null, "", "#" + current); draw(); });
        draw();
        const ld = document.createElement("script"); ld.type = "application/ld+json";
        ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [].concat(...Object.values(data.faqs)).map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) });
        document.head.appendChild(ld);
      }
    }).catch(() => {
      const msg = `<p class="muted">We couldn't load the FAQs right now. Please refresh, or <a href="contact.html" style="text-decoration:underline">contact us</a>.</p>`;
      if (faqRoot) faqRoot.innerHTML = msg;
      inlineFaqs.forEach((el) => (el.innerHTML = msg));
    });
  }

  /* ---------------- Forms ---------------- */
  function addHoneypot(form) {
    if ($('[name="company_website"]', form)) return;
    form.insertAdjacentHTML("afterbegin", '<input type="text" name="company_website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">');
  }
  function setFieldError(form, name, msg) {
    const f = form.elements[name]; if (!f) return false;
    const wrap = f.closest(".field"); if (!wrap) return false;
    let err = $(".err", wrap);
    if (!err && msg) { err = document.createElement("span"); err.className = "err"; wrap.appendChild(err); }
    wrap.classList.toggle("has-error", !!msg); if (err) err.textContent = msg || "";
    return true;
  }
  function validate(form) {
    let ok = true;
    $$("[required]", form).forEach((f) => {
      const wrap = f.closest(".field");
      let msg = "";
      if (f.type === "checkbox" ? !f.checked : !f.value.trim()) msg = "This field is required";
      else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.value.trim())) msg = "Please enter a valid email";
      else if (f.type === "tel" && f.value.replace(/\D/g, "").length < 7) msg = "Please enter a valid phone number";
      else if (f.minLength > 0 && f.value.trim().length < f.minLength) msg = `Please write at least ${f.minLength} characters`;
      if (wrap) { wrap.classList.toggle("has-error", !!msg); const err = $(".err", wrap); if (err) err.textContent = msg; }
      if (msg) { if (ok) f.focus(); ok = false; }
    });
    return ok;
  }
  // Apply DRF field errors ({field: ["msg"]}) to the form; returns a message for anything unmapped.
  function applyServerErrors(form, data) {
    if (!data || typeof data !== "object") return "";
    const loose = [];
    Object.entries(data).forEach(([k, v]) => {
      const msg = Array.isArray(v) ? v.join(" ") : String(v);
      if (!setFieldError(form, k, msg)) loose.push(msg);
    });
    return loose.join(" ");
  }
  function mailtoFallback(subject, data) {
    const body = Object.entries(data).map(([k, v]) => `${k.replace(/_/g, " ")}: ${v || "-"}`).join("\n");
    return `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  async function submitForm(form, endpoint, payload, { onSuccess, onNetworkFail }) {
    const btn = $("button[type=submit]", form); const label = btn.textContent;
    btn.disabled = true; btn.textContent = "Sending…";
    try {
      const res = await api(endpoint, { method: "POST", body: payload });
      onSuccess(res);
    } catch (err) {
      if (err.status === 400) {
        const rest = applyServerErrors(form, err.data);
        toast(rest || "Please check the highlighted fields");
      } else if (err.status === 429) {
        toast(err.message || "Too many attempts — please try again later");
      } else onNetworkFail(err);
    } finally { btn.disabled = false; btn.textContent = label; }
  }

  // Partner form → /partner-requests (same record as the app's 'Join as Partner')
  const pForm = $("#partner-form");
  if (pForm) {
    addHoneypot(pForm);
    citiesPromise.then((cities) => {
      if (!cities.length || $("#city-list")) return;
      document.body.insertAdjacentHTML("beforeend", `<datalist id="city-list">${cities.map((c) => `<option value="${esc(c.name)}">`).join("")}</datalist>`);
    });
    pForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate(pForm)) return;
      const fd = new FormData(pForm);
      const data = {
        restaurant_name: fd.get("restaurant_name").trim(),
        contact_name: fd.get("contact_name").trim(),
        email: fd.get("email").trim(),
        phone: fd.get("phone").trim(),
        city_name: fd.get("city_name").trim(),
        website: (fd.get("website") || "").trim(),
        comments: (fd.get("comments") || "").trim(),
        company_website: fd.get("company_website") || ""
      };
      const card = pForm.closest(".form-card");
      submitForm(pForm, "partner-requests", data, {
        onSuccess: (res) => { $("#partner-success-text").textContent = res.detail; card.classList.add("is-done"); pForm.reset(); },
        onNetworkFail: () => {
          const { company_website, ...lead } = data;
          card.classList.add("is-done");
          $("#partner-success-text").innerHTML = `We couldn't reach our server just now. Please <a href="${mailtoFallback("New restaurant partner enquiry: " + lead.restaurant_name, lead)}" style="color:var(--purple-700);text-decoration:underline">send your details by email</a> and our partnership team will be in touch.`;
        }
      });
    });
  }

  // Contact form → /contact (stored in Django admin + emailed to the team)
  const cForm = $("#contact-form");
  if (cForm) {
    addHoneypot(cForm);
    const topic = new URLSearchParams(location.search).get("topic");
    if (topic && cForm.topic && [...cForm.topic.options].some((o) => o.value === topic)) cForm.topic.value = topic;
    cForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate(cForm)) return;
      const fd = new FormData(cForm);
      const data = { name: fd.get("name").trim(), email: fd.get("email").trim(), topic: fd.get("topic"), message: fd.get("message").trim(), company_website: fd.get("company_website") || "" };
      const card = cForm.closest(".form-card");
      submitForm(cForm, "contact", data, {
        onSuccess: (res) => { $("#contact-success-text").textContent = res.detail; card.classList.add("is-done"); cForm.reset(); },
        onNetworkFail: () => {
          const { company_website, ...msg } = data;
          $("#contact-success-title").textContent = "Couldn't send just now";
          $("#contact-success-text").innerHTML = `Our server didn't respond. Please <a href="${mailtoFallback(`[Website] ${msg.topic} — ${msg.name}`, msg)}" style="color:var(--purple-700);text-decoration:underline">send your message by email</a> instead.`;
          card.classList.add("is-done");
        }
      });
    });
  }

  // Newsletter / city waitlist → /waitlist
  function bindWaitlists(root = document) {
    $$("[data-waitlist]:not([data-bound])", root).forEach((f) => {
      f.dataset.bound = "1"; addHoneypot(f);
      f.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = $("input[type=email]", f);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { email.focus(); toast("Please enter a valid email"); return; }
        const btn = $("button[type=submit]", f); btn.disabled = true;
        try {
          const res = await api("waitlist", { method: "POST", body: { email: email.value.trim(), city: f.dataset.city || ($("select", f) || {}).value || "", source: page || "site", company_website: ($('[name="company_website"]', f) || {}).value || "" } });
          toast(res.detail || "Thanks! You're on the list."); f.reset();
        } catch (err) {
          toast(err.status === 400 ? "Please enter a valid email" : err.status === 429 ? err.message : "We couldn't sign you up just now — please try again");
        } finally { btn.disabled = false; }
      });
    });
  }
  bindWaitlists();

  $$(".field input, .field textarea, .field select").forEach((f) => f.addEventListener("input", () => { const w = f.closest(".field"); if (w) { w.classList.remove("has-error"); const er = $(".err", w); if (er) er.textContent = ""; } }));

  /* ---------------- Year in legal pages ---------------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  window.DB.ready = sitePromise;
})();
