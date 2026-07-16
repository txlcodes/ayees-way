export const site = {
  name: "Ayee's Way",
  shortName: "Ayee's Way",
  phone: "(254) 278-8871",
  phoneHref: "tel:+12542788871",
  email: "orders@ayeesway.com", // placeholder — confirm real inbox with client (FB Messenger @ayeesway is the real order channel)
  address: "Killeen, TX 76549",
  mapsHref: "https://maps.google.com/?q=Killeen,+TX+76549",
  hours: "Message or call to order — late-night $15 meals until 1:30 AM",
  tagline: "A Texas gal who knows her way around the kitchen — home-cooked plates, wings & late-night eats.",
  serving: "Home-cooked soul food plates, wings & late-night meals in Killeen, TX",
  city: "Killeen",
  region: "Bell County", // broader service region, used in narrative copy
  license: "", // no storefront license — home-based food business, leave blank

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Sparkle & Spice · Killeen, TX", // only shown in wordmark mode
  },

  // ── Header red strip ─────────────────────────────────────────────────
  headerTag: "Killeen's home-cooked plates & wings — order ahead, pickup ready",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Home-cooked soul food plates, saucy wings and late-night comfort meals made from scratch in Killeen, TX. Message us or call to place your order — pickup only, no storefront.",
  footerVisitLine: "Order by message or call — pickup only",
  footerAreaSuffix: "and surrounding Bell County, Texas communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Hungry right now?",
  ctaHeadingAccent: "Let's get your plate ready.",
  ctaSub:
    "Call, text, or message us on Facebook with what you're craving — we'll confirm your order and have it ready for pickup.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "flame" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 😃 Welcome to Ayee's Way. What can we get started for you?",
    quick: [
      { key: "order", label: "🍽️ Order a plate" },
      { key: "wings", label: "🍗 Ask about wings" },
      { key: "catering", label: "📦 Catering / large order" },
      { key: "visit", label: "📍 Pickup & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      order: "Order a plate",
      wings: "Ask about wings",
      catering: "Catering / large order",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. What would you like — and roughly what time do you want it ready for pickup?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Ayee's Way | Home-Cooked Soul Food Plates & Wings in Killeen, TX",
      description:
        "Ayee's Way is Killeen, TX's home-cooked kitchen: soul food plates, saucy wings, fries and late-night $15 meals until 1:30 AM. Order by message or call (254) 278-8871.",
      keywords: [
        "soul food Killeen TX",
        "home cooked meals Killeen",
        "wings Killeen TX",
        "late night food Killeen",
        "plate lunch Killeen TX",
        "catering Killeen TX",
        "Ayee's Way",
        "comfort food Bell County Texas",
      ],
    },
    services: {
      title: "Menu | Ayee's Way — Soul Food Plates & Wings in Killeen, TX",
      description:
        "Fried & saucy wings, soul food plates, sides and late-night comfort meals — all made from scratch by Ayee's Way in Killeen, TX. Call (254) 278-8871 to order.",
    },
    contact: {
      title: "Order | Ayee's Way — Killeen, TX",
      description:
        "Call or message (254) 278-8871 to order home-cooked plates and wings from Ayee's Way in Killeen, TX. Pickup only, no storefront.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/services" },
  { label: "Order", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/61564286657867", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Killeen,+TX+76549", icon: "google" },
  { label: "Instagram", href: "https://www.instagram.com/ayeesway", icon: "youtube" },
];

// Contact form service dropdown
export const contactServices = [
  "Wings",
  "Soul Food Plate",
  "Late-Night $15 Meal",
  "Chicken Alfredo",
  "Catering / Large Order",
  "Something Else",
];
export const contactFormButtonLabel = "Send My Order";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Saucy Wings", icon: "flame" },
  { label: "Soul Food Plates", icon: "droplets" },
  { label: "Late-Night Meals", icon: "gauge" },
  { label: "Catering Trays", icon: "wrench" },
];

// "Tired of…" pain points
export const painPoints = [
  "Fast food that never actually hits the spot",
  "Delivery apps upcharging for food that shows up cold",
  "Nowhere open late when the craving hits at midnight",
  "Catering trays that taste like they came from a warehouse",
  "Wing spots that skimp on the sauce",
  "Sides that are clearly an afterthought",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Made From Scratch, Every Time",
    desc: "No shortcuts — plates, wings and sides cooked to order in a real home kitchen, not reheated from a bag.",
  },
  {
    icon: "handshake",
    title: "Honest Portions, Fair Prices",
    desc: "$15 gets you a real meal, not a sample. What you order is what shows up in the box.",
  },
  {
    icon: "store",
    title: "Late-Night, When You Need It",
    desc: "Craving hits at 11pm? We're one of the few kitchens in Killeen still cooking until 1:30 AM.",
  },
  {
    icon: "warehouse",
    title: "Local & Family-Run",
    desc: "A Texas gal who knows her way around the kitchen — not a franchise, not a chain. Just good food, made with care.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Wings, plates and sides made fresh to order",
  "Clear pricing before you order — no app surcharges",
  "Late-night $15 meals until 1:30 AM",
  "Fast turnaround for pickup",
  "Catering trays for parties & events, done right",
];

// Honest trust strip
export const trustBadges = [
  "Made From Scratch",
  "Late-Night Menu",
  "100% Recommend (Reviews)",
  "Order by Message or Call",
  "Catering Available",
  "Local & Family-Run",
];

