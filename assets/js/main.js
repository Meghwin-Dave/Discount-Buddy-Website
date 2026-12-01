/* =========================================================
   Discount Buddy — site behaviour
   Shared header/footer, UI helpers and page controllers.
   No build step and no framework: works from any static host.
   ========================================================= */
(function () {
  "use strict";
  const { config: C, cities, cuisines, restaurants, menuTemplates, reviews, faqs } = window.DB;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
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
  window.DB.icons = I;

  /* ---------------- Store badges ---------------- */
  const storeBadges = (extra = "") => `
    <div class="stores ${extra}">
      <a class="store-badge" href="${C.appStore}" target="_blank" rel="noopener" aria-label="Download Discount Buddy on the App Store">${I.apple}<span><small>Download on the</small><strong>App Store</strong></span></a>
      <a class="store-badge" href="${C.playStore}" target="_blank" rel="noopener" aria-label="Get Discount Buddy on Google Play">${I.play}<span><small>GET IT ON</small><strong>Google Play</strong></span></a>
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
            <div class="socials">
              <a href="${C.socials.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.instagram}</a>
              <a href="${C.socials.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${I.tiktok}</a>
              <a href="${C.socials.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${I.facebook}</a>
              <a href="${C.socials.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${I.linkedin}</a>
            </div>
          </div>
          <div>
            <h4>Discover</h4>
            <ul>
              <li><a href="restaurants.html">All restaurants</a></li>
              ${cities.slice(0, 4).map((c) => `<li><a href="restaurants.html?city=${c.slug}">Restaurants in ${c.name}</a></li>`).join("")}
              <li><a href="restaurants.html?cuisine=flash">Flash deals</a></li>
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
          <span>© ${year} Discount Buddy — a <a href="${C.parentSite}" target="_blank" rel="noopener">${C.company}</a> venture. ${C.country}.</span>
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
        <div class="qr" data-qr="${C.playStore}" aria-hidden="true"></div>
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

  /* ---------------- Storage helpers (never required) ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("db_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("db_" + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  /* ---------------- Toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-on"), 2600);
  }
  window.DB.toast = toast;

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
    if (isMobile) { window.location.href = /Android/i.test(navigator.userAgent) ? C.playStore : C.appStore; return; }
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

  /* ---------------- Favourites ---------------- */
  const favs = new Set(store.get("favs", []));
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".fav-btn"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.id;
    if (favs.has(id)) { favs.delete(id); toast("Removed from favourites"); } else { favs.add(id); toast("Saved to favourites ❤"); }
    store.set("favs", [...favs]);
    $$(`.fav-btn[data-id="${id}"]`).forEach((x) => { x.classList.toggle("is-on", favs.has(id)); x.innerHTML = favs.has(id) ? I.heartFill : I.heart; });
  });

  /* ---------------- Restaurant card ---------------- */
  const cityName = (slug) => (cities.find((c) => c.slug === slug) || {}).name || slug;
  const cuisineName = (slug) => (cuisines.find((c) => c.slug === slug) || {}).name || slug;
  function dealChip(d) {
    const cls = d.kind === "pct" || d.kind === "flash" || d.kind === "fixed" ? "" : d.kind === "free" ? "chip--green" : "chip--purple";
    return `<span class="chip ${cls}">${I.bolt}${esc(d.label)}</span>`;
  }
  function restCard(r) {
    const top = r.deals[0];
    const more = r.deals.length > 2 ? `<span class="chip chip--purple">+${r.deals.length - 2}</span>` : "";
    return `
    <a class="rest-card reveal" href="restaurant.html?id=${encodeURIComponent(r.id)}">
      <div class="rest-img">
        <img src="${r.img}" alt="${esc(r.name)}" loading="lazy" data-fallback="${r.emoji}">
        <div class="rest-badge">${esc(top.short)}<small>${top.kind === "flash" ? "Flash deal" : "Limited time"}</small></div>
        ${r.isNew ? '<span class="rest-flag">NEW</span>' : ""}
        <button class="fav-btn ${favs.has(r.id) ? "is-on" : ""}" data-id="${r.id}" type="button" aria-label="Save ${esc(r.name)}">${favs.has(r.id) ? I.heartFill : I.heart}</button>
      </div>
      <div class="rest-body">
        <div class="rest-top"><h3>${esc(r.name)}</h3><span class="rating">${I.star}${r.rating.toFixed(1)} <small>(${r.reviews})</small></span></div>
        <div class="rest-meta"><span>${I.pin}${esc(r.area)}, ${esc(cityName(r.city))}</span><span>${r.cuisines.map(cuisineName).slice(0, 2).join(" · ")}</span><span>${r.price}</span></div>
        <div class="rest-deals">${r.deals.slice(0, 2).map(dealChip).join("")}${more}</div>
      </div>
    </a>`;
  }
  window.DB.restCard = restCard;

  /* ---------------- Home: featured & cities & reviews ---------------- */
  const featured = $("#featured-restaurants");
  if (featured) {
    const pick = restaurants.filter((r) => r.city === "london").sort((a, b) => b.rating - a.rating).slice(0, 6);
    featured.innerHTML = pick.map(restCard).join(""); observeReveals(featured);
  }
  const cityGrid = $("#city-grid");
  if (cityGrid) {
    cityGrid.innerHTML = cities.map((c) => {
      const n = restaurants.filter((r) => r.city === c.slug).length;
      const label = c.status === "live" ? "Live now" : c.status === "onboarding" ? "Onboarding partners" : "Coming soon";
      const media = c.img ? `<img src="${c.img}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="city-emoji" aria-hidden="true">${c.emoji || "🍽️"}</span>`;
      return `<a class="city reveal" href="restaurants.html?city=${c.slug}"${c.bg ? ` style="background:${c.bg}"` : ""}>${media}${c.status === "soon" ? '<span class="soon">SOON</span>' : ""}<div><b>${c.name}</b><small>${n ? n + " featured places · " : ""}${label}</small></div></a>`;
    }).join(""); observeReveals(cityGrid);
  }
  $$("[data-reviews]").forEach((wrap) => {
    const offset = Number(wrap.dataset.reviews) || 0;
    const list = reviews.slice(offset).concat(reviews.slice(0, offset));
    const html = list.map((r) => `
      <figure class="quote">
        <div class="stars" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
        <p>“${esc(r.text)}”</p>
        <footer><img src="assets/img/avatar${r.avatar}.jpg" alt="" width="36" height="36"><span><b>${esc(r.name)}</b><small>${esc(r.city)}</small></span></footer>
      </figure>`).join("");
    wrap.innerHTML = `<div class="marquee-track">${html}${html.replace(/<figure class="quote">/g, '<figure class="quote" aria-hidden="true">')}</div>`;
  });

  /* ---------------- Restaurants listing ---------------- */
  if (page === "restaurants") {
    const params = new URLSearchParams(location.search);
    const state = {
      city: params.get("city") || "all",
      cuisine: params.get("cuisine") || "all",
      q: params.get("q") || "",
      open: false,
      favOnly: false,
      sort: "recommended",
      page: 1
    };
    const PER = 9;
    const citySel = $("#city-filter"), grid = $("#rest-grid"), count = $("#result-count"), title = $("#listing-title"), pag = $("#pagination"), search = $("#rest-search");

    citySel.innerHTML = `<option value="all">All cities</option>` + cities.map((c) => `<option value="${c.slug}">${c.name}</option>`).join("");
    citySel.value = cities.some((c) => c.slug === state.city) ? state.city : "all";
    search.value = state.q;

    const row = $("#cuisine-row");
    row.innerHTML = cuisines.map((c) => `<button type="button" class="cuisine" data-c="${c.slug}">${c.emoji} ${c.name}</button>`).join("");

    function isOpenNow() {
      const h = new Date().getHours();
      return (r) => { const seed = r.id.length % 3; return seed === 0 ? h >= 8 && h < 23 : seed === 1 ? h >= 11 && h < 22 : h >= 7 && h < 18; };
    }
    function render() {
      const openFn = isOpenNow();
      let list = restaurants.filter((r) =>
        (state.city === "all" || r.city === state.city) &&
        (state.cuisine === "all" || (state.cuisine === "flash" ? r.flash : r.cuisines.includes(state.cuisine))) &&
        (!state.open || openFn(r)) &&
        (!state.favOnly || favs.has(r.id)) &&
        (!state.q || (r.name + " " + r.area + " " + r.cuisines.join(" ") + " " + r.deals.map((d) => d.label).join(" ")).toLowerCase().includes(state.q.toLowerCase()))
      );
      const sorters = {
        recommended: (a, b) => (b.flash - a.flash) || (b.rating * Math.log(b.reviews) - a.rating * Math.log(a.reviews)),
        rating: (a, b) => b.rating - a.rating,
        distance: (a, b) => a.distance - b.distance,
        newest: (a, b) => (b.isNew - a.isNew) || b.rating - a.rating,
        discount: (a, b) => maxPct(b) - maxPct(a)
      };
      list.sort(sorters[state.sort]);
      const cName = state.city === "all" ? "the UK" : cityName(state.city);
      const cuis = state.cuisine === "all" ? "Restaurants" : state.cuisine === "flash" ? "Flash deals" : cuisineName(state.cuisine) + " restaurants";
      title.textContent = `${cuis} in ${cName}`;
      document.title = `${cuis} in ${cName} — deals & discounts | Discount Buddy`;
      count.textContent = `${list.length} ${list.length === 1 ? "place" : "places"} with deals`;
      $$(".cuisine", row).forEach((b) => b.classList.toggle("is-on", b.dataset.c === state.cuisine));

      const pages = Math.max(1, Math.ceil(list.length / PER));
      state.page = Math.min(state.page, pages);
      const slice = list.slice((state.page - 1) * PER, state.page * PER);
      if (!slice.length) {
        const c = cities.find((x) => x.slug === state.city);
        grid.innerHTML = `<div class="empty" style="grid-column:1/-1"><div class="big">🍽️</div><h3>${c && c.status !== "live" ? `We're coming to ${c.name} soon` : "No matches yet"}</h3><p class="muted">${c && c.status !== "live" ? "We're onboarding partner restaurants now. Get the app to be first to know when deals go live." : "Try a different cuisine, clear your search or switch city."}</p><button class="btn btn--primary" type="button" data-reset>Clear filters</button></div>`;
      } else grid.innerHTML = slice.map(restCard).join("");
      observeReveals(grid);

      pag.innerHTML = pages < 2 ? "" :
        `<button type="button" data-p="${state.page - 1}" ${state.page === 1 ? "disabled" : ""} aria-label="Previous page">‹</button>` +
        Array.from({ length: pages }, (_, i) => `<button type="button" data-p="${i + 1}" class="${i + 1 === state.page ? "is-on" : ""}">${i + 1}</button>`).join("") +
        `<button type="button" data-p="${state.page + 1}" ${state.page === pages ? "disabled" : ""} aria-label="Next page">›</button>`;

      const u = new URLSearchParams();
      if (state.city !== "all") u.set("city", state.city);
      if (state.cuisine !== "all") u.set("cuisine", state.cuisine);
      if (state.q) u.set("q", state.q);
      history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : ""));
    }
    function maxPct(r) { return Math.max(0, ...r.deals.map((d) => d.kind === "bogo" ? 50 : parseInt(d.short) || 0)); }

    row.addEventListener("click", (e) => { const b = e.target.closest(".cuisine"); if (!b) return; state.cuisine = b.dataset.c; state.page = 1; render(); });
    citySel.addEventListener("change", () => { state.city = citySel.value; state.page = 1; render(); });
    let st; search.addEventListener("input", () => { clearTimeout(st); st = setTimeout(() => { state.q = search.value.trim(); state.page = 1; render(); }, 180); });
    $("#open-now").addEventListener("change", (e) => { state.open = e.target.checked; state.page = 1; render(); });
    $("#fav-only").addEventListener("change", (e) => { state.favOnly = e.target.checked; state.page = 1; render(); });
    $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; state.page = 1; render(); });
    pag.addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (!b || b.disabled) return; state.page = Number(b.dataset.p); render(); grid.scrollIntoView({ behavior: "smooth", block: "start" }); });
    grid.addEventListener("click", (e) => { if (e.target.closest("[data-reset]")) { Object.assign(state, { cuisine: "all", q: "", open: false, favOnly: false, page: 1 }); search.value = ""; $("#open-now").checked = false; $("#fav-only").checked = false; render(); } });
    render();
    const on = $(".cuisine.is-on", row); if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
  }

  /* ---------------- Restaurant detail ---------------- */
  if (page === "restaurant") {
    const id = new URLSearchParams(location.search).get("id");
    const r = restaurants.find((x) => x.id === id) || restaurants[0];
    document.title = `${r.name}, ${r.area} — deals | Discount Buddy`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", `${r.name} in ${r.area}, ${cityName(r.city)}: ${r.deals.map((d) => d.label).join(", ")}. Redeem with the Discount Buddy app.`);
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const today = (new Date().getDay() + 6) % 7;
    const hours = days.map((d, i) => [d, i < 4 ? "11:30 – 22:00" : i < 6 ? "11:30 – 23:00" : "12:00 – 21:00"]);
    const reviewsFor = reviews.slice(0, 4).map((x, i) => ({ ...x, date: ["2 days ago", "1 week ago", "2 weeks ago", "1 month ago"][i] }));
    const menu = menuTemplates.default;
    const similar = restaurants.filter((x) => x.id !== r.id && x.city === r.city && x.cuisines.some((c) => r.cuisines.includes(c))).concat(restaurants.filter((x) => x.id !== r.id && x.city === r.city)).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);

    $("#detail").innerHTML = `
      <div class="detail-hero"><img src="${r.img.replace("w=900", "w=1600")}" alt="${esc(r.name)}" data-fallback="${r.emoji}"></div>
      <div class="container">
        <div class="detail-wrap">
          <article class="detail-main">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a>›<a href="restaurants.html?city=${r.city}">${cityName(r.city)}</a>›<span>${esc(r.name)}</span></nav>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">${r.isNew ? '<span class="chip chip--purple">NEW</span>' : ""}${r.flash ? `<span class="chip">${I.bolt}Flash deal today</span>` : ""}${r.cuisines.map((c) => `<span class="chip chip--purple">${esc(cuisineName(c))}</span>`).join("")}</div>
            <h1>${esc(r.name)}</h1>
            <div class="rest-meta" style="font-size:1rem;margin-bottom:18px"><span class="rating">${I.star}${r.rating.toFixed(1)} <small>(${r.reviews} reviews)</small></span><span>${I.pin}${esc(r.area)}, ${cityName(r.city)}</span><span>${r.price}</span></div>
            <p style="font-size:1.08rem;color:#3B3552">${esc(r.about)}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <button class="btn btn--primary" data-download type="button">Reserve a table</button>
              <button class="btn btn--ghost fav-btn-inline" type="button" data-share>${I.share} Share</button>
              <button class="btn btn--ghost" type="button" data-fav-inline>${favs.has(r.id) ? I.heartFill : I.heart} <span>${favs.has(r.id) ? "Saved" : "Save"}</span></button>
            </div>
            <div class="tabs" role="tablist">
              <button class="is-on" data-tab="deals" role="tab">Deals</button>
              <button data-tab="menu" role="tab">Menu</button>
              <button data-tab="reviews" role="tab">Reviews</button>
              <button data-tab="info" role="tab">Info</button>
            </div>
            <div class="tab-panel is-on" id="tab-deals">
              <div class="deal-list">${r.deals.map((d) => `<div class="deal-card"><div class="amt">${esc(d.short)}</div><div><h4>${esc(d.label)}</h4><p>${esc(d.desc)} · Valid once per day · Dine-in</p></div></div>`).join("")}</div>
              <p class="muted" style="margin-top:16px;font-size:.9rem">Deals are redeemed in the Discount Buddy app — show your QR code to staff and they'll validate it in seconds. Terms are shown on each deal in the app.</p>
            </div>
            <div class="tab-panel" id="tab-menu">${menu.map((m) => `<div class="menu-item"><div><h4>${m.name}</h4><p>${m.desc}</p></div><span class="menu-price">£${m.price.toFixed(2)}</span></div>`).join("")}<p class="muted" style="margin-top:14px;font-size:.88rem">Sample menu. The full, up-to-date menu is in the app.</p></div>
            <div class="tab-panel" id="tab-reviews">${reviewsFor.map((x) => `<div class="review"><div class="review-head"><img src="assets/img/avatar${x.avatar}.jpg" alt=""><div><b>${esc(x.name)}</b><div class="stars">${"★".repeat(x.stars)}${"☆".repeat(5 - x.stars)}</div></div><small class="muted" style="margin-left:auto">${x.date}</small></div><p style="margin:0;color:#3B3552">${esc(x.text)}</p></div>`).join("")}</div>
            <div class="tab-panel" id="tab-info">
              <ul class="info-list">
                <li>${I.pin}<span>${esc(r.area)}, ${cityName(r.city)} — exact address and directions in the app</span></li>
                <li>${I.clock}<span>Opening hours below — live availability shown in the app</span></li>
                <li>${I.tag}<span>Price range ${r.price} · Dine-in &amp; walk-ins welcome</span></li>
              </ul>
            </div>
          </article>
          <aside class="detail-side">
            <div class="card" style="padding:24px">
              <h3 style="margin-bottom:6px">Today's best deal</h3>
              <div class="deal-card" style="margin:12px 0 16px"><div class="amt">${esc(r.deals[0].short)}</div><div><h4>${esc(r.deals[0].label)}</h4><p>${esc(r.deals[0].desc)}</p></div></div>
              <button class="btn btn--primary btn--block" data-download type="button">Redeem in the app</button>
              <p class="muted center" style="font-size:.82rem;margin:10px 0 0">Free for diners · No subscription</p>
            </div>
            <div class="card" style="padding:24px">
              <h3 style="margin-bottom:12px">Opening hours</h3>
              <table class="hours">${hours.map(([d, h], i) => `<tr class="${i === today ? "today" : ""}"><td>${d}</td><td>${h}</td></tr>`).join("")}</table>
            </div>
          </aside>
        </div>
        ${similar.length ? `<section class="section" style="padding-bottom:0"><h2 style="font-size:1.8rem">More deals nearby</h2><div class="rest-grid" style="margin-top:24px">${similar.map(restCard).join("")}</div></section>` : ""}
      </div>`;
    observeReveals($("#detail"));

    // JSON-LD for SEO
    const ld = document.createElement("script"); ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Restaurant", name: r.name, servesCuisine: r.cuisines.map(cuisineName), priceRange: r.price, address: { "@type": "PostalAddress", addressLocality: cityName(r.city), addressCountry: "GB" }, aggregateRating: { "@type": "AggregateRating", ratingValue: r.rating, reviewCount: r.reviews } });
    document.head.appendChild(ld);

    $(".tabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tab]"); if (!b) return;
      $$(".tabs button").forEach((x) => x.classList.toggle("is-on", x === b));
      $$(".tab-panel").forEach((p) => p.classList.toggle("is-on", p.id === "tab-" + b.dataset.tab));
    });
    $("[data-share]").addEventListener("click", async () => {
      const data = { title: r.name + " on Discount Buddy", text: `${r.deals[0].label} at ${r.name}`, url: location.href };
      try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); toast("Link copied to clipboard"); } } catch (e) { /* cancelled */ }
    });
    $("[data-fav-inline]").addEventListener("click", (e) => {
      const b = e.currentTarget;
      if (favs.has(r.id)) favs.delete(r.id); else favs.add(r.id);
      store.set("favs", [...favs]);
      b.innerHTML = `${favs.has(r.id) ? I.heartFill : I.heart} <span>${favs.has(r.id) ? "Saved" : "Save"}</span>`;
      toast(favs.has(r.id) ? "Saved to favourites ❤" : "Removed from favourites");
    });
  }

  /* ---------------- FAQ page ---------------- */
  const faqRoot = $("#faq-root");
  if (faqRoot) {
    const groups = { diners: "For diners", partners: "For restaurants", account: "App & account" };
    const tabs = $("#faq-tabs");
    let current = (location.hash || "").replace("#", "");
    if (!groups[current]) current = "diners";
    tabs.innerHTML = Object.entries(groups).map(([k, l]) => `<button type="button" data-g="${k}">${l}</button>`).join("");
    function draw() {
      $$("button", tabs).forEach((b) => b.classList.toggle("is-on", b.dataset.g === current));
      faqRoot.innerHTML = faqs[current].map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}</summary><div><p>${esc(a)}</p></div></details>`).join("");
    }
    tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; current = b.dataset.g; history.replaceState(null, "", "#" + current); draw(); });
    draw();
    // FAQPage structured data
    const ld = document.createElement("script"); ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [].concat(...Object.values(faqs)).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
    document.head.appendChild(ld);
  }
  // Inline FAQ blocks (e.g. partners page): <div data-faq="partners"></div>
  $$("[data-faq]").forEach((el) => {
    const list = faqs[el.dataset.faq] || [];
    const n = Number(el.dataset.limit) || list.length;
    el.innerHTML = list.slice(0, n).map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}</summary><div><p>${esc(a)}</p></div></details>`).join("");
  });

  /* ---------------- Forms ---------------- */
  function validate(form) {
    let ok = true;
    $$("[required]", form).forEach((f) => {
      const wrap = f.closest(".field");
      let msg = "";
      if (f.type === "checkbox" ? !f.checked : !f.value.trim()) msg = "This field is required";
      else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.value.trim())) msg = "Please enter a valid email";
      else if (f.type === "tel" && f.value.replace(/\D/g, "").length < 7) msg = "Please enter a valid phone number";
      if (wrap) { wrap.classList.toggle("has-error", !!msg); const err = $(".err", wrap); if (err) err.textContent = msg; }
      if (msg) { if (ok) f.focus(); ok = false; }
    });
    return ok;
  }
  function mailtoFallback(subject, data) {
    const body = Object.entries(data).map(([k, v]) => `${k.replace(/_/g, " ")}: ${v || "-"}`).join("\n");
    return `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  // Partner form → backend partner-requests endpoint, with email fallback.
  const pForm = $("#partner-form");
  if (pForm) {
    pForm.addEventListener("submit", async (e) => {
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
        comments: (fd.get("comments") || "").trim()
      };
      const btn = $("button[type=submit]", pForm); const label = btn.textContent;
      btn.disabled = true; btn.textContent = "Sending…";
      const card = pForm.closest(".form-card");
      try {
        const ctrl = new AbortController(); const tm = setTimeout(() => ctrl.abort(), 12000);
        const res = await fetch(C.apiBase + C.partnerEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data), signal: ctrl.signal });
        clearTimeout(tm);
        if (!res.ok) throw new Error("HTTP " + res.status);
        card.classList.add("is-done");
      } catch (err) {
        // Network/CORS failure — fall back to a pre-filled email so no lead is lost.
        $("#partner-fallback").href = mailtoFallback("New restaurant partner enquiry: " + data.restaurant_name, data);
        card.classList.add("is-done");
        $("#partner-success-text").innerHTML = `We couldn't reach our server just now. Please <a id="partner-fallback-2" href="${mailtoFallback("New restaurant partner enquiry: " + data.restaurant_name, data)}" style="color:var(--purple-700);text-decoration:underline">send your details by email</a> and our partnership team will be in touch.`;
      } finally { btn.disabled = false; btn.textContent = label; }
    });
  }

  // Contact form → opens a pre-filled email (no backend endpoint for general enquiries).
  const cForm = $("#contact-form");
  if (cForm) {
    const topic = new URLSearchParams(location.search).get("topic");
    if (topic && cForm.topic) cForm.topic.value = topic;
    cForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate(cForm)) return;
      const fd = new FormData(cForm);
      const data = { name: fd.get("name"), email: fd.get("email"), topic: fd.get("topic"), message: fd.get("message") };
      window.location.href = mailtoFallback(`[Website] ${data.topic} — ${data.name}`, data);
      cForm.closest(".form-card").classList.add("is-done");
    });
  }

  // Newsletter / waitlist (city coming soon)
  $$("[data-waitlist]").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("input[type=email]", f);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { email.focus(); toast("Please enter a valid email"); return; }
    window.location.href = mailtoFallback("Notify me when Discount Buddy launches", { email: email.value.trim(), city: ($("select", f) || {}).value || "" });
    toast("Thanks! We'll let you know.");
    f.reset();
  }));

  $$(".field input, .field textarea, .field select").forEach((f) => f.addEventListener("input", () => { const w = f.closest(".field"); if (w) { w.classList.remove("has-error"); const er = $(".err", w); if (er) er.textContent = ""; } }));

  /* ---------------- Spin to Win demo ---------------- */
  const wheel = $("#wheel");
  if (wheel) {
    const prizes = ["10% OFF", "Free Drink", "2 for 1", "Try again", "£5 OFF", "Free Dessert", "20% OFF", "Bonus Stamp"];
    wheel.innerHTML = prizes.map((p, i) => `<span style="transform: rotate(${i * 45 + 22.5 - 90}deg) translate(38px, -7px)">${p}</span>`).join("");
    let rot = 0, busy = false;
    $("#spin-btn").addEventListener("click", () => {
      if (busy) return; busy = true;
      const idx = Math.floor(Math.random() * prizes.length);
      const target = 360 - (idx * 45 + 22.5);
      rot = rot - (rot % 360) + 360 * 5 + target;
      wheel.style.transform = `rotate(${rot}deg)`;
      $("#spin-result").textContent = "Spinning…";
      setTimeout(() => {
        busy = false;
        $("#spin-result").textContent = prizes[idx] === "Try again" ? "So close! In the app you'll get more spins during campaigns 🎡" : `🎉 You won: ${prizes[idx]} — claim real prizes in the app`;
      }, 4300);
    });
  }

  /* ---------------- Counters ---------------- */
  const counters = $$("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, end = Number(el.dataset.count), pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
      const t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / 1200); el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); io.unobserve(el);
    }), { threshold: .5 });
    counters.forEach((c) => io.observe(c));
  }

  /* ---------------- Year in legal pages ---------------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
