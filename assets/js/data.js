/* =========================================================
   Discount Buddy — site configuration
   ---------------------------------------------------------
   No listings, reviews, cities or FAQs live here any more:
   all of that is loaded live from the Django backend's public
   website API (/api/web/v1/…) and managed in Django admin.

   API base resolution (first match wins):
     1. <meta name="db-api-base" content="https://…"> on the page
     2. window.DB_API_BASE set before this script
     3. localhost / 127.0.0.1 → http://127.0.0.1:8000 (local Django)
     4. production backend
   ========================================================= */
window.DB = (function () {
  function resolveApiBase() {
    var meta = document.querySelector('meta[name="db-api-base"]');
    if (meta && meta.content) return meta.content.replace(/\/+$/, "");
    if (window.DB_API_BASE) return String(window.DB_API_BASE).replace(/\/+$/, "");
    var h = location.hostname;
    if (h === "localhost" || h === "127.0.0.1") return "http://127.0.0.1:8000";
    return "https://discountbuddy.markitupgroup.com";
  }

  var config = {
    brand: "Discount Buddy",
    company: "MarkitUp Group Limited",
    companyNumber: "16979278",
    registeredOffice: "Office 339, Regus Admirals Park, Victory Way, Crossways Business Park, Dartford, Kent, England, DA2 6QD",
    parentSite: "https://markitupgroup.com",
    country: "United Kingdom",
    apiBase: resolveApiBase(),
    apiPath: "/api/web/v1/",
    deleteAccountUrl: "https://discountbuddy.markitupgroup.com/delete-account/",
    // Bootstrap values so store badges work before the API answers.
    // The live values come from Django admin → Website → Site settings.
    appStore: "https://apps.apple.com/gb/app/discount-buddy-deals/id6760362068",
    playStore: "https://play.google.com/store/apps/details?id=com.discountbuddy.app",
    email: "discountbuddy@markitupgroup.com"
  };

  return { config: config };
})();
