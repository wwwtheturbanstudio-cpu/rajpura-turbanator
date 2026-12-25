// =========================================================================
// TURBAN STUDIO — Curated Product Catalog (17 Active Products · Worldwide Order)
// Owner: Nishan Singh Lubana | +91 9888565571 | www.theturbanstudio@gmail.com
// Categories:
//   - Dastaar Gift Boxes & Combo with Accessories (3): Foundation, Essential, Duo
//   - Dastaar / Turban & Fifty (2): Single Turban, Turban Fifty (16 shades)
//   - Baaj / Salai (3): Simple Baaj / Salai, Royal Engraved, Round Head
//   - Beard Brushes (2)
//   - Wooden Combs / Kanga (4) — includes Natural Sandalwood Hair Comb (no leather case)
//   - Pagg Pins (3)
// Removed: EasyFit Base, AK-47 Baaj, Sandalwood Comb with Leather Case, Designer_Turban.png
// =========================================================================

export const BRAND = {
  name: "THE TURBAN STUDIO",
  shortName: "The Turban Studio",
  ownerName: "Nishan Singh Lubana",
  tagline: "Crowned in Tradition · Tied in Pride",
  subline: "Dastaar · Shaan · Heritage",
  email: "www.theturbanstudio@gmail.com",
  emailSupportNote:
    "Share any query, order issue, failed transaction, or technical issue at www.theturbanstudio@gmail.com.",
  phone: "+91 9888565571",
  phoneHref: "+919888565571",
  whatsappNumber: "919888565571",
  hours: "Monday–Sunday, 9:00 AM – 8:00 PM IST",
  location: "Rajpura, Punjab, India",
  shippingRegion: "Worldwide Order",
  freeShippingThresholdCAD: 80, // ~₹4,960 INR display threshold
  currencies: {
    INR: { code: "INR", symbol: "₹", label: "INR ₹ (Rupees)", rateFromCAD: 62, decimals: 0 },
    CAD: { code: "CAD", symbol: "CA$", label: "CAD $", rateFromCAD: 1, decimals: 2 },
    USD: { code: "USD", symbol: "$", label: "USD $", rateFromCAD: 0.72, decimals: 2 },
    EUR: { code: "EUR", symbol: "€", label: "EUR €", rateFromCAD: 0.66, decimals: 2 },
  },
  cadToUsdRate: 0.72,
  socials: {
    instagram: "https://www.instagram.com/rajpura_turbanator/",
    instagramHandle: "@rajpura_turbanator",
    youtube: "https://www.youtube.com/@T-DotTurbans",
  },
  bookingAreas: [
    {
      title: "All Over Punjab",
      tag: "Home State Coverage",
      places: "Rajpura, Patiala, Chandigarh, Mohali, Ludhiana, Jalandhar, Amritsar, Bathinda, Sangrur, Fatehgarh Sahib & towns across Punjab.",
    },
    {
      title: "All Over India",
      tag: "Nationwide Weddings",
      places: "Delhi NCR, Mumbai, Jaipur, Pune, Ahmedabad, Hyderabad, Bengaluru, Kolkata, Dehradun & destination weddings across India.",
    },
    {
      title: "International (Dubai & Abroad)",
      tag: "Destination Events",
      places: "Dubai (UAE) and select international wedding turban-tying bookings — call directly to confirm dates and travel availability.",
    },
  ],
  refundConditionShort:
    "Refund is accepted ONLY if the color is incorrect, there is a mistake in your order, or you received the wrong item — AND the turban/item must NOT be washed. Washed items are not eligible for refund.",
  lifestyle: {
    heroBox: "./duo-turban-box-1.jpg",
    essentialBoxOpen: "./essential-box-rebranded.jpg",
    duoPinkNavy: "./foundation-box-rebranded.jpg",
    singleBox: "./single-turban-box.jpg",
    creamFabricMacro: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Premium_folded_ivory_turban_fabric_83be4fb1-d461-4899-aa3d-e776f592bf52.png?v=1798174195",
  },
};

export const ANNOUNCEMENTS = [
  "SAT SRI AKAL, SARDAR JI — WORLDWIDE ORDER · VIEW PRICES IN INR, CAD, USD & EUR",
  "FOR ANY QUERY OR CUSTOM SHADE — WHATSAPP OR MESSAGE NISHAN SINGH LUBANA AT +91 9888565571",
  "WEDDING & OCCASION TURBAN TYING BOOKINGS (PUNJAB, INDIA & DUBAI) — CALL +91 9888565571 ONLY",
  "ORDER, PAYMENT OR TECHNICAL ISSUE? EMAIL WWW.THETURBANSTUDIO@GMAIL.COM",
];

// 13 official turban shades — names & hex swatches sampled directly from each turban photo
export const TURBAN_COLORS = [
  { id: "cream", name: "Cream", label: "Cream (Top-selling)", hex: "#E8D9BF", badge: "Top-selling", foundationBase4m: 76.99 },
  { id: "dusty-taupe", name: "Dusty Taupe", label: "Dusty Taupe (New)", hex: "#8D7C74", badge: "New", foundationBase4m: 76.99 },
  { id: "rose-gold", name: "Rose Gold", label: "Rose Gold (New)", hex: "#DDAC9D", badge: "New", foundationBase4m: 66.99 },
  { id: "orchid", name: "Orchid", label: "Orchid (New)", hex: "#B06AAE", badge: "New", foundationBase4m: 66.99 },
  { id: "pink", name: "Light Pink", label: "Light Pink (Top-selling)", hex: "#FDCDDF", badge: "Top-selling", foundationBase4m: 76.99 },
  { id: "olive-green", name: "Olive Green", label: "Olive Green", hex: "#918E70", badge: null, foundationBase4m: 66.99 },
  { id: "rust", name: "Rust", label: "Rust", hex: "#B45315", badge: null, foundationBase4m: 66.99 },
  { id: "black", name: "Black", label: "Black", hex: "#252324", badge: null, foundationBase4m: 66.99 },
  { id: "charcoal-grey", name: "Grey", label: "Grey", hex: "#736F6E", badge: null, foundationBase4m: 66.99 },
  { id: "maroon", name: "Maroon", label: "Maroon (Top-selling)", hex: "#5E1214", badge: "Top-selling", foundationBase4m: 66.99 },
  { id: "navy-blue", name: "Navy Blue", label: "Navy Blue", hex: "#1C284E", badge: null, foundationBase4m: 66.99 },
  { id: "deep-teal", name: "Deep Teal", label: "Deep Teal", hex: "#053241", badge: null, foundationBase4m: 66.99 },
  { id: "dark-brown", name: "Brown", label: "Brown (Top-selling)", hex: "#2F1E1B", badge: "Top-selling", foundationBase4m: 66.99 },
];