// What We Serve (image cards)
export const services = [
  {
    title: "Saucy & Fried Wings",
    desc: "Crispy fried or saucy glazed wings, made to order and tossed heavy — the kind you go back for seconds on.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "Soul Food Plates",
    desc: "Fried chicken, candied yams, collard greens, cabbage, mac & cheese and more — home-cooked comfort, plated up right.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Smothered Pot Roast Plate",
    desc: "Fall-apart tender pot roast over mashed potatoes with gravy, greens, mac & cheese and a warm dinner roll.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Parmesan Crusted Chicken Alfredo",
    desc: "Creamy alfredo pasta topped with parmesan-crusted chicken — a fan-favorite off the late-night menu.",
    img: "/images/tools.jpg",
  },
  {
    title: "Wings & Fries Combo",
    desc: "A full order of wings with a side of seasoned fries and dipping sauce — built for sharing (or not).",
    img: "/images/fittings.jpg",
  },
  {
    title: "Late-Night $15 Meals",
    desc: "Craving hits after hours? Ayee's Way cooks late-night $15 plates until 1:30 AM — message ahead to lock in your order.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "Everything Cooked From Scratch",
    desc: "No shortcuts, no reheated trays — every plate is cooked fresh when you order it.",
  },
  {
    title: "Real Portions for a Fair Price",
    desc: "$15 meals that actually fill you up. You'll see the difference the first time you open the box.",
  },
  {
    title: "Open Late When It Counts",
    desc: "Most kitchens in Killeen are closed by 10. Ayee's Way is still cooking $15 meals until 1:30 AM.",
  },
  {
    title: "A Family Kitchen, Not a Franchise",
    desc: "Every order comes out of a real home kitchen from someone who genuinely loves cooking for her city.",
  },
];

export const steps = [
  {
    title: "Message or Call",
    desc: "Reach out on Facebook Messenger, Instagram, or call/text (254) 278-8871 with what you're craving.",
  },
  {
    title: "We Confirm Your Order",
    desc: "We'll confirm what's available, the price, and give you a real pickup time — no guesswork.",
  },
  {
    title: "It Gets Cooked Fresh",
    desc: "Your plate, wings or late-night meal gets made to order — nothing sitting around waiting.",
  },
  {
    title: "Pickup Ready",
    desc: "Swing by at your confirmed time and grab your order, hot and ready to go.",
  },
  {
    title: "Come Back Hungry",
    desc: "One plate from Ayee's Way and you'll see why folks keep coming back for more.",
  },
];

export const testimonials = [
  {
    name: "Marcus T. (placeholder)",
    area: "Killeen, TX",
    text: "The pot roast plate is unreal — tender, saucy, and the mac & cheese alone is worth the order. Ayee's Way is my go-to now.",
  },
  {
    name: "Destiny R. (placeholder)",
    area: "Harker Heights, TX",
    text: "Ordered wings late one night and they were still cooking at 1am! Hot, saucy, and exactly what I needed. Will order again.",
  },
  {
    name: "Chris B. (placeholder)",
    area: "Copperas Cove, TX",
    text: "Got a tray for a family get-together and everyone asked who catered it. Real home-cooked flavor, not the usual catering-tray taste.",
  },
];

export const areas = [
  "Killeen",
  "Harker Heights",
  "Copperas Cove",
  "Fort Cavazos",
  "Nolanville",
  "Belton",
  "Temple",
  "Salado",
];

export const faqs = [
  {
    q: "How do I place an order?",
    a: "Message us on Facebook (Ayee's Way) or Instagram (@ayeesway), or call/text (254) 278-8871. Tell us what you'd like and we'll confirm price and a pickup time.",
  },
  {
    q: "Do you deliver, or is it pickup only?",
    a: "Pickup only right now — we're a home-based kitchen, not a storefront, so we don't have a public dining address. Message us for pickup details in Killeen.",
  },
  {
    q: "What's the late-night $15 meal deal?",
    a: "Ayee's Way cooks $15 meal plates late into the night, until 1:30 AM — great for when the craving hits after everyone else is closed. Message ahead to see what's on the late-night menu that day.",
  },
  {
    q: "Do you do catering for parties or events?",
    a: "Yes — trays of wings, soul food plates and sides for parties, get-togethers and events. Message us with your headcount and date and we'll put a plan together.",
  },
  {
    q: "What's on the menu?",
    a: "Fried and saucy wings, soul food plates (fried chicken, candied yams, greens, mac & cheese), smothered pot roast, parmesan-crusted chicken alfredo, fries and more. Message us for the current full menu and specials.",
  },
  {
    q: "How far ahead should I order?",
    a: "For a quick plate, same-day works most of the time — just message ahead so it's ready when you arrive. For catering or larger orders, give us a few days' notice.",
  },
  {
    q: "Is Ayee's Way a licensed food business?",
    a: "Ayee's Way operates as a home-based kitchen in Killeen, TX. Message us if you have questions about our setup.",
  },
  {
    q: "Do you take card or cash?",
    a: "Message us when you order and we'll confirm the payment methods available for pickup.",
  },
];

export const gallery = [
  { img: "/images/pipes.jpg", title: "BBQ wings by the tray" },
  { img: "/images/repair-plumber.jpg", title: "Fried chicken & mac & cheese" },
  { img: "/images/fittings.jpg", title: "Fried chicken, greens & fries" },
  { img: "/images/tools.jpg", title: "Wings & seasoned fries" },
  { img: "/images/whb-truck.jpg", title: "Smothered pot roast plate" },
  { img: "/images/fixtures.jpg", title: "Soul food, plated right" },
  { img: "/images/commercial.jpg", title: "Catering-ready trays" },
  { img: "/images/home.jpg", title: "Home-cooked, every order" },
];
