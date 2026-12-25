// ======================================================================
// Ticket price and every receipt line on tickets / review / payment.
// ======================================================================

import { formatUsd, getPriceTier } from "./helpers.js";
import { state } from "./state.js";
import {
  ticketTierName,
  ticketPrice,
  ticketsReceiptLine,
  ticketsTotal,
  reviewReceiptLine,
  reviewReceiptAmount,
  reviewReceiptNote,
  reviewTotal,
  paymentReceiptLine,
  paymentReceiptAmount,
  paymentReceiptNote,
  paymentTotal
} from "./dom.js";

/**
 * Update every place where the ticket price is shown:
 * the ticket card and the receipt on tickets / review / payment.
 */
export function updatePriceDisplay() {
  const tier = getPriceTier(new Date());
  const ticketCount = state.participants.length;
  const priceEach = formatUsd(tier.price);
  const total = formatUsd(tier.price * ticketCount);
  const lineText = `Race Entry × ${ticketCount}`;
  const noteText = `${tier.name} price · ${priceEach} each`;

  // Tickets screen
  ticketTierName.textContent = tier.name;
  ticketPrice.textContent = priceEach;
  ticketsReceiptLine.textContent = lineText;
  ticketsTotal.textContent = total;

  // Review screen receipt
  reviewReceiptLine.textContent = lineText;
  reviewReceiptAmount.textContent = total;
  reviewReceiptNote.textContent = noteText;
  reviewTotal.textContent = total;

  // Payment screen receipt
  paymentReceiptLine.textContent = lineText;
  paymentReceiptAmount.textContent = total;
  paymentReceiptNote.textContent = noteText;
  paymentTotal.textContent = total;
}