// Clean unbranded studio Fifty colors (Black & White labeled Common!)
export const FIFTY_COLORS = [
  { id: "black-common", name: "Black (Common)", hex: "#222123", image: "./fifty-black.jpg", isCommon: true },
  { id: "white-common", name: "White (Common)", hex: "#F3F2EF", image: "./fifty-white.jpg", isCommon: true },
  { id: "red", name: "Red", hex: "#B61C20", image: "./fifty-red.jpg" },
  { id: "maroon", name: "Maroon", hex: "#621820", image: "./fifty-maroon.jpg" },
  { id: "navy-blue", name: "Navy Blue", hex: "#1C2A4E", image: "./fifty-navy.jpg" },
  { id: "royal-blue", name: "Royal Blue", hex: "#2E48AF", image: "./fifty-royal-blue.jpg" },
  { id: "sky-blue", name: "Sky Blue", hex: "#78C6DA", image: "./fifty-sky-blue.jpg" },
  { id: "yellow", name: "Yellow", hex: "#EAC040", image: "./fifty-yellow.jpg" },
  { id: "orange", name: "Kesari / Orange", hex: "#E87624", image: "./fifty-orange.jpg" },
  { id: "peach", name: "Peach", hex: "#EEBAA2", image: "./fifty-peach.jpg" },
  { id: "light-pink", name: "Light Pink", hex: "#EEC0D2", image: "./fifty-light-pink.jpg" },
  { id: "rose-pink", name: "Rose Pink", hex: "#E4607A", image: "./fifty-hot-pink.jpg" },
  { id: "parrot-green", name: "Parrot Green", hex: "#86AC4C", image: "./fifty-parrot-green.jpg" },
  { id: "purple", name: "Purple", hex: "#6C42A2", image: "./fifty-purple.jpg" },
  { id: "lavender", name: "Lavender", hex: "#A696D4", image: "./fifty-lavender.jpg" },
  { id: "brown", name: "Brown", hex: "#9A5828", image: "./fifty-brown.jpg" },
];

export const BAAJ_STYLES = [
  {
    id: "royal-engraved",
    name: "Royal Engraved",
    image: "./baaj-royal-clean.jpg",
    note: "Detailed royal gold handle · 17 cm",
  },
  {
    id: "round-head",
    name: "Round Head",
    image: "./baaj-round-clean.jpg",
    note: "Minimalist smooth gold finial · 17 cm",
  },
  {
    id: "simple",
    name: "Simple Baaj / Salai",
    image: "./simple-baaj.jpg",
    note: "Classic stainless steel loop",
  },
];

export const FABRIC_OPTIONS = [
  {
    id: "full-voile",
    name: "Full Voile",
    tag: "Lightweight",
    desc: "Airy, feather-soft & breathable weave. Ideal for warm weather, crisp neat larhs, and effortless daily comfort.",
  },
  {
    id: "rubia-voile",
    name: "Rubia Voile",
    tag: "Medium Weight",
    desc: "Slightly thicker with structured body and fuller crown shaan. Holds sharp Patiala Shahi & Wattan shapes beautifully.",
  },
];

export const CATEGORIES = [
  {
    id: "gift-boxes",
    name: "Dastaar Gift Boxes & Combo with Accessories",
    shortName: "Gift Boxes & Combo",
    count: 3,
    tagline: "Foundation, Essential & Duo keepsake boxes paired with curated accessories.",
    image: "./essential-box-rebranded.jpg",
  },
  {
    id: "turban-fifty",
    name: "Dastaar / Turban & Fifty",
    shortName: "Turban & Fifty",
    count: 2,
    tagline: "Single Turban in all 13 shades & Turban Fifty in 16 clean colors.",
    image: "./single-turban-box.jpg",
  },
  {
    id: "baaj",
    name: "Baaj / Salai",
    shortName: "Baaj / Salai",
    count: 3,
    tagline: "Simple steel, Royal Engraved & Round Head styling tools.",
    image: "./simple-baaj.jpg",
    isSensitive: true,
  },
  {
    id: "beard-brushes",
    name: "Beard Brushes",
    shortName: "Beard Brushes",
    count: 2,
    tagline: "Curved natural bamboo & matte-black boar-bristle brushes.",
    image: "https://tdotturbans.com/cdn/shop/files/Premium_beard_brush.png?v=1796159024&width=1500",
    isSensitive: true,
  },
  {
    id: "wooden-combs",
    name: "Wooden Combs / Kanga",
    shortName: "Combs / Kanga",
    count: 4,
    tagline: "Natural sandalwood, anti-static bamboo & Five Ks wooden Kangas.",
    image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S27a461d672454bb997f416afad0554e07_4c4b7d84-cbad-4a4e-bc1d-dbf3aa7dcaeb.webp?v=1769797380",
    isSensitive: true,
  },
  {
    id: "pagg-pins",
    name: "Pagg Pins",
    shortName: "Pagg Pins",
    count: 3,
    tagline: "Rust-resistant stainless steel & extra-strong T-pins.",
    image: "https://tdotturbans.com/cdn/shop/files/pagg_pins.png?v=1769607581&width=1500",
    isSensitive: true,
  },
];

