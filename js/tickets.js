// ======================================================================
// Tickets screen: count buttons and the total.
// ======================================================================

import { MAX_TICKETS } from "./config.js";
import { createEmptyParticipant, state } from "./state.js";
import { updatePriceDisplay } from "./pricing.js";
import { syncCurrentParticipantFromForm, fillFormFromParticipant } from "./participant-form.js";
import { ticketMinus, ticketPlus, ticketCountEl } from "./dom.js";

/** Refresh the count, the +/- disabled state and the price. */
export function updateTicketUI() {
  ticketCountEl.textContent = String(state.participants.length);
  ticketMinus.disabled = state.participants.length <= 1;
  ticketPlus.disabled = state.participants.length >= MAX_TICKETS;

  updatePriceDisplay();
}

/** Change the number of tickets, adding or removing participant objects. */
export function setTicketCount(nextCount) {
  syncCurrentParticipantFromForm();

  if (nextCount < 1 || nextCount > MAX_TICKETS) return;

  while (state.participants.length < nextCount) {
    state.participants.push(createEmptyParticipant());
  }
  while (state.participants.length > nextCount) {
    state.participants.pop();
  }

  if (state.currentParticipantIndex >= state.participants.length) {
    state.currentParticipantIndex = state.participants.length - 1;
  }

  updateTicketUI();
  fillFormFromParticipant(state.participants[state.currentParticipantIndex]);
}
