// ======================================================================
// Pure helpers: no DOM access, so they can also be tested with Node.
// ======================================================================
import { PRICE_TIERS, PROMO_CODE } from "./config.js";

/** "$19" or "$17.10" — whole dollars stay clean, cents get two digits. */
export function formatUsd(amount) {
  const value = Math.round(amount * 100) / 100;
  return `$${Number.isInteger(value) ? value : value.toFixed(2)}`;
}

/** Matching promo entry for a typed code (case-insensitive), or null. */
export function getPromo(rawCode) {
  const code = String(rawCode || "").trim().toUpperCase();
  if (!code) return null;
  return PROMO_CODE.find((promo) => promo.code.toUpperCase() === code) || null;
}

/** Format a Date as "YYYY-MM-DD" in the user's local time. */
export function toDateString(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

export function isValidEmailFormat(rawEmail) {
  const email = rawEmail.trim().toLowerCase();
  const pattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/;
  return pattern.test(email) && !email.includes("..");
}

export function digitsOnly(text) {
  return text.replace(/\D/g, "");
}

/** Return the price tier that applies on the given day. */
export function getPriceTier(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const dateString = `${year}-${month}-${day}`;

  const activeTier = PRICE_TIERS.find((tier) => dateString <= tier.endDate);
  return activeTier || PRICE_TIERS[PRICE_TIERS.length - 1];
}

/** "012345678" -> "012 345 678"; keeps a leading "+" if present. */
export function formatPhoneNumber(rawValue) {
  const trimmed = rawValue.trim();
  const hasPlus = trimmed.startsWith("+");
  const digits = digitsOnly(trimmed).slice(0, 12);
  const grouped = digits.replace(/(\d{3})(?=\d)/g, "$1 ");
  return hasPlus ? `+${grouped}` : grouped;
}

export function getGenderText(gender) {
  if (gender === "male") return "Male";
  if (gender === "female") return "Female";
  return "";
}

/** "ELITE MEN", "OPEN WOMEN", ... for the review card. */
export function getCategoryName(participant) {
  const genderLabel = participant.gender === "female" ? "WOMEN" : "MEN";
  const category = participant.race_category === "elite" ? "ELITE" : "OPEN";
  return `${category} ${genderLabel}`;
}