export const PRODUCTS = [
  // ===================== A. DASTAAR GIFT BOXES & COMBO WITH ACCESSORIES (3) =====================
  {
    id: "foundation-gift-box",
    handle: "foundation-gift-box",
    title: "Foundation Gift Box",
    subtitle: "The Essential Starter Dastaar & Custom Keepsake Box",
    category: "gift-boxes",
    featuredRank: 1,
    type: "gift-box-single",
    enable3D: false,
    badge: "Bestseller",
    rating: 5.0,
    reviewCount: 35,
    priceMin: 66.99,
    priceMax: 90.49,
    compareAtBase: 86.99,
    defaultColor: "cream",
    defaultLength: 6.5,
    lengths: [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5],
    baajChoices: null,
    shortDesc: "A refined start to your Sardar Ji’s daily ritual: one double-washed, double-stitched custom pagg paired with a soft Fifty under-cloth, stainless steel pagg pins, compact Baaj/Salai, and a personalized matte-black gift box.",
    included: [
      "1× Premium Double-Washed, Double-Stitched Turban (Full Voile or Rubia Voile)",
      "1× Soft Breathable Fifty Under-Turban Cloth (White or Black)",
      "1× Compact Baaj / Salai Styling Tool",
      "1× Pack of Stainless Steel Pagg Pins",
      "1× Matte-Black Gift Box with Custom Gold-Foil Name / Message",
    ],
    colorImages: {
      cream: "./foundation-box-rebranded.jpg",
      "dusty-taupe": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Dusty_taupe_folded_fabric_ca1445a4-8a7e-4103-a816-3882809d615f.png?v=1792864368",
      "rose-gold": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Rose_gold_folded_fabric_db7add60-96d3-43ad-b2f7-a6c736ccaa1e.png?v=1792864393",
      orchid: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Orchid_folded_fabric_on_ivory_591111db-da15-4c05-ba6d-7c8d1acd0635.png?v=1792864406",
      pink: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Folded_fabric_in_balanced_rose_pink_a85dc3f1-795c-4cfb-88ae-b8e5b8b69bba.png?v=1792864527",
      "olive-green": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Muted_olive_green_folded_fabric_f96805ba-e536-4058-9be3-b6f86dedf457.png?v=1792864548",
      black: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Black_folded_fabric_product_5450ac79-e575-499a-996c-6845c3d47365.png?v=1792864562",
      "charcoal-grey": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Folded_fabric_in_gray_b24837c4-8892-4759-8f7e-3c16bcd0f74a.png?v=1792864591",
      maroon: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Maroon_folded_fabric_d3225738-c847-4f8c-822c-883921d0f71a.png?v=1792864604",
      "navy-blue": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Folded_fabric_in_navy_blue_64bc785c-f5d1-4449-8d2f-ff455a23049a.png?v=1792864620",
      "deep-teal": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/DEEP_TEAL_9404fc32-b945-407f-a899-2d1dff10bd74.png?v=1798178394",
      rust: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Rust-toned_folded_fabric_0abbd389-cc63-4566-a314-34354ab97c3d.png?v=1792864649",
      "dark-brown": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/BROWN_93a9525f-5358-4b41-9da0-b337cc8e1ace.png?v=1792864829",
    },
    images: [
      "./foundation-box-rebranded.jpg",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/close_box_Crown-3.png?v=1781187243",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/5.png?v=1774188925",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/6.png?v=1776564499",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/7.png?v=1776564499",
    ],
  },
  {
    id: "essential-box",
    handle: "essential-box",
    title: "Essential Gift Box",
    subtitle: "Complete Luxury Dastaar & Daily Grooming Collection",
    category: "gift-boxes",
    featuredRank: 2,
    type: "gift-box-essential",
    enable3D: false,
    badge: "Combo Deal",
    rating: 5.0,
    reviewCount: 23,
    basePrice5m: 155.99,
    compareAt5m: 189.99,
    priceMin: 155.99,
    priceMax: 166.49,
    defaultColor: "cream",
    defaultLength: 6.5,
    lengths: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5],
    baajChoices: ["royal-engraved", "round-head"],
    shortDesc: "Our flagship heirloom gift for weddings, birthdays, and special milestones. Includes a custom double-stitched pagg, boar-bristle beard brush, Tahli wood Kanga, choice of Royal Engraved or Round Head Baaj, pins, Fifty, and custom box — worldwide order shipping.",
    included: [
      "1× Premium Double-Washed, Double-Stitched Turban (Full Voile or Rubia Voile)",
      "1× Curved Natural Boar-Bristle Beard Brush",
      "1× Polished Tahli Wood Grooming Comb",
      "1× Choice of Royal Engraved or Round Head Baaj / Salai (17 cm)",
      "1× Pack of Stainless Steel Pagg Pins",
      "1× Soft Fifty Under-Turban Cloth (White or Black)",
      "1× Signature Matte-Black Gift Box with Custom Message",
    ],
    colorImages: {
      cream: "./essential-box-rebranded.jpg",
      "dusty-taupe": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Dusty_taupe_folded_fabric_322dc1f7-3209-4ef2-9d0e-835444427b15.png?v=1792865071",
      "rose-gold": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Rose_gold_folded_fabric_833c6fb4-6a50-4708-8d9f-753356e7423e.png?v=1792865090",
      orchid: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Orchid_folded_fabric_on_ivory_a1bd4703-c1b8-4c1d-b1f0-a3f94383fc99.png?v=1792865105",
      pink: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Folded_fabric_in_balanced_rose_pink_297a95d3-8ab7-49d5-a6b9-491c01102408.png?v=1792865124",
      "olive-green": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Muted_olive_green_folded_fabric_ae88074e-42b1-416e-aa32-e12fed3f2406.png?v=1792865139",
      rust: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Rust-toned_folded_fabric_662b69c3-df8e-4e75-99f2-7dfa5fb97419.png?v=1792865156",
      black: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Black_folded_fabric_product_4d8b42bf-a500-4c83-998f-230bc9a7ad35.png?v=1792865167",
      "charcoal-grey": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Folded_fabric_in_gray_65ad19de-0395-4d51-8c3e-27168c63ebef.png?v=1792865192",
      maroon: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Maroon_folded_fabric_d85f6c8e-0ea4-41aa-8999-59275ae3249a.png?v=1792865205",
      "navy-blue": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Folded_fabric_in_navy_blue_8823a1d5-2041-4e94-9dc8-351f86a171b4.png?v=1792865221",
      "deep-teal": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/DEEP_TEAL_a1c5db32-498d-4996-ad81-1280a4357205.png?v=1798178230",
      "dark-brown": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/BROWN_df866700-3af5-4f6e-82f9-ebcad1438709.png?v=1792865271",
    },
    images: [
      "./essential-box-rebranded.jpg",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/close_box_Crown_8f886502-bef0-4de2-8afb-26882b1fbdae.png?v=1781186962",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Polished_two-view_wooden_beard_brush.png?v=1796158562",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/8_d32f4cb5-21ae-474e-966a-2a446ecc8053.png?v=1769455207",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/17.png?v=1776564499",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Premium_folded_ivory_turban_fabric_83be4fb1-d461-4899-aa3d-e776f592bf52.png?v=1798174195",
    ],
  },
  {
    id: "turban-duo-set",
    handle: "turban-duo-set",
    title: "Duo Turban Gift Box",
    subtitle: "Two Custom-Tailored Double-Stitched Paggs in One Box",
    category: "gift-boxes",
    featuredRank: 3,
    type: "gift-box-duo",
    enable3D: false,
    badge: "Duo Combo",
    rating: 5.0,
    reviewCount: 2,
    basePrice5m: 155.99,
    compareAt5m: 189.99,
    priceMin: 155.99,
    priceMax: 166.49,
    defaultColor: "cream",
    defaultColor2: "navy-blue",
    defaultLength: 6.5,
    lengths: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5],
    baajChoices: ["round-head", "royal-engraved"],
    shortDesc: "Pair two distinct double-stitched shades — one for everyday office shaan, one for weddings and celebrations. Ships worldwide in our signature matte-black keepsake box.",
    included: [
      "2× Custom Double-Washed, Double-Stitched Turbans (Mix & Match any 2 colors, lengths & fabrics)",
      "2× Soft Fifty Under-Turban Cloths (Black or White)",
      "1× Choice of Round Head or Royal Engraved Baaj / Salai (17 cm)",
      "1× Pack of Stainless Steel Pagg Pins",
      "1× Matte-Black Gift Box with Custom Gold-Foil Name / Message",
    ],
    primaryImage: "./duo-turban-box-1.jpg",
    primaryImageTag: "Maroon & Emerald",
    colorImages: {
      cream: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/CREAM.png?v=1792795096",
      "dusty-taupe": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/DUSTY_TAUPE.png?v=1792795117",
      "rose-gold": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/ROSE_GOLD_ad7a1296-3b38-40cc-bfdb-2b7b266471a3.png?v=1792795143",
      orchid: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/ORCHID_76c6b2f2-fac8-420c-8959-3e7eebaeae07.png?v=1792795156",
      pink: "./duo-light-pink.jpg",
      "olive-green": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/OLIVE_GREEN_c8a09c12-8a3f-4438-8bd0-fa932527a5f2.png?v=1792795202",
      rust: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/4_c8bc2b94-514a-4d33-a9c3-00706f56b1bc.png?v=1792795219",
      black: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/BLACK_3b160391-c827-4592-8578-7fad3b699a35.png?v=1792795491",
      "charcoal-grey": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/GREY.png?v=1792795246",
      maroon: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/MAROON_d47873dd-e4d3-4f1b-acee-f9bb87c914bc.png?v=1792795260",
      "navy-blue": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/NAVY_BLUE_6ea901a5-fc8e-440d-be07-de31680607d4.png?v=1792795273",
      "deep-teal": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/DEEP_TEAL_a4fc1979-197c-4c2d-8f61-2c6728f7d465.png?v=1798177868",
      "dark-brown": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/BROWN.png?v=1792795529",
    },
    images: [
      "./duo-turban-box-1.jpg",
      "./duo-light-pink.jpg",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/CREAM.png?v=1792795096",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/close_box_Crown-3.png?v=1781187243",
    ],
  },

  // ===================== B. DASTAAR / TURBAN & FIFTY (2) =====================
  {
    id: "single-turban-gift-box",
    handle: "single-turban-gift-box",
    title: "Single Turban",
    subtitle: "Custom Double-Stitched Pagg in All 13 Shades & Custom Requests",
    category: "turban-fifty",
    featuredRank: 4,
    type: "gift-box-single-tbd",
    enable3D: false,
    priceTBD: true,
    badge: "Request Any Shade",
    rating: null,
    reviewCount: 0,
    priceMin: 0,
    priceMax: 0,
    defaultColor: "maroon",
    defaultLength: 6.5,
    lengths: [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5],
    baajChoices: null,
    shortDesc: "One signature double-washed, double-stitched turban available in all 13 house colors — or write any custom color you want and send it directly to Nishan Singh Lubana (+91 9888565571) on WhatsApp/SMS to chat and confirm pricing.",
    included: [
      "1× Premium Double-Washed, Double-Stitched Turban (Full Voile or Rubia Voile)",
      "1× Choice of 13 House Shades or Write-In Color Request",
      "1× Soft Breathable Fifty Under-Turban Cloth (White or Black)",
      "Optional Matte-Black Gift Box with Custom Gold-Foil Name / Message",
    ],
    primaryImage: "./single-turban-box.jpg",
    primaryImageTag: "Maroon",
    colorImages: {
      cream: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/CREAM.png?v=1792795096",
      "dusty-taupe": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/DUSTY_TAUPE.png?v=1792795117",
      "rose-gold": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/ROSE_GOLD_ad7a1296-3b38-40cc-bfdb-2b7b266471a3.png?v=1792795143",
      orchid: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/ORCHID_76c6b2f2-fac8-420c-8959-3e7eebaeae07.png?v=1792795156",
      pink: "./duo-light-pink.jpg",
      "olive-green": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/OLIVE_GREEN_c8a09c12-8a3f-4438-8bd0-fa932527a5f2.png?v=1792795202",
      rust: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/4_c8bc2b94-514a-4d33-a9c3-00706f56b1bc.png?v=1792795219",
      black: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/BLACK_3b160391-c827-4592-8578-7fad3b699a35.png?v=1792795491",
      "charcoal-grey": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/GREY.png?v=1792795246",
      maroon: "./single-turban-box.jpg",
      "navy-blue": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/NAVY_BLUE_6ea901a5-fc8e-440d-be07-de31680607d4.png?v=1792795273",
      "deep-teal": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/DEEP_TEAL_a4fc1979-197c-4c2d-8f61-2c6728f7d465.png?v=1798177868",
      "dark-brown": "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/BROWN.png?v=1792795529",
    },
    images: [
      "./single-turban-box.jpg",
      "./duo-light-pink.jpg",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/close_box_Crown-3.png?v=1781187243",
    ],
  },
  {
    id: "fifty-cloth",
    handle: "fifty-cloth",
    title: "Turban Fifty (Under-Turban Cloth)",
    subtitle: "Black (Common), White (Common) & 14 Matching Color Shades",
    category: "turban-fifty",
    featuredRank: 5,
    type: "fifty",
    enable3D: true,
    priceTBD: true,
    badge: "16 Colors",
    rating: null,
    reviewCount: 0,
    priceMin: 0,
    priceMax: 0,
    optionLabel: "Fifty Color",
    defaultColor: "black-common",
    variants: FIFTY_COLORS.map((f) => ({
      id: f.id,
      label: f.name,
      hex: f.hex,
      price: 0,
      image: f.image,
      isCommon: Boolean(f.isCommon),
    })),
    shortDesc: "Breathable cotton pleated Fifty designed to keep your forehead neat, absorb sweat, and contrast crisply beneath any Dastaar. Choose Black (Common), White (Common), or match any of our 14 rich color shades — message +91 9888565571 for pricing & bulk packs.",
    specs: [
      "Black (Common) & White (Common) always stocked",
      "14 additional color-matched Fifty shades",
      "Soft breathable cotton weave with neat stitched pleats",
      "Worldwide Order · Message on WhatsApp for pricing",
    ],
    images: FIFTY_COLORS.map((f) => f.image),
  },

  // ===================== C. BAAJ / SALAI (3) =====================
  {
    id: "simple-baaj-salai",
    handle: "simple-baaj-salai",
    title: "Simple Baaj / Salai",
    subtitle: "Classic Stainless Steel Loop Everyday Styling Rod",
    category: "baaj",
    featuredRank: 6,
    type: "standard",
    enable3D: true,
    priceTBD: true,
    primaryImage: "./simple-baaj.jpg",
    badge: "New",
    rating: null,
    reviewCount: 0,
    priceMin: 0,
    priceMax: 0,
    optionLabel: "Finish",
    variants: [
      { id: "steel", label: "Classic Stainless Steel", price: 0, image: "./simple-baaj.jpg" },
    ],
    shortDesc: "Minimalist, durable stainless steel Simple Baaj / Salai with a smooth bent-loop end for effortless everyday pleat setting and clean tucking beneath your Dastaar.",
    specs: [
      "Solid rust-resistant polished stainless steel shaft",
      "Smooth bent-loop handle for easy grip & clean tucking",
      "Gentle rounded tip safe on delicate Full Voile & Rubia cloth",
    ],
    images: [
      "./simple-baaj.jpg",
    ],
  },
  {
    id: "royal-engraved-baaj-salai",
    handle: "royal-engraved-baaj-salai",
    title: "Royal Engraved Baaj / Salai",
    subtitle: "Heritage Engraved Gold Handle · 17 cm",
    category: "baaj",
    featuredRank: 7,
    type: "standard",
    enable3D: true,
    primaryImage: "./baaj-royal-clean.jpg",
    badge: "50% Off",
    rating: null,
    reviewCount: 0,
    priceMin: 9.99,
    priceMax: 9.99,
    compareAtBase: 19.99,
    optionLabel: "Finish",
    variants: [
      { id: "gold", label: "Royal Gold Handle · 17 cm", price: 9.99, compareAt: 19.99, image: "./baaj-royal-clean.jpg" },
    ],
    shortDesc: "Intricately engraved royal gold grip on a gleaming 17 cm polished steel shaft crafted for crisp pagg folds and discreet daily tucking.",
    specs: [
      "Full length: 17 cm balanced tuck-ready shaft",
      "Detailed royal gold-tone engraved handle",
      "Smooth rounded tip safe on delicate Full Voile folds",
    ],
    images: [
      "./baaj-royal-clean.jpg",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Designer_baaj.png?v=1772053047",
    ],
  },
  {
    id: "round-head-baaj-salai",
    handle: "round-head-baaj-salai",
    title: "Round Head Baaj / Salai",
    subtitle: "Minimalist Smooth Gold Finial · 17 cm",
    category: "baaj",
    featuredRank: 8,
    type: "standard",
    enable3D: true,
    primaryImage: "./baaj-round-clean.jpg",
    badge: "Sale",
    rating: null,
    reviewCount: 0,
    priceMin: 9.99,
    priceMax: 9.99,
    compareAtBase: 12.99,
    optionLabel: "Finish",
    variants: [
      { id: "classic", label: "Classic Smooth Gold · 17 cm", price: 9.99, compareAt: 12.99, image: "./baaj-round-clean.jpg" },
    ],
    shortDesc: "Understated minimalist craftsmanship. Smooth golden round finial on a sleek 17 cm steel rod for effortless thumb control while setting crisp larhs.",
    specs: [
      "Full length: 17 cm discreet everyday carry",
      "Minimalist smooth golden round-head finial",
      "Snag-free finish for both Full Voile & Rubia",
    ],
    images: [
      "./baaj-round-clean.jpg",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/RoundheadBaaj.png?v=1772053249",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/RoundheadBaaj-2.png?v=1772053249",
    ],
  },

  // ===================== D. BEARD BRUSHES (2) =====================
  {
    id: "beard-brush-set-boar-bristle-with-comb-bamboo-wood",
    handle: "beard-brush-set-boar-bristle-with-comb-bamboo-wood",
    title: "Natural Bamboo Beard Brush",
    subtitle: "Curved Boar-Bristle Bamboo Palm Brush",
    category: "beard-brushes",
    featuredRank: 9,
    type: "standard",
    enable3D: true,
    primaryImage: "./brush-bamboo-clean.jpg",
    badge: "Gift Ready",
    rating: null,
    reviewCount: 0,
    priceMin: 29.99,
    priceMax: 29.99,
    optionLabel: "Wood Finish",
    variants: [
      { id: "bamboo", label: "Natural Bamboo Wood", hex: "#B98A4E", price: 29.99, image: "./brush-bamboo-clean.jpg" },
    ],
    shortDesc: "Tame, shape, and nourish your daari with natural medium-firm boar bristles set in sustainably finished natural bamboo wood.",
    specs: [
      "Curved palm-fit natural bamboo wood brush",
      "Dense natural boar bristles distribute beard oil evenly",
      "Anti-static finish prevents frizz, flyaways, and tugging",
    ],
    images: [
      "./brush-bamboo-clean.jpg",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/bristles.png?v=1769826758",
    ],
  },
  {
    id: "beard-brush-boar-bristle-curved-design",
    handle: "beard-brush-boar-bristle-curved-design",
    title: "Curved Boar-Bristle Beard Brush",
    subtitle: "Full-Size Solid Wood Palm Brush (13 × 7.5 cm)",
    category: "beard-brushes",
    featuredRank: 10,
    type: "standard",
    enable3D: true,
    badge: null,
    rating: null,
    reviewCount: 0,
    priceMin: 29.99,
    priceMax: 29.99,
    optionLabel: "Wood Finish",
    variants: [
      { id: "black", label: "Matte Black", hex: "#202020", price: 29.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/black_brush.png?v=1769870023" },
      { id: "natural", label: "Natural Walnut", hex: "#9E734E", price: 29.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Natural_color.png?v=1769870023" },
    ],
    shortDesc: "Sculpted with an ergonomic curved arch that hugs the jawline for deeper, cleaner strokes. Built from solid wood and densely packed natural medium-firm boar bristles.",
    specs: [
      "Dimensions: 13 cm × 7.5 cm full-size ergonomic contour",
      "Dense natural medium-firm boar bristles",
      "Available in Matte Black or Natural Walnut wood finish",
      "Ideal for shaping full beards & evenly brushing in oils/balms",
    ],
    images: [
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/black_brush.png?v=1769870023",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Natural_color.png?v=1769870023",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/boar_bristles_7b843956-9749-42d6-8bac-4141ba13c594.png?v=1769869999",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Sfd00f8e00e8a4399b1ca1aad75e89c79T.webp?v=1769870023",
    ],
  },

  // ===================== E. WOODEN COMBS / KANGA (4) =====================
  {
    id: "natural-sandalwood-hair-combs-1",
    handle: "natural-sandalwood-hair-combs-1",
    title: "Natural Sandalwood Hair Comb",
    subtitle: "Full-Length Wide-Spine Carved Comb (19.5 × 6.6 cm)",
    category: "wooden-combs",
    featuredRank: 11,
    type: "standard",
    enable3D: true,
    badge: null,
    rating: null,
    reviewCount: 0,
    priceMin: 34.99,
    priceMax: 34.99,
    optionLabel: "Wood Tone",
    variants: [
      { id: "dark-brown", label: "Dark Sandalwood", hex: "#4D3326", price: 34.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S27a461d672454bb997f416afad0554e07_4c4b7d84-cbad-4a4e-bc1d-dbf3aa7dcaeb.webp?v=1769797380" },
    ],
    shortDesc: "Hand-finished natural sandalwood comb with smoothly rounded anti-pulling teeth. Gently detangles long kesh and stimulates scalp circulation while naturally reducing static.",
    specs: [
      "Generous full length: 19.5 cm × 6.6 cm",
      "Anti-static, anti-pulling polished dark sandalwood",
      "Subtle calming natural wood aroma",
    ],
    images: [
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S27a461d672454bb997f416afad0554e07_4c4b7d84-cbad-4a4e-bc1d-dbf3aa7dcaeb.webp?v=1769797380",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S354d322597b4419facbde75ff0d456edH_8420eb47-c79b-4d29-a519-755820856731.webp?v=1769797380",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S4129fb63b98b4f67ada4da0fcec0f349W_294fa714-7f67-4c17-bc84-4c3c4257cba7.webp?v=1769797381",
    ],
  },
  {
    id: "small-sandalwood-comb-kanga",
    handle: "small-sandalwood-comb-kanga",
    title: "Small Sandalwood Comb (Kanga)",
    subtitle: "Thick Black Sandalwood Narrow-Tooth Pocket Kanga",
    category: "wooden-combs",
    featuredRank: 12,
    type: "standard",
    enable3D: true,
    badge: null,
    rating: null,
    reviewCount: 0,
    priceMin: 24.99,
    priceMax: 24.99,
    optionLabel: "Size",
    variants: [
      { id: "10cm", label: "10 × 5.8 × 1.3 cm", price: 24.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Sa3749605bd3646cca848a72eb8da7b71v.webp?v=1769797031" },
    ],
    shortDesc: "Heirloom-weight thick black sandalwood Kanga carved with precision narrow teeth. Built to sit securely inside your dastaar or travel pouch while keeping kesh clean and polished.",
    specs: [
      "Dimensions: 10 × 5.8 × 1.3 cm sturdy thick-cut body",
      "Carved from dense natural black sandalwood",
      "Precision narrow teeth for neat grooming & finishing",
    ],
    images: [
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Sa3749605bd3646cca848a72eb8da7b71v.webp?v=1769797031",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S400f9696fdc648e982c038a77dba0c861.webp?v=1769797031",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S2f0a03a5071741f28f69bd350537e7ffN.webp?v=1769797031",
    ],
  },
  {
    id: "sikh_kanga_wooden_comb",
    handle: "sikh_kanga_wooden_comb",
    title: "Traditional Sikh Kanga – Wooden Comb",
    subtitle: "Authentic Everyday Five Ks Wooden Kanga (9 × 5 cm)",
    category: "wooden-combs",
    featuredRank: 13,
    type: "standard",
    enable3D: true,
    badge: null,
    rating: null,
    reviewCount: 0,
    priceMin: 19.99,
    priceMax: 19.99,
    optionLabel: "Finish",
    variants: [
      { id: "natural", label: "Natural Wood", hex: "#B98F60", price: 19.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S6e1721d8da2346678774da56700ff15be.webp?v=1769836907" },
    ],
    shortDesc: "Honoring the timeless Sikh tradition of the Five Ks. A lightweight, smoothly sanded wooden Kanga shaped to nest comfortably within your joora beneath any dastaar style.",
    specs: [
      "Dimensions: 9 × 5 cm traditional compact profile",
      "Natural sanded hardwood — zero sharp edges",
      "Comfortable lightweight daily wear inside the joora",
    ],
    images: [
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S6e1721d8da2346678774da56700ff15be.webp?v=1769836907",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/kanga_size.png?v=1769869287",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Sfa8a4dc6320847cf93af6c009c951780V.webp?v=1769869287",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S630468de9e1e41278055f9248c23f5cbj.webp?v=1769869287",
    ],
  },
  {
    id: "natural-wooden-comb",
    handle: "natural-wooden-comb",
    title: "Natural Bamboo Wood Comb",
    subtitle: "Four Everyday Anti-Static Bamboo Silhouettes",
    category: "wooden-combs",
    featuredRank: 14,
    type: "standard",
    enable3D: true,
    badge: null,
    rating: null,
    reviewCount: 0,
    priceMin: 15.99,
    priceMax: 19.99,
    optionLabel: "Comb Style",
    variants: [
      { id: "curved-fine", label: "Curved Fine-Tooth Bamboo", price: 19.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/1_d43abdbf-50fe-4f58-86a2-6eb78b2da90c.png?v=1769835056" },
      { id: "tail", label: "Tail Bamboo Comb", price: 19.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/2_19df6e1d-3433-4a7f-8043-5180ebb9732e.png?v=1769835056" },
      { id: "handle-grip", label: "Handle Grip Bamboo", price: 15.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/4.png?v=1769835056" },
      { id: "wide-tooth", label: "Wide-Tooth Bamboo", price: 19.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/3_eb92c857-615c-4a07-bb63-884a30534c84.png?v=1769835056" },
    ],
    shortDesc: "Smooth, sustainable natural bamboo crafted to glide effortlessly through hair and daari without generating static or breakage.",
    specs: [
      "100% natural anti-static bamboo construction",
      "Smoothly rounded tips gentle on skin & scalp",
      "4 distinct silhouettes for detangling, sectioning & beard styling",
    ],
    images: [
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/1_d43abdbf-50fe-4f58-86a2-6eb78b2da90c.png?v=1769835056",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/2_19df6e1d-3433-4a7f-8043-5180ebb9732e.png?v=1769835056",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/4.png?v=1769835056",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/3_eb92c857-615c-4a07-bb63-884a30534c84.png?v=1769835056",
    ],
  },

  // ===================== F. PAGG PINS (3) =====================
  {
    id: "120pcs-t-pins",
    handle: "120pcs-t-pins",
    title: "T-Shape Pagg Pins – Extra Strong Hold",
    subtitle: "120 pcs Heavy-Duty Organizer Box for Larhs & Luppi",
    category: "pagg-pins",
    featuredRank: 15,
    type: "standard",
    enable3D: true,
    badge: "Extra Hold",
    rating: null,
    reviewCount: 0,
    priceMin: 19.99,
    priceMax: 24.99,
    optionLabel: "Pin Length",
    variants: [
      { id: "27mm", label: "27 mm (1.06 in)", price: 19.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S058b002c955c44d08dc6480709df548dF_jpg.webp?v=1769833414" },
      { id: "38mm", label: "38 mm (1.50 in)", price: 24.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Sd77cac7d919c42449d8d843288a7be72S_jpg.webp?v=1769833414" },
    ],
    shortDesc: "Lock your front larhs, back layers, and luppi in place all day — through weddings, bhangra, and wind. 120 thick-gauge stainless steel T-head pins in a clear organizer.",
    specs: [
      "120 heavy-duty rust-resistant stainless steel T-pins",
      "Easy-grip T-head prevents slipping into thick folds",
      "Includes clear hard-shell pocket organizer box",
    ],
    images: [
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S058b002c955c44d08dc6480709df548dF_jpg.webp?v=1769833414",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Sd77cac7d919c42449d8d843288a7be72S_jpg.webp?v=1769833414",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S8a8b97edc1184d7bbbfc3b01aa5d22ccS_jpg.webp?v=1769833414",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S6c0aa0bb027c4c63af36a2f50cf1aef2P.webp?v=1769833414",
    ],
  },
  {
    id: "300-pcs-stainless-steel-pagg-pins-35mm",
    handle: "300-pcs-stainless-steel-pagg-pins-35mm",
    title: "300 pcs Stainless Steel Pagg Pins (35mm)",
    subtitle: "Rust-Resistant Daily Essential Storage Box",
    category: "pagg-pins",
    featuredRank: 16,
    type: "standard",
    enable3D: true,
    badge: null,
    rating: null,
    reviewCount: 0,
    priceMin: 15.99,
    priceMax: 15.99,
    optionLabel: "Size & Finish",
    variants: [
      { id: "35mm-silver", label: "35 mm · Silver (300 pcs)", price: 15.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S814e184ace474e41ad5ed819f9599c5cW.webp?v=1769799785" },
    ],
    shortDesc: "The ideal everyday supply box. 300 fine-point 35mm rust-resistant stainless steel pins packed in a compact lidded case for clean vanity or travel storage.",
    specs: [
      "300 rust-resistant 35mm (1.37 in) silver stainless steel pins",
      "Smooth ball-tipped heads disappear seamlessly between folds",
      "Durable compact storage case included",
    ],
    images: [
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S814e184ace474e41ad5ed819f9599c5cW.webp?v=1769799785",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S1e46875e36874613a3046c224a2731893.webp?v=1769832621",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S59151f4ebe874b15a64527a78f388405A_jpg.webp?v=1769832621",
    ],
  },
  {
    id: "1000pcs-26-35mm-stainless-steel-pagg-pins",
    handle: "1000pcs-26-35mm-stainless-steel-pagg-pins",
    title: "1000 pcs Stainless Steel Pagg Pins",
    subtitle: "Value Vault Box · Choice of 26mm or 35mm",
    category: "pagg-pins",
    featuredRank: 17,
    type: "standard",
    enable3D: true,
    badge: "Best Value",
    rating: null,
    reviewCount: 0,
    priceMin: 19.99,
    priceMax: 24.99,
    optionLabel: "Pin Length",
    variants: [
      { id: "26mm", label: "26 mm (1.0 in)", price: 19.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S77d6a9ef31414fa4bea7828ecd7adbe4o.webp?v=1769799663" },
      { id: "35mm", label: "35 mm (1.37 in)", price: 24.99, image: "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S543c7e3b561e4c72be6c354fe8bf5e16H.webp?v=1769799663" },
    ],
    shortDesc: "Stock up for the year — or share across the whole family. 1,000 precision-ground stainless steel turban pins in discreet 26mm or long-hold 35mm length, neatly boxed.",
    specs: [
      "1,000 silver stainless steel pins in rigid plastic organizer box",
      "26mm (1 in) for tight fine larhs · 35mm (1.37 in) for extra reach",
      "Rust-resistant finish built to last through humid weather",
    ],
    images: [
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S543c7e3b561e4c72be6c354fe8bf5e16H.webp?v=1769799663",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/S77d6a9ef31414fa4bea7828ecd7adbe4o.webp?v=1769799663",
      "https://cdn.shopify.com/s/files/1/0808/9835/9538/files/Sda5f58ad97e64e8ba2d0acd32df7405cw.webp?v=1769799663",
    ],
  },
];

// All styles configured with Double (Stitched)
export const STYLE_GUIDE = [
  {
    id: "patiala-shahi",
    name: "Patiala Shahi",
    recommendedLength: 7.5,
    fabric: "rubia-voile",
    range: "7.0 – 8.0 m",
    desc: "Royal fuller crown with sculpted layers. Double-stitched Rubia Voile holds shaan effortlessly. Our #1 gift-safe choice when unsure!",
  },
  {
    id: "wattan-wali",
    name: "Wattan Wali Pagg",
    recommendedLength: 6.5,
    fabric: "full-voile",
    range: "6.0 – 7.5 m",
    desc: "Crisp textured wattan stacked delicately. Lightweight double-stitched Full Voile makes sharp waves natural and comfortable.",
  },
  {
    id: "uk-style",
    name: "UK Style / Kenyan",
    recommendedLength: 5.5,
    fabric: "full-voile",
    range: "5.0 – 6.0 m",
    desc: "Sleek, compact everyday silhouette. Double-stitched Full Voile gives effortless structure without heavy bulk.",
  },
  {
    id: "semi-patiala",
    name: "Semi-Patiala Shahi",
    recommendedLength: 6.5,
    fabric: "full-voile",
    range: "6.0 – 7.0 m",
    desc: "Our most common modern balance — sohna poise with crisp larhs suited for office, college, and evening events.",
  },
  {
    id: "gol-parna",
    name: "Gol Parna / Dumalla",
    recommendedLength: 5,
    fabric: "full-voile",
    range: "4.0 – 5.5 m",
    desc: "Traditional rounded everyday wrap crafted neatly with soft double-stitched comfort.",
  },
  {
    id: "gift-unsure",
    name: "Buying as a Gift (Unsure)",
    recommendedLength: 7.5,
    fabric: "full-voile",
    range: "7.5 m Gift Safe",
    desc: "Extra length can always be tucked or trimmed — too short cannot be fixed! 90% of gift buyers choose 7.5m for total peace of mind.",
  },
];

export const REVIEWS = [
  {
    name: "Harpreet K.",
    location: "Patiala, Punjab",
    product: "Foundation Gift Box",
    rating: 5,
    text: "Ordered this as an anniversary gift with his name on the matte-black box. He smiled before opening it — the cream Full Voile feels buttery soft.",
    photo: "https://images.loox.io/uploads/2026/9/17/IqyzXwG-Z.jpg",
  },
  {
    name: "Simranjit S.",
    location: "Chandigarh",
    product: "Essential Gift Box",
    rating: 5,
    text: "Everything in one box feels genuinely curated, not thrown together. Being able to preview the beard brush and royal engraved baaj up close before ordering made it so easy to pick.",
    photo: "https://images.loox.io/uploads/2026/5/28/GUM1iDE3P.jpg",
  },
  {
    name: "Navdeep G.",
    location: "Ludhiana, Punjab",
    product: "Foundation Gift Box",
    rating: 5,
    text: "Loved that the fabric arrives double-washed, double-stitched, and ready to tie right away. Maroon shade matched my wedding sherwani perfectly.",
    photo: "https://images.loox.io/uploads/2026/4/29/AZT38vF5n.jpg",
  },
  {
    name: "Jasmeen B.",
    location: "New Delhi",
    product: "Duo Turban Gift Box",
    rating: 5,
    text: "Gifted my fiancé Navy Blue and Light Pink for his birthday — both came double-stitched and spotless in the matte-black box.",
    photo: "https://images.loox.io/uploads/2026/4/29/dhnKq8hG0.jpg",
  },
];

export const POLICIES = {
  shipping: {
    title: "Shipping Policy (Worldwide Order)",
    updated: "Last updated 2026",
    sections: [
      { h: "Worldwide Order Delivery", p: "The Turban Studio accepts worldwide orders dispatched from Rajpura, Punjab, India. For wedding & occasion turban-tying bookings, Nishan Singh Lubana travels all over Punjab, India, and international destinations like Dubai (call +91 9888565571 only)." },
      { h: "Processing & Dispatch", p: "Orders are handcrafted, personalized, and dispatched from Rajpura, Punjab within 2–3 business days (excluding public holidays)." },
      { h: "Delivery Time & Tracking", p: "Standard delivery takes 3–5 days within Punjab & North India, 5–9 business days across India, and varies by destination for worldwide orders. Free shipping applies on qualifying combo orders." },
      { h: "Need Help With an Order?", p: "Message Nishan Singh Lubana on WhatsApp/SMS at +91 9888565571 or email any order, transaction, or technical issue to www.theturbanstudio@gmail.com." },
    ],
  },
  refund: {
    title: "Refund & Returns Policy",
    updated: "Last updated 2026",
    sections: [
      {
        h: "Eligible Refund Conditions (Turbans & Gift Boxes)",
        p: "A refund is accepted ONLY if: (1) the turban color received is not correct, (2) there is a mistake in your order, or (3) the wrong item was delivered.",
      },
      {
        h: "Mandatory Unwashed Condition",
        p: "To qualify for any refund or replacement, the turban, Fifty, or gift box item MUST NOT be washed, altered, or used. Washed turbans cannot be refunded under any circumstances.",
      },
      {
        h: "48-Hour Reporting Window",
        p: "Please message Nishan Singh Lubana on +91 9888565571 (WhatsApp) or email www.theturbanstudio@gmail.com within 48 hours of delivery with your order number and clear photos/video showing the issue.",
      },
      {
        h: "Failed Transactions & Technical Issues",
        p: "If a payment fails, is debited twice, or you face any technical issue while ordering, email www.theturbanstudio@gmail.com or message +91 9888565571 right away so we can resolve it promptly.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated 2026",
    sections: [
      { h: "Information We Collect", p: "We collect only the details needed to fulfill and personalize your order — name, shipping address, email, phone number, and your custom box inscription." },
      { h: "How We Protect Your Data", p: "We never sell your personal information to third parties. Contact www.theturbanstudio@gmail.com with any privacy or technical concern." },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "Last updated 2026",
    sections: [
      { h: "Multi-Currency Display & Availability", p: "We accept worldwide orders fulfilled from Rajpura, Punjab, India. Prices can be viewed in INR (₹), CAD ($), USD ($), or EUR (€) as approximate converted estimates. Single Turban, Turban Fifty, and Simple Baaj / Salai pricing is confirmed directly on WhatsApp (+91 9888565571)." },
      { h: "Custom Box Messages", p: "Please double-check spelling and capitalization before submitting personalized gift box notes. Inscriptions are printed exactly as entered." },
    ],
  },
};

export const FAQS = [
  {
    q: "When can I get a refund on a turban or gift box?",
    a: "Refunds are accepted ONLY if the color is incorrect, there is a mistake in your order, or you received the wrong item — and the turban must NOT be washed. Washed items are not eligible for refund.",
  },
  {
    q: "Do you accept worldwide orders?",
    a: "Yes — we accept worldwide orders dispatched from Rajpura, Punjab, India. However, for wedding & occasion turban-tying bookings, Nishan Singh Lubana travels across Punjab, India, and internationally including Dubai — call +91 9888565571 only.",
  },
  {
    q: "How can I request a custom turban or Fifty color?",
    a: "Type the shade you want in the request box on any turban gift box, Single Turban, or Turban Fifty page and tap WhatsApp or SMS to message Nishan Singh Lubana at +91 9888565571 directly.",
  },
  {
    q: "Where do I report a failed transaction, order issue, or website bug?",
    a: "Email www.theturbanstudio@gmail.com or message +91 9888565571 on WhatsApp with your details and we will resolve it as quickly as possible.",
  },
];

export function computeGiftBoxPrice(product, config) {
  if (product.priceTBD) {
    return { price: 0, compareAt: null, base: 0, lengthAdd: 0, savings: 0, isTBD: true };
  }
  const length = Number(config.length || 6.5);
  const stepsFromBase = (baseLen) => Math.max(0, (length - baseLen) / 0.5);

  if (product.type === "gift-box-single") {
    const colorObj = TURBAN_COLORS.find((c) => c.id === config.color) || TURBAN_COLORS[0];
    const base4m = colorObj.foundationBase4m;
    const lengthAdd = stepsFromBase(4) * 1.5;
    const price = +(base4m + lengthAdd).toFixed(2);
    const compareAt = +(86.99 + lengthAdd).toFixed(2);
    return {
      price,
      compareAt,
      base: base4m,
      lengthAdd: +lengthAdd.toFixed(2),
      savings: +(compareAt - price).toFixed(2),
    };
  }

  if (product.type === "gift-box-essential" || product.type === "gift-box-duo") {
    const base5m = product.basePrice5m;
    const lengthAdd = stepsFromBase(5) * 1.5;
    const price = +(base5m + lengthAdd).toFixed(2);
    const compareAt = +(product.compareAt5m + lengthAdd).toFixed(2);
    return {
      price,
      compareAt,
      base: base5m,
      lengthAdd: +lengthAdd.toFixed(2),
      savings: +(compareAt - price).toFixed(2),
    };
  }

  return { price: product.priceMin, compareAt: product.compareAtBase || null, savings: 0 };
}

export function getProductByHandle(handle) {
  return PRODUCTS.find((p) => p.handle === handle) || null;
}
