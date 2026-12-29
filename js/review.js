// ======================================================================
// Review screen: one card per participant with Edit / Remove buttons.
// Clicks are handled in app.js (event delegation), so this module only
// builds and refreshes the cards.
// ======================================================================

import { TICKET_TYPES, TRASH_ICON } from "./config.js";
import { getGenderText, getCategoryName } from "./helpers.js";
import { state } from "./state.js";
import { reviewList, reviewHelp } from "./dom.js";
import { updateTicketUI, removeTicketAt } from "./tickets.js";
import { fillFormFromParticipant } from "./participant-form.js";

/** Add one label/value row to a review card list. */
function addReviewItem(list, label, value, fullWidth = false) {
  const item = document.createElement("div");
  item.className = fullWidth ? "rv-item full" : "rv-item";

  const term = document.createElement("dt");
  term.textContent = label;

  const description = document.createElement("dd");
  description.textContent = value && String(value).trim() ? String(value).trim() : "—";

  item.appendChild(term);
  item.appendChild(description);
  list.appendChild(item);
}

export function renderReview() {
  const multiple = state.participants.length > 1;

  reviewList.innerHTML = "";
  reviewHelp.textContent = multiple
    ? "Almost there — check everyone, accept, then pay."
    : "Almost there — check, accept, then pay.";

  state.participants.forEach((participant, index) => {
    const card = document.createElement("article");
    card.className = "review-card";

    // --- Card header: title + Edit / Remove buttons ---
    const head = document.createElement("div");
    head.className = "review-card-head";

    const title = document.createElement("div");
    title.className = "review-title";

    const idLabel = document.createElement("span");
    idLabel.className = "review-id";
    idLabel.textContent = multiple ? `Participant ${index + 1}` : "Participant";

    const nameLabel = document.createElement("strong");
    nameLabel.className = "review-name";
    nameLabel.textContent = participant.full_name || "—";

    title.appendChild(idLabel);

    // Pair runners are tagged so you can see which ticket they belong to.
    if (participant.ticket_type === "double") {
      const tag = document.createElement("span");
      tag.className = "review-tag";
      tag.textContent = TICKET_TYPES.double.short;
      title.appendChild(tag);
    }

    title.appendChild(nameLabel);

    const actions = document.createElement("div");
    actions.className = "review-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "btn-edit";
    editButton.dataset.index = String(index);
    editButton.textContent = "Edit";
    editButton.setAttribute(
      "aria-label",
      multiple ? `Edit participant ${index + 1}` : "Edit your details"
    );
    actions.appendChild(editButton);

    // Removing is only offered when more than one ticket is in the order.
    const isPair = participant.ticket_type === "double";
    if (multiple && TICKET_TYPES[isPair ? "double" : "single"].entries < state.participants.length) {
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "btn-trash";
      removeButton.dataset.index = String(index);
      const removeLabel = isPair
        ? `Remove participant ${index + 1} and their pair`
        : `Remove participant ${index + 1}`;
      removeButton.setAttribute("aria-label", removeLabel);
      removeButton.title = removeLabel;
      removeButton.innerHTML = TRASH_ICON;
      actions.appendChild(removeButton);
    }

    head.appendChild(title);
    head.appendChild(actions);

    // --- Card body: participant details ---
    const details = document.createElement("dl");
    details.className = "rv-grid";

    addReviewItem(details, "Name", participant.full_name);
    addReviewItem(details, "Gender", getGenderText(participant.gender));
    addReviewItem(details, "Date of birth", participant.dob);
    addReviewItem(details, "Nationality", participant.nationality);
    addReviewItem(details, "Phone", participant.phone);
    addReviewItem(details, "Email", participant.email);
    addReviewItem(details, "Category", getCategoryName(participant));
    addReviewItem(
      details,
      "10K time",
      participant.first_10k === "yes" ? "First 10K" : participant.best_10k_time
    );
    addReviewItem(details, "Shirt size", participant.shirt_size);
    addReviewItem(details, "Team or club", participant.team || "None");

    const emergencyContact = participant.emergency_name || participant.emergency_phone
      ? `${participant.emergency_name}${participant.emergency_phone ? ` (${participant.emergency_phone})` : ""}`
      : "";
    addReviewItem(details, "Emergency contact", emergencyContact);

    if (participant.medical_notes) {
      addReviewItem(details, "Medical notes", participant.medical_notes, true);
    }

    card.appendChild(head);
    card.appendChild(details);
    reviewList.appendChild(card);
  });
}

/**
 * Remove the ticket that participant `index` belongs to: a Single removes
 * one runner, a Double removes the pair. The last ticket stays.
 */
export function removeParticipant(index) {
  if (!removeTicketAt(index)) return;

  updateTicketUI();
  fillFormFromParticipant(state.participants[state.currentParticipantIndex]);
  renderReview();
}
