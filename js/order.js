// ======================================================================
// Order summary: the single place that turns tickets into money.
// Used by every receipt (tickets / review / payment) and by the final
// form POST, so the price can never disagree between screens.
// ======================================================================

import { TICKET_TYPES } from "./config.js";
import { formatUsd, getPriceTier, getPromo } from "./helpers.js";
import { state } from "./state.js";

/**
 * Price of one ticket on the active tier.
 * Single tickets follow PRICE_TIERS; a Double ticket has its own price.
 */
export function ticketPrice(type, tier) {
  return type === "double" ? TICKET_TYPES.double.price : tier.price;
}

export function getOrderSummary() {
  const tier = getPriceTier(new Date());
  const promo = getPromo(state.promoCode);

  const singleQty = state.tickets.single;
  const doubleQty = state.tickets.double;
  const singlePrice = ticketPrice("single", tier);
  const doublePrice = ticketPrice("double", tier);

  const lines = [];
  if (singleQty > 0) {
    lines.push({
      type: "single",
      label: TICKET_TYPES.single.name,
      qty: singleQty,
      price: singlePrice,
      amount: singleQty * singlePrice
    });
  }
  if (doubleQty > 0) {
    lines.push({
      type: "double",
      label: TICKET_TYPES.double.name,
      qty: doubleQty,
      price: doublePrice,
      amount: doubleQty * doublePrice
    });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const orderDiscount = promo ? Math.min(promo.discount, subtotal) : 0;
  const total = Math.round((subtotal - orderDiscount) * 100) / 100;

  const noteParts = [];
  if (singleQty > 0) {
    noteParts.push(`${tier.name} price · ${formatUsd(singlePrice)} per Single`);
  }
  if (doubleQty > 0) {
    noteParts.push(`Pair price · ${formatUsd(doublePrice)} for 2 runners`);
  }

  return {
    tier,
    promo,
    singleQty,
    doubleQty,
    singlePrice,
    doublePrice,
    ticketCount: singleQty + doubleQty,
    participantCount: state.participants.length,
    lines,
    subtotal,
    orderDiscount,
    total,
    lineText: lines.map((line) => `${line.label} × ${line.qty}`).join(" · "),
    noteText: noteParts.join(" · ")
  };
}
