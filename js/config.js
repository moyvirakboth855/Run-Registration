// ======================================================================
// Shared settings for the Fuel 10 registration page.
// No imports: every other module may import from here.
// ======================================================================

export const MAX_PARTICIPANTS = 5;
export const WAIVER_ERROR_MESSAGE =
  "Please agree to the race rules and waiver before proceeding to payment.";
export const SUBSTEP_TITLES = ["Personal details", "Race category", "Race kit", "Emergency contact"];
export const SCREEN_STEPS = { tickets: 1, participants: 2, review: 3, payment: 4 };
export const STEP_SCREENS = { 1: "tickets", 2: "participants", 3: "review", 4: "payment" };

export const PRICE_TIERS = [
  { name: "Early", price: 19, endDate: "2027-01-31" },
  { name: "Regular", price: 22, endDate: "2027-03-15" },
  { name: "Late", price: 25, endDate: "2027-03-27" }
];

// Ticket packages. `entries` = how many participants one ticket covers.
// "single" price comes from the active PRICE_TIERS; "double" has its own price.
export const TICKET_TYPES = {
  single: { name: "Single Race Ticket", short: "Single", entries: 1 },
  double: { name: "Double Race Ticket", short: "Double", entries: 2, price: 36 }
};

// Race T-shirt size chart (unisex fit). Ranges are [min, max] in cm / kg.
export const SIZE_CHART = [
  { size: "XS", height: [150, 160], weight: [42, 52], chest: [80, 88] },
  { size: "S", height: [158, 168], weight: [50, 60], chest: [86, 94] },
  { size: "M", height: [166, 175], weight: [58, 70], chest: [92, 100] },
  { size: "L", height: [173, 182], weight: [68, 80], chest: [98, 108] },
  { size: "XL", height: [180, 188], weight: [78, 92], chest: [106, 116] },
  { size: "2XL", height: [186, 196], weight: [90, 105], chest: [114, 124] }
];

// Promo codes: fixed USD amount off the whole order.
export const PROMO_CODE = [
  { code: "both168", discount: 2 }
];

// Hidden from the default nationality list; they appear once typed.
export const HIDDEN_NATIONALITIES = ["Thai"];

export const NATIONALITIES = [
  "Cambodian",
  "Chinese",
  "Vietnamese",
  "Thai",
  "Korean",
  "Japanese",
  "Malaysian",
  "Filipino",
  "Indonesian",
  "Singaporean",
  "Lao",
  "Myanmar",
  "Taiwanese",
  "Indian",
  "Bangladeshi",
  "French",
  "American",
  "British",
  "Australian",
  "Canadian",
  "German",
  "New Zealander",
  "Russian"
];

// Common email domain typos shown in the friendly "did you mean" hint.
export const COMMON_DOMAIN_TYPOS = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.cm": "gmail.com",
  "gmail.om": "gmail.com",
  "yahooo.com": "yahoo.com",
  "yaho.com": "yahoo.com",
  "yhoo.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "yahoo.co": "yahoo.com",
  "hotmal.com": "hotmail.com",
  "hotmial.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com",
  "outloo.com": "outlook.com",
  "outlook.con": "outlook.com",
  "iclod.com": "icloud.com",
  "icloud.con": "icloud.com"
};

export const TRASH_ICON =
  '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" ' +
  'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M3.5 5.5h13"/>' +
  '<path d="M8 5.5V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5"/>' +
  '<path d="M5.5 5.5l.7 9.6a1 1 0 0 0 1 .9h5.6a1 1 0 0 0 1-.9l.7-9.6"/>' +
  '<path d="M8.3 8.5v4.8M11.7 8.5v4.8"/></svg>';
