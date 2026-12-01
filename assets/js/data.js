/* =========================================================
   Discount Buddy — site content & configuration
   ---------------------------------------------------------
   Everything editable lives here: store links, contact info,
   cities, cuisines, restaurants, reviews and FAQs.

   NOTE: The restaurants and reviews below are SAMPLE content
   for layout/demo purposes. Replace them with real partner
   listings and genuine store reviews before going live.
   ========================================================= */
window.DB = (function () {
  const U = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

  const config = {
    brand: "Discount Buddy",
    company: "MarkitUp Group Limited",
    parentSite: "https://markitupgroup.com",
    email: "discountbuddy@markitupgroup.com",
    country: "United Kingdom",
    playStore: "https://play.google.com/store/apps/details?id=com.discountbuddy.app",
    appStore: "https://apps.apple.com/gb/app/discount-buddy-deals/id6760362068",
    // Backend (Django) — public partner-request endpoint used by the partner form.
    // Requires CORS to allow this website's origin (see README).
    apiBase: "https://discountbuddy.markitupgroup.com",
    partnerEndpoint: "/user/api/restaurants/partner-requests", // no trailing slash: backend router uses trailing_slash=False
    deleteAccountUrl: "https://discountbuddy.markitupgroup.com/delete-account/",
    socials: {
      instagram: "https://www.instagram.com/",
      tiktok: "https://www.tiktok.com/",
      facebook: "https://www.facebook.com/",
      linkedin: "https://www.linkedin.com/"
    }
  };

  const cities = [
    { slug: "london", name: "London", status: "live", img: U("photo-1513635269975-59663e0ac1ad", 700) },
    { slug: "manchester", name: "Manchester", status: "onboarding", img: U("photo-1515586838455-8f8f940d6853", 700) },
    // Cities without a verified photo render as a branded gradient tile with an emoji.
    { slug: "birmingham", name: "Birmingham", status: "onboarding", img: null, emoji: "🏙️", bg: "linear-gradient(135deg,#7C3AED,#F97316)" },
    { slug: "leeds", name: "Leeds", status: "soon", img: null, emoji: "🦉", bg: "linear-gradient(135deg,#4C1D95,#D946EF)" },
    { slug: "liverpool", name: "Liverpool", status: "soon", img: null, emoji: "⚓", bg: "linear-gradient(135deg,#C026D3,#F97316)" },
    { slug: "brighton", name: "Brighton", status: "soon", img: null, emoji: "🎡", bg: "linear-gradient(135deg,#8B5CF6,#06B6D4)" },
    { slug: "bristol", name: "Bristol", status: "soon", img: null, emoji: "🎈", bg: "linear-gradient(135deg,#EA580C,#D946EF)" },
    { slug: "edinburgh", name: "Edinburgh", status: "soon", img: U("photo-1506377585622-bedcbb027afc", 700) }
  ];

  const cuisines = [
    { slug: "all", name: "All", emoji: "✨" },
    { slug: "flash", name: "Flash Deals", emoji: "⚡" },
    { slug: "burgers", name: "Burgers", emoji: "🍔" },
    { slug: "pizza", name: "Pizza", emoji: "🍕" },
    { slug: "sushi", name: "Sushi", emoji: "🍣" },
    { slug: "indian", name: "Indian", emoji: "🍛" },
    { slug: "cafe", name: "Café", emoji: "☕" },
    { slug: "breakfast", name: "Breakfast", emoji: "🥞" },
    { slug: "italian", name: "Italian", emoji: "🍝" },
    { slug: "asian", name: "Asian", emoji: "🥢" },
    { slug: "ramen", name: "Ramen", emoji: "🍜" },
    { slug: "vegan", name: "Vegan", emoji: "🌱" },
    { slug: "halal", name: "Halal", emoji: "🥙" },
    { slug: "mexican", name: "Mexican", emoji: "🌮" },
    { slug: "steak", name: "Steak & Grill", emoji: "🥩" },
    { slug: "desserts", name: "Desserts", emoji: "🍰" },
    { slug: "healthy", name: "Healthy", emoji: "🥗" },
    { slug: "middle-eastern", name: "Middle Eastern", emoji: "🧆" },
    { slug: "bar", name: "Bars", emoji: "🍹" }
  ];

  // Deal "kinds" map to the offer types restaurants can create in the merchant app.
  const D = {
    pct: (n, note = "Off your total bill") => ({ kind: "pct", short: `${n}% OFF`, label: `${n}% Discount`, desc: note }),
    bogo: (item = "Main") => ({ kind: "bogo", short: "2 for 1", label: `2 for 1 ${item}`, desc: `Order two ${item.toLowerCase()}s, pay for one` }),
    fixed: (n, min) => ({ kind: "fixed", short: `£${n} OFF`, label: `£${n} Off`, desc: `When you spend £${min} or more` }),
    free: (item) => ({ kind: "free", short: "FREE", label: `Free ${item}`, desc: `With any main dish` }),
    combo: (price, what) => ({ kind: "combo", short: `£${price}`, label: `£${price} ${what}`, desc: "Set combo deal" }),
    flash: (n) => ({ kind: "flash", short: `${n}% OFF`, label: `Flash: ${n}% Off`, desc: "Limited time — today only" })
  };

  const restaurants = [
    { id: "the-copper-pan", name: "The Copper Pan", area: "Shoreditch", city: "london", cuisines: ["burgers", "halal"], rating: 4.8, reviews: 214, price: "££", img: U("photo-1568901346375-23c9450c58cd"), emoji: "🍔", isNew: false, flash: true, distance: 0.4, deals: [D.bogo("Burger"), D.free("Soft Drink"), D.flash(30)], about: "Smash burgers on brioche, hand-cut fries and thick shakes. Our patties are 100% British beef, pressed on a screaming-hot flat-top for that crispy edge." },
    { id: "nonna-rosa", name: "Nonna Rosa Pizzeria", area: "Camden", city: "london", cuisines: ["pizza", "italian"], rating: 4.7, reviews: 389, price: "££", img: U("photo-1513104890138-7c749659a591"), emoji: "🍕", isNew: false, flash: false, distance: 1.2, deals: [D.bogo("Pizza"), D.pct(20)], about: "48-hour fermented dough, San Marzano tomatoes and fior di latte, blistered in a wood-fired oven at 450°C." },
    { id: "kumo-sushi", name: "Kumo Sushi & Handroll", area: "Soho", city: "london", cuisines: ["sushi", "asian"], rating: 4.9, reviews: 167, price: "£££", img: U("photo-1579871494447-9811cf80d66c"), emoji: "🍣", isNew: true, flash: false, distance: 0.8, deals: [D.pct(30, "On all handroll sets"), D.free("Miso Soup")], about: "A counter-style handroll bar. Crisp nori, warm rice and the freshest fish, handed straight across the counter." },
    { id: "spice-route", name: "Spice Route Kitchen", area: "Brick Lane", city: "london", cuisines: ["indian", "halal"], rating: 4.6, reviews: 502, price: "££", img: U("photo-1585937421612-70a008356fbe"), emoji: "🍛", isNew: false, flash: true, distance: 0.6, deals: [D.fixed(10, 40), D.free("Naan"), D.flash(25)], about: "Slow-cooked curries, charcoal tandoor grills and family recipes from Hyderabad to Lahore." },
    { id: "bean-and-bloom", name: "Bean & Bloom Café", area: "Islington", city: "london", cuisines: ["cafe", "breakfast", "vegan"], rating: 4.7, reviews: 143, price: "£", img: U("photo-1495474472287-4d71bcdd2085"), emoji: "☕", isNew: true, flash: false, distance: 2.1, deals: [D.bogo("Coffee"), D.combo(8, "Brunch Deal")], about: "Speciality coffee, plant-forward brunch plates and the best banana bread in N1." },
    { id: "green-bowl", name: "Green Bowl Co.", area: "Canary Wharf", city: "london", cuisines: ["healthy", "vegan"], rating: 4.5, reviews: 98, price: "£", img: U("photo-1512621776951-a57141f2eefd"), emoji: "🥗", isNew: false, flash: false, distance: 3.4, deals: [D.pct(25), D.free("Smoothie")], about: "Build-your-own grain bowls, cold-pressed juices and protein-packed salads for the lunch rush." },
    { id: "tonkotsu-lane", name: "Tonkotsu Lane", area: "Covent Garden", city: "london", cuisines: ["ramen", "asian"], rating: 4.8, reviews: 276, price: "££", img: U("photo-1569718212165-3a8278d5f624"), emoji: "🍜", isNew: false, flash: false, distance: 0.9, deals: [D.bogo("Ramen"), D.free("Gyoza")], about: "Pork bone broth simmered for 18 hours, springy noodles made fresh every morning." },
    { id: "ember-grill", name: "Ember Steak & Grill", area: "Mayfair", city: "london", cuisines: ["steak"], rating: 4.9, reviews: 188, price: "£££", img: U("photo-1600891964092-4316c288032e"), emoji: "🥩", isNew: false, flash: false, distance: 1.6, deals: [D.pct(20, "Food bill, Sun–Thu"), D.free("Glass of Wine")], about: "Dry-aged British steaks cooked over open embers, with proper sides and a serious wine list." },
    { id: "la-cantina", name: "La Cantina Taquería", area: "Brixton", city: "london", cuisines: ["mexican"], rating: 4.6, reviews: 154, price: "£", img: U("photo-1565299585323-38d6b0865b47"), emoji: "🌮", isNew: true, flash: true, distance: 4.0, deals: [D.combo(12, "Taco Trio + Drink"), D.flash(40)], about: "Street-style tacos on fresh nixtamal tortillas, mezcal margaritas and salsas made in-house." },
    { id: "sugar-and-steam", name: "Sugar & Steam", area: "Notting Hill", city: "london", cuisines: ["desserts", "cafe"], rating: 4.8, reviews: 121, price: "£", img: U("photo-1565958011703-44f9829ba187"), emoji: "🍰", isNew: false, flash: false, distance: 3.1, deals: [D.bogo("Dessert"), D.pct(15)], about: "Layer cakes, croissants and seasonal tarts baked fresh through the day." },
    { id: "pomegranate", name: "Pomegranate Mezze House", area: "Edgware Road", city: "london", cuisines: ["middle-eastern", "halal"], rating: 4.7, reviews: 233, price: "££", img: U("photo-1544025162-d76694265947"), emoji: "🧆", isNew: false, flash: false, distance: 2.4, deals: [D.fixed(8, 35), D.free("Mint Tea")], about: "Charcoal grills, warm flatbreads and a table full of mezze — made for sharing." },
    { id: "sunny-side", name: "Sunny Side Up", area: "Clapham", city: "london", cuisines: ["breakfast", "cafe"], rating: 4.6, reviews: 176, price: "£", img: U("photo-1484723091739-30a097e8f929"), emoji: "🥞", isNew: false, flash: false, distance: 4.6, deals: [D.combo(10, "Brunch + Coffee"), D.pct(20)], about: "All-day breakfast done properly: fluffy pancakes, eggs your way and bottomless filter coffee." },
    { id: "trattoria-sole", name: "Trattoria del Sole", area: "Marylebone", city: "london", cuisines: ["italian"], rating: 4.7, reviews: 208, price: "££", img: U("photo-1551183053-bf91a1d81141"), emoji: "🍝", isNew: false, flash: false, distance: 1.9, deals: [D.bogo("Pasta"), D.free("Tiramisu")], about: "Fresh pasta rolled by hand every morning, slow Sunday ragù and a sunny little terrace." },
    { id: "neon-tiki", name: "Neon Tiki Bar", area: "Dalston", city: "london", cuisines: ["bar"], rating: 4.5, reviews: 87, price: "££", img: U("photo-1514362545857-3bc16c4c7d1b"), emoji: "🍹", isNew: true, flash: true, distance: 3.8, deals: [D.bogo("Cocktail"), D.flash(30)], about: "Rum-forward tropical cocktails, small plates and DJs from Thursday to Saturday." },
    { id: "bao-and-co", name: "Bao & Co.", area: "Chinatown", city: "london", cuisines: ["asian"], rating: 4.8, reviews: 312, price: "£", img: U("photo-1563245372-f21724e3856d"), emoji: "🥟", isNew: false, flash: false, distance: 0.7, deals: [D.pct(25), D.combo(9, "Bao Lunch Box")], about: "Pillowy steamed bao, crispy chicken and Taiwanese street snacks." },
    { id: "the-garden-table", name: "The Garden Table", area: "Hackney", city: "london", cuisines: ["vegan", "healthy"], rating: 4.6, reviews: 95, price: "££", img: U("photo-1540189549336-e6e99c3679fe"), emoji: "🌱", isNew: false, flash: false, distance: 3.2, deals: [D.pct(20), D.free("Kombucha")], about: "100% plant-based seasonal plates from small UK growers." },
    // Manchester
    { id: "northern-crust", name: "Northern Crust", area: "Northern Quarter", city: "manchester", cuisines: ["pizza"], rating: 4.7, reviews: 141, price: "££", img: U("photo-1565299624946-b28f40a0ae38"), emoji: "🍕", isNew: true, flash: false, distance: 0.5, deals: [D.bogo("Pizza"), D.free("Garlic Bread")], about: "Neapolitan-style pies with Lancashire twists in the heart of the NQ." },
    { id: "curry-mile-house", name: "Curry Mile House", area: "Rusholme", city: "manchester", cuisines: ["indian", "halal"], rating: 4.6, reviews: 198, price: "£", img: U("photo-1631515243349-e0cb75fb8d3a"), emoji: "🍛", isNew: false, flash: true, distance: 2.2, deals: [D.pct(30), D.flash(35)], about: "A Curry Mile favourite for sizzling karahis and charcoal kebabs." },
    { id: "ancoats-coffee", name: "Ancoats Coffee Lab", area: "Ancoats", city: "manchester", cuisines: ["cafe", "breakfast"], rating: 4.8, reviews: 76, price: "£", img: U("photo-1509042239860-f550ce710b93"), emoji: "☕", isNew: false, flash: false, distance: 1.0, deals: [D.bogo("Coffee")], about: "Small-batch roastery with a café out front. Pastries from the bakery next door." },
    { id: "smoke-and-bone", name: "Smoke & Bone BBQ", area: "Deansgate", city: "manchester", cuisines: ["steak", "burgers"], rating: 4.7, reviews: 133, price: "££", img: U("photo-1529193591184-b1d58069ecdd"), emoji: "🍖", isNew: false, flash: false, distance: 0.8, deals: [D.fixed(10, 40), D.free("Side")], about: "Low-and-slow Texas-style brisket, ribs and pulled pork." },
    // Birmingham
    { id: "balti-brothers", name: "Balti Brothers", area: "Balti Triangle", city: "birmingham", cuisines: ["indian", "halal"], rating: 4.8, reviews: 254, price: "£", img: U("photo-1601050690597-df0568f70950"), emoji: "🍛", isNew: false, flash: false, distance: 2.7, deals: [D.bogo("Balti"), D.free("Naan")], about: "Proper Brummie balti, served sizzling in the steel bowl it was cooked in." },
    { id: "jewellery-q-brunch", name: "Quarter Brunch Club", area: "Jewellery Quarter", city: "birmingham", cuisines: ["breakfast", "cafe"], rating: 4.6, reviews: 88, price: "£", img: U("photo-1533089860892-a7c6f0a88666"), emoji: "🥞", isNew: true, flash: false, distance: 1.1, deals: [D.pct(20), D.combo(11, "Brunch + Juice")], about: "Brunch until 4pm, every day. Shakshuka, stacks and great coffee." },
    { id: "digbeth-dumpling", name: "Digbeth Dumpling Co.", area: "Digbeth", city: "birmingham", cuisines: ["asian"], rating: 4.7, reviews: 102, price: "£", img: U("photo-1496116218417-1a781b1c416c"), emoji: "🥟", isNew: false, flash: true, distance: 0.9, deals: [D.pct(25), D.flash(30)], about: "Hand-folded dumplings and chilli oil noodles in a converted Digbeth warehouse." }
  ];

  const menuTemplates = {
    default: [
      { name: "Chef's Signature", desc: "Our most-loved dish, made fresh to order", price: 14.5 },
      { name: "House Sharing Plate", desc: "A generous selection for two", price: 18 },
      { name: "Seasonal Special", desc: "Ask your server about today's special", price: 13 },
      { name: "Side of the Day", desc: "Perfect alongside any main", price: 4.5 },
      { name: "Homemade Dessert", desc: "Baked in-house daily", price: 6.5 },
      { name: "Soft Drinks", desc: "Cola, lemonade, sparkling water", price: 3 }
    ]
  };

  // Illustrative reviews — replace with real App Store / Google Play reviews before launch.
  const reviews = [
    { name: "Priya S.", city: "London", text: "Found a little ramen spot two streets from my office and saved 50% with the 2-for-1. Now it's my Friday ritual.", stars: 5, avatar: 1 },
    { name: "Tom W.", city: "Manchester", text: "Booking a table and getting the discount in the same app is so easy. Staff scanned the QR in seconds.", stars: 5, avatar: 2 },
    { name: "Aisha K.", city: "London", text: "The loyalty stamps are brilliant — no more losing paper cards. Got my free coffee last week ☕", stars: 5, avatar: 3 },
    { name: "Jamie L.", city: "Birmingham", text: "Spin to win gave me a free dessert. Didn't expect to love that feature as much as I do!", stars: 5, avatar: 4 },
    { name: "Sofia M.", city: "London", text: "Great way to try new places without the risk. The deals are actually good, not tiny 5% offers.", stars: 4, avatar: 5 },
    { name: "Daniel R.", city: "London", text: "Flash deals at lunchtime are a game changer. Saved about £40 this month on lunches alone.", stars: 5, avatar: 6 },
    { name: "Hannah P.", city: "Manchester", text: "Clean app, easy map, deals clearly explained. Exactly what a food app should be.", stars: 5, avatar: 1 },
    { name: "Omar A.", city: "Birmingham", text: "Love that I can filter halal places and see the deals straight away.", stars: 5, avatar: 2 }
  ];

  const faqs = {
    diners: [
      ["Is Discount Buddy free to use?", "Yes. Downloading the app, browsing restaurants and redeeming deals is free for diners. There's no subscription to sign up for."],
      ["How do I redeem a deal?", "Open the restaurant in the app, choose the deal you want and tap redeem. Show the redemption screen (or QR code) to the staff when you order or ask for the bill, and they'll validate it in seconds."],
      ["Can I use a deal multiple times?", "Most deals can be used once per day, but every deal card shows its own terms — such as valid days, times and minimum spend — so always check before you order."],
      ["Do I need to book a table?", "Not always. Many deals are walk-in friendly, but you can request a reservation through the app and the restaurant will confirm or decline it. Booking is a good idea at busy times."],
      ["What if a restaurant refuses a deal?", "Please contact our support team straight away from the Help & Support section in the app or by email. We take this seriously and will resolve it for you."],
      ["What are digital loyalty cards?", "Partner restaurants can offer digital stamp cards. Every visit, staff scan your in-app QR code to add a stamp. Once the card is full, you unlock the reward — like a free meal or coffee."],
      ["What is Spin to Win?", "Spin to Win is an in-app game run during special campaigns. Spin the wheel to win rewards such as discounts, free items or vouchers that are added to your account."],
      ["How do I delete my account?", "You can request account deletion from your profile in the app, or using our account deletion page. Your personal data will be removed in line with our privacy policy."]
    ],
    partners: [
      ["How do I join as a restaurant partner?", "Fill in the partner form on our Become a Partner page (or in the app under 'Join as Partner'). Our partnership team will get in touch, help set up your profile and publish your first offer."],
      ["Who controls the offers?", "You do. Create percentage discounts, fixed-amount offers, combo deals, 2-for-1s, seasonal or limited-time campaigns — and pause or edit them whenever you like from the merchant dashboard."],
      ["Do I need any extra hardware?", "No. Deals and loyalty stamps are validated by scanning the customer's QR code with the Discount Buddy merchant app on any smartphone."],
      ["How do reservations work?", "Diners request a table through the app. You see the party size and preferred time on your dashboard and simply accept or decline — you're in control at every step."],
      ["What is the Founding Partner programme?", "The first 50 restaurant partners receive a complimentary professional reel (worth £200) — professional filming, editing and creative direction to showcase your restaurant."],
      ["Do you limit how many restaurants join per area?", "Yes. We intentionally limit onboarding within each area to help maintain visibility and exposure for our restaurant partners."],
      ["What insights will I get?", "Your dashboard shows restaurant views and clicks, booking activity, offer performance and redemptions, ratings and reviews, and how your activity changes over time."]
    ],
    account: [
      ["Which devices are supported?", "Discount Buddy is available for iPhone on the App Store and for Android on Google Play."],
      ["Why does the app ask for my location?", "Location lets us show deals and restaurants near you and sort by distance. You can turn it off at any time in your phone settings and browse by city instead."],
      ["How do I update my profile?", "Go to the Profile tab and tap 'Edit profile' to update your name, photo and other details."],
      ["How do notifications work?", "We'll notify you about booking updates, rewards and new deals near you. You can manage notification preferences in the app or your device settings."]
    ]
  };

  return { config, cities, cuisines, restaurants, menuTemplates, reviews, faqs };
})();
