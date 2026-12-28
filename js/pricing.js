// ======================================================================
// Ticket price and every receipt line on tickets / review / payment.
// ======================================================================

import { formatUsd, getPriceTier, getPromo } from "./helpers.js";
import { state } from "./state.js";
import {
  ticketTierName,
  ticketPrice,
  ticketsReceiptLine,
  ticketsTotal,
  reviewReceiptLine,
  reviewReceiptAmount,
  reviewReceiptNote,
  reviewReceiptDiscount,
  reviewTotal,
  paymentReceiptLine,
  paymentReceiptAmount,
  paymentReceiptNote,
  paymentReceiptDiscount,
  paymentTotal
} from "./dom.js";

// Last applied promo code, so a fade animation only plays when the
// discount actually changes (not on every ticket +/- click).
let lastPromoKey = "";

/** Restart the slow fade animation on the given elements. */
function playFade(elements) {
  for (const el of elements) {
    el.classList.remove("promo-fade");
    void el.offsetWidth;
    el.classList.add("promo-fade");
    el.addEventListener("animationend", () => el.classList.remove("promo-fade"), { once: true });
  }
}

/** Fill the plain discount text line (its height is always reserved). */
function setDiscountLine(el, text) {
  el.textContent = text;
  el.classList.toggle("is-on", Boolean(text));
}

/**
 * Update every place where the ticket price is shown:
 * the ticket card and the receipt on tickets / review / payment.
 *
 * The promo takes a fixed amount off the whole order (not per ticket):
 * 2 tickets = $38, with "both168" = $36.
 */
export function updatePriceDisplay() {
  const promo = getPromo(state.promoCode);
  const promoKey = promo ? promo.code : "";
  const promoChanged = promoKey !== lastPromoKey;
  lastPromoKey = promoKey;

  const tier = getPriceTier(new Date());
  const ticketCount = state.participants.length;

  const subtotal = tier.price * ticketCount;
  const orderDiscount = promo ? Math.min(promo.discount, subtotal) : 0;
  const total = subtotal - orderDiscount;

  const totalText = formatUsd(total);
  const lineText = `Race Entry × ${ticketCount}`;
  const noteText = `${tier.name} price · ${formatUsd(tier.price)} each`;

  const discountText = promo
    ? `Referral code applied −${formatUsd(orderDiscount)}`
    : "";

  // Tickets screen: card + inline receipt
  ticketTierName.textContent = `${tier.name} price`;
  ticketPrice.textContent = formatUsd(tier.price);

  ticketsReceiptLine.textContent = lineText;
  ticketsTotal.textContent = totalText;

  // Review screen receipt
  reviewReceiptLine.textContent = lineText;
  reviewReceiptAmount.textContent = formatUsd(subtotal);
  reviewReceiptNote.textContent = noteText;
  setDiscountLine(reviewReceiptDiscount, discountText);
  reviewTotal.textContent = totalText;

  // Payment screen receipt
  paymentReceiptLine.textContent = lineText;
  paymentReceiptAmount.textContent = formatUsd(subtotal);
  paymentReceiptNote.textContent = noteText;
  setDiscountLine(paymentReceiptDiscount, discountText);
  paymentTotal.textContent = totalText;

  // Slow fade when a discount is applied or removed.
  if (promoChanged) {
    playFade([
      reviewReceiptDiscount,
      reviewTotal,
      paymentReceiptDiscount,
      paymentTotal
    ]);
  }
}
