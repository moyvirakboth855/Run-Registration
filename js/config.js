// ======================================================================
// Shared settings for the Fuel 10 registration page.
// No imports: every other module may import from here.
// ======================================================================

export const MAX_TICKETS = 5;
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

// Promo codes: fixed USD amount off each ticket.
export const PROMO_CODE = [
  { code: "both168", discount: 2 }
];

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
