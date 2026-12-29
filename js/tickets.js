// ======================================================================
// Tickets screen: add/remove tickets and keep state.participants in sync.
//
// Invariant: state.participants.length always equals
//   state.tickets.single * 1 + state.tickets.double * 2
// A Single ticket carries 1 runner; a Double ticket carries a pair (2).
// ======================================================================

import { MAX_PARTICIPANTS, TICKET_TYPES } from "./config.js";
import { createEmptyParticipant, state } from "./state.js";
import { updatePriceDisplay } from "./pricing.js";
import { syncCurrentParticipantFromForm, fillFormFromParticipant } from "./participant-form.js";
import { ticketCards, ticketsNext } from "./dom.js";

/** How many tickets of this type are in the order? */
function quantityOf(type) {
  return state.tickets[type];
}

/** If one more ticket of this type were added, how many participants? */
function participantsIfAdd(type) {
  return state.participants.length + TICKET_TYPES[type].entries;
}

/** Add one ticket of this type together with its participant slot(s). */
function addTicket(type) {
  if (participantsIfAdd(type) > MAX_PARTICIPANTS) return false;

  const entries = TICKET_TYPES[type].entries;
  const pairId = type === "double" ? state.nextPairId++ : null;

  for (let i = 0; i < entries; i++) {
    const participant = createEmptyParticipant();
    participant.ticket_type = type;
    participant.pair_id = pairId;
    state.participants.push(participant);
  }

  state.tickets[type] += 1;
  return true;
}

/** Remove the most recently added ticket of this type. */
function removeTicket(type) {
  if (quantityOf(type) <= 0) return false;

  if (type === "double") {
    // Both runners of the pair leave together.
    const lastIndex = state.participants.map((p) => p.ticket_type).lastIndexOf("double");
    const pairId = state.participants[lastIndex].pair_id;
    for (let i = state.participants.length - 1; i >= 0; i--) {
      const participant = state.participants[i];
      if (participant.ticket_type === "double" && participant.pair_id === pairId) {
        state.participants.splice(i, 1);
      }
    }
  } else {
    const lastIndex = state.participants.map((p) => p.ticket_type).lastIndexOf("single");
    state.participants.splice(lastIndex, 1);
  }

  state.tickets[type] -= 1;
  return true;
}

/** Change one ticket type's quantity by delta (+1 or -1). */
export function changeTicket(type, delta) {
  syncCurrentParticipantFromForm();

  const changed = delta > 0 ? addTicket(type) : removeTicket(type);
  if (!changed) return;

  state.currentParticipantIndex = Math.max(
    0,
    Math.min(state.currentParticipantIndex, state.participants.length - 1)
  );

  updateTicketUI();

  const participant = state.participants[state.currentParticipantIndex];
  if (participant) {
    fillFormFromParticipant(participant);
  }
}

/**
 * Remove the whole ticket that participant `index` belongs to
 * (a Single removes 1 runner, a Double removes the pair).
 * The last ticket of the order can never be removed here.
 */
export function removeTicketAt(index) {
  const participant = state.participants[index];
  if (!participant) return false;

  const type = participant.ticket_type === "double" ? "double" : "single";
  const entries = TICKET_TYPES[type].entries;

  if (state.participants.length <= entries) return false;

  if (type === "double") {
    const pairId = participant.pair_id;
    for (let i = state.participants.length - 1; i >= 0; i--) {
      const other = state.participants[i];
      if (other.ticket_type === "double" && other.pair_id === pairId) {
        state.participants.splice(i, 1);
      }
    }
  } else {
    state.participants.splice(index, 1);
  }

  state.tickets[type] -= 1;
  state.currentParticipantIndex = Math.max(
    0,
    Math.min(state.currentParticipantIndex, state.participants.length - 1)
  );

  return true;
}

/** Refresh the count, the +/- disabled state, Continue and the price. */
export function updateTicketUI() {
  for (const card of ticketCards) {
    const type = card.dataset.ticketType;
    const qty = card.querySelector(".qty-value");
    const minus = card.querySelector('[data-dir="minus"]');
    const plus = card.querySelector('[data-dir="plus"]');

    qty.textContent = String(quantityOf(type));
    minus.disabled = quantityOf(type) <= 0;
    plus.disabled = participantsIfAdd(type) > MAX_PARTICIPANTS;
  }

  ticketsNext.disabled = state.participants.length === 0;

  updatePriceDisplay();
}
