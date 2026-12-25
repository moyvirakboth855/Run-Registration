// ======================================================================
// Review screen: one card per participant with Edit / Remove buttons.
// Clicks are handled in app.js (event delegation), so this module only
// builds and refreshes the cards.
// ======================================================================

import { TRASH_ICON } from "./config.js";
import { getGenderText, getCategoryName } from "./helpers.js";
import { state } from "./state.js";
import { reviewList, reviewHelp } from "./dom.js";
import { updateTicketUI } from "./tickets.js";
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
    ? "Check each participant and accept the race rules before payment."
    : "Check your details and accept the race rules before payment.";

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

    // Removing is only offered when there is more than one participant.
    if (multiple) {
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "btn-trash";
      removeButton.dataset.index = String(index);
      removeButton.setAttribute("aria-label", `Remove participant ${index + 1}`);
      removeButton.title = `Remove participant ${index + 1}`;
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

/** Remove one participant (never the last one) and refresh the screen. */
export function removeParticipant(index) {
  if (state.participants.length <= 1) return;

  state.participants.splice(index, 1);

  if (state.currentParticipantIndex >= state.participants.length) {
    state.currentParticipantIndex = state.participants.length - 1;
  }

  updateTicketUI();
  fillFormFromParticipant(state.participants[state.currentParticipantIndex]);
  renderReview();
}
