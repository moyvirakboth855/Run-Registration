// ======================================================================
// Ticket price and every receipt line on tickets / review / payment.
// All numbers come from getOrderSummary(), never recalculated here.
// ======================================================================

import { formatUsd } from "./helpers.js";
import { getOrderSummary } from "./order.js";
import { state } from "./state.js";
import {
  ticketsReceipt,
  ticketsReceiptLines,
  ticketsTotal,
  ticketCards,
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

// Ticket types currently shown in the inline receipt (tickets screen).
let visibleTicketTypes = new Set();
let receiptWasVisible = false;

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

/** One row per ticket type inside the tickets-screen receipt. */
function buildTicketReceipt(summary) {
  const hasTickets = summary.ticketCount > 0;
  ticketsReceipt.classList.toggle("hidden", !hasTickets);

  if (!hasTickets) {
    ticketsReceiptLines.innerHTML = "";
    visibleTicketTypes = new Set();
    receiptWasVisible = false;
    return;
  }

  ticketsReceiptLines.innerHTML = "";

  const newRows = [];
  for (const line of summary.lines) {
    const row = document.createElement("div");
    row.className = "receipt-line";

    const label = document.createElement("span");
    label.textContent = `${line.label} × ${line.qty}`;

    const amount = document.createElement("span");
    amount.textContent = formatUsd(line.amount);

    row.appendChild(label);
    row.appendChild(amount);
    ticketsReceiptLines.appendChild(row);

    // A ticket type fades in the first time it joins the order.
    if (!visibleTicketTypes.has(line.type)) {
      newRows.push(row);
    }
  }

  visibleTicketTypes = new Set(summary.lines.map((line) => line.type));

  if (!receiptWasVisible) {
    playFade([ticketsReceipt]);
  } else if (newRows.length > 0) {
    playFade(newRows);
  }
  receiptWasVisible = true;
}

/**
 * Update every place where the ticket price is shown:
 * the ticket cards and the receipt on tickets / review / payment.
 *
 * The promo takes a fixed amount off the whole order (not per ticket):
 * 2 singles = $38, with "both168" = $36.
 */
export function updatePriceDisplay() {
  const summary = getOrderSummary();
  const promoKey = summary.promo ? summary.promo.code : "";
  const promoChanged = promoKey !== lastPromoKey;
  lastPromoKey = promoKey;

  // Ticket cards: active state + tier label, badge and price.
  for (const card of ticketCards) {
    const type = card.dataset.ticketType;
    const tierEl = card.querySelector(".ticket-tier");
    const amountEl = card.querySelector(".ticket-amount");
    const badgeEl = card.querySelector(".ticket-badge");

    if (type === "double") {
      tierEl.textContent = "Pair price";
      amountEl.textContent = formatUsd(summary.doublePrice);
      if (badgeEl) {
        const saved = summary.singlePrice * 2 - summary.doublePrice;
        badgeEl.textContent = saved > 0 ? `Save ${formatUsd(saved)}` : "";
      }
    } else {
      tierEl.textContent = `${summary.tier.name} price`;
      amountEl.textContent = formatUsd(summary.singlePrice);
    }

    card.classList.toggle("is-active", state.tickets[type] > 0);
  }

  // Tickets screen: inline receipt (only shown once a ticket is picked).
  buildTicketReceipt(summary);
  ticketsTotal.textContent = formatUsd(summary.total);

  const discountText = summary.promo
    ? `Referral code applied −${formatUsd(summary.orderDiscount)}`
    : "";

  // Review screen receipt
  reviewReceiptLine.textContent = summary.lineText;
  reviewReceiptAmount.textContent = formatUsd(summary.subtotal);
  reviewReceiptNote.textContent = summary.noteText;
  setDiscountLine(reviewReceiptDiscount, discountText);
  reviewTotal.textContent = formatUsd(summary.total);

  // Payment screen receipt
  paymentReceiptLine.textContent = summary.lineText;
  paymentReceiptAmount.textContent = formatUsd(summary.subtotal);
  paymentReceiptNote.textContent = summary.noteText;
  setDiscountLine(paymentReceiptDiscount, discountText);
  paymentTotal.textContent = formatUsd(summary.total);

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
