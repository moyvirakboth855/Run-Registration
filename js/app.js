// ======================================================================
// Entry point: connects DOM events to the feature modules.
// Bundled into js/app.bundle.js by `npm run build` and loaded from
// index.html with a plain <script> tag (works from file://).
// ======================================================================

import { WAIVER_ERROR_MESSAGE, SCREEN_STEPS, STEP_SCREENS } from "./config.js";
import {
  digitsOnly,
  formatPhoneNumber,
  isValidEmailFormat
} from "./helpers.js";
import { state, todayString } from "./state.js";
import { setFieldError, clearErrors, focusFirstInvalid, setPressed, clearFieldErrorOnEdit } from "./ui.js";
import { evaluateCategory } from "./category.js";
import { openNationalityMenu, closeNationalityMenu } from "./nationality.js";
import { syncCurrentParticipantFromForm, fillFormFromParticipant, updateEmailConfirmationBox } from "./participant-form.js";
import { validateSubstep } from "./validation.js";
import { changeTicket, updateTicketUI } from "./tickets.js";
import { getOrderSummary } from "./order.js";
import { removeParticipant } from "./review.js";
import { initSizeChart } from "./size.js";
import { showScreen, renderParticipantStep, updateParticipantNextState } from "./navigation.js";
import {
  form,
  participantsScreen,
  substeps,
  stepperItems,
  ticketsNext,
  participantBack,
  participantNext,
  reviewList,
  reviewBack,
  reviewContinue,
  paymentBack,
  serializedFields,
  emailInput,
  dobInput,
  phoneInput,
  emergencyPhoneInput,
  teamInput,
  waiverCheckbox,
  nationalityCombo,
  nationalityInput,
  nationalityToggle,
  nationalityMenu,
  first10kCheckbox,
  minInput,
  secInput,
  promoInput,
  promoApply,
  ticketCards
} from "./dom.js";
import { updatePriceDisplay } from "./pricing.js";
// ======================================================================
// Setup
// ======================================================================

// Date of birth cannot be in the future or before 1900.
dobInput.setAttribute("min", "1900-01-01");
dobInput.setAttribute("max", todayString);

// Tapping anywhere in the date field opens its calendar picker.
if (typeof dobInput.showPicker === "function") {
  dobInput.addEventListener("click", () => dobInput.showPicker());
}

// Screen readers hear "required" next to every asterisk.
document.querySelectorAll(".req").forEach((mark) => {
  mark.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.className = "sr-only";
  label.textContent = " (required)";
  mark.insertAdjacentElement("afterend", label);
});

// Inline errors are announced as they appear.
document.querySelectorAll(".error-msg").forEach((el) => {
  el.setAttribute("aria-live", "polite");
});

// Logo files are kept out of the public repo, so on GitHub Pages the images
// cannot load: hide them instead of showing a broken-image icon.
document.querySelectorAll(".brand-wordmark, .brand-footer img").forEach((image) => {
  const hide = () => image.classList.add("is-missing");

  if (image.complete && image.naturalWidth === 0) {
    hide();
  } else {
    image.addEventListener("error", hide);
  }
});

// ======================================================================
// Header spotlight: a soft glow follows the pointer over the hero.
// ======================================================================
const brandHeader = document.getElementById("brand-header");

if (brandHeader && window.matchMedia("(hover: hover)").matches) {
  brandHeader.addEventListener(
    "pointermove",
    (event) => {
      const rect = brandHeader.getBoundingClientRect();
      brandHeader.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      brandHeader.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    },
    { passive: true }
  );

  brandHeader.addEventListener("pointerleave", () => {
    brandHeader.style.removeProperty("--mx");
    brandHeader.style.removeProperty("--my");
  });
}



// ======================================================================
// Choice buttons (gender, shirt size) write their value into a hidden input
// ======================================================================

document.querySelectorAll(".segmented").forEach((group) => {
  const field = group.closest(".field");
  const hiddenInput = field.querySelector("input[type='hidden']");

  group.querySelectorAll(".choice-btn").forEach((option) => {
    option.addEventListener("click", () => {
      hiddenInput.value = option.dataset.value;
      setPressed(`#${group.id}`, option.dataset.value);

      group.classList.remove("invalid");
      setFieldError(hiddenInput.id, "");

      if (hiddenInput.id === "gender") {
        evaluateCategory();
      }

      syncCurrentParticipantFromForm();
    });
  });
});

// ======================================================================
// Nationality dropdown
// ======================================================================

nationalityInput.addEventListener("focus", () => openNationalityMenu(true));
nationalityInput.addEventListener("click", () => openNationalityMenu(true));

nationalityInput.addEventListener("input", () => {
  setFieldError("nationality", "");
  openNationalityMenu(false);
});

nationalityToggle.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();

  if (nationalityMenu.classList.contains("hidden")) {
    nationalityInput.focus();
    openNationalityMenu(true);
  } else {
    closeNationalityMenu();
  }
});

// Clicking anywhere outside the dropdown closes it.
document.addEventListener("click", (event) => {
  if (!nationalityCombo.contains(event.target)) {
    closeNationalityMenu();
  }
});

// ======================================================================
// Email hint and phone formatting
// ======================================================================

emailInput.addEventListener("input", () => {
  updateEmailConfirmationBox();

  if (emailInput.classList.contains("invalid") && isValidEmailFormat(emailInput.value)) {
    setFieldError("email", "");
  }
});

emailInput.addEventListener("blur", updateEmailConfirmationBox);

[phoneInput, emergencyPhoneInput].forEach((input) => {
  input.addEventListener("input", () => {
    input.value = formatPhoneNumber(input.value);
  });
});

waiverCheckbox.addEventListener("change", () => {
  if (waiverCheckbox.checked) {
    setFieldError("waiver_agreed", "");
  }
});

// ======================================================================
// Participant form: save every edit right away
// ======================================================================

participantsScreen.addEventListener("input", (event) => {
  syncCurrentParticipantFromForm();
  updateParticipantNextState();
  clearFieldErrorOnEdit(event);
});
participantsScreen.addEventListener("change", (event) => {
  syncCurrentParticipantFromForm();
  updateParticipantNextState();
  clearFieldErrorOnEdit(event);
});

// ======================================================================
// 10K time inputs
// ======================================================================

first10kCheckbox.addEventListener("change", () => {
  evaluateCategory();
  syncCurrentParticipantFromForm();
});

// Keep only digits in the time boxes: 3 digits for minutes, 2 for seconds.
minInput.addEventListener("input", () => {
  minInput.value = digitsOnly(minInput.value).slice(0, 3);
  setFieldError("best_10k_time", "");
  minInput.classList.remove("invalid");
  evaluateCategory();
});

secInput.addEventListener("input", () => {
  secInput.value = digitsOnly(secInput.value).slice(0, 2);
  setFieldError("best_10k_time", "");
  secInput.classList.remove("invalid");
  evaluateCategory();
});

// A single second digit ("9") becomes "09" when leaving the box.
secInput.addEventListener("blur", () => {
  if (secInput.value.length === 1) {
    secInput.value = secInput.value.padStart(2, "0");
    evaluateCategory();
  }
  syncCurrentParticipantFromForm();
});

// Team or club: select the default "None" on focus, restore it when empty.
teamInput.addEventListener("focus", () => {
  if (teamInput.value.trim().toLowerCase() === "none") {
    teamInput.select();
  }
});

teamInput.addEventListener("blur", () => {
  if (teamInput.value.trim() === "") {
    teamInput.value = "None";
  }
  syncCurrentParticipantFromForm();
});

// ======================================================================
// Tickets screen
// ======================================================================

ticketCards.forEach((card) => {
  const type = card.dataset.ticketType;
  card.querySelector('[data-dir="minus"]').addEventListener("click", () => changeTicket(type, -1));
  card.querySelector('[data-dir="plus"]').addEventListener("click", () => changeTicket(type, +1));
});

ticketsNext.addEventListener("click", () => {
  if (state.participants.length === 0) return;

  syncCurrentParticipantFromForm();

  state.visited.participants = true;
  state.editingFromReview = false;
  state.currentParticipantIndex = 0;
  state.currentSubstep = 0;

  fillFormFromParticipant(state.participants[0]);
  showScreen("participants");
});

// ======================================================================
// Referral / promo code (review screen)
// ======================================================================

function applyPromoCode() {
  state.promoCode = promoInput.value;
  updatePriceDisplay();
}

promoApply.addEventListener("click", applyPromoCode);

promoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    applyPromoCode();
  }
});

// ======================================================================
// Stepper: clicking a finished step jumps back to it
// ======================================================================

stepperItems.forEach((item) => {
  item.querySelector(".stepper-btn").addEventListener("click", () => {
    const stepNumber = Number(item.dataset.topStep);
    const screenKey = STEP_SCREENS[stepNumber];

    if (stepNumber === SCREEN_STEPS[state.currentScreen] || !state.visited[screenKey]) return;

    state.editingFromReview = false;

    if (screenKey === "participants") {
      state.currentParticipantIndex = 0;
      state.currentSubstep = 0;
      fillFormFromParticipant(state.participants[0]);
    }

    showScreen(screenKey);
  });
});

// ======================================================================
// Participant Continue / Back
// ======================================================================

participantNext.addEventListener("click", () => {
  if (!validateSubstep(state.currentSubstep)) {
    focusFirstInvalid(substeps[state.currentSubstep]);
    return;
  }

  syncCurrentParticipantFromForm();

  // Move to the next substep of the same participant.
  if (state.currentSubstep < 3) {
    state.currentSubstep += 1;
    clearErrors(participantsScreen);
    renderParticipantStep();
    return;
  }

  // We came from the review screen: go back to it.
  if (state.editingFromReview) {
    state.editingFromReview = false;
    state.visited.review = true;
    showScreen("review");
    return;
  }

  // Move to the next participant.
  if (state.currentParticipantIndex < state.participants.length - 1) {
    state.currentParticipantIndex += 1;
    state.currentSubstep = 0;
    fillFormFromParticipant(state.participants[state.currentParticipantIndex]);
    renderParticipantStep();
    return;
  }

  // Last participant finished: show the review screen.
  state.visited.review = true;
  showScreen("review");
});

participantBack.addEventListener("click", () => {
  if (state.editingFromReview && state.currentSubstep === 0) {
    state.editingFromReview = false;
    showScreen("review");
    return;
  }

  if (state.currentSubstep > 0) {
    state.currentSubstep -= 1;
    renderParticipantStep();
    return;
  }

  if (state.currentParticipantIndex > 0) {
    state.currentParticipantIndex -= 1;
    state.currentSubstep = 3;
    fillFormFromParticipant(state.participants[state.currentParticipantIndex]);
    renderParticipantStep();
    return;
  }

  showScreen("tickets");
});

// ======================================================================
// Review screen buttons: Edit / Remove (event delegation)
// ======================================================================

reviewList.addEventListener("click", (event) => {
  const editButton = event.target.closest(".btn-edit");
  if (editButton) {
    const index = Number(editButton.dataset.index);
    state.editingFromReview = true;
    state.currentParticipantIndex = index;
    state.currentSubstep = 0;
    fillFormFromParticipant(state.participants[index]);
    showScreen("participants");
    return;
  }

  const removeButton = event.target.closest(".btn-trash");
  if (removeButton) {
    removeParticipant(Number(removeButton.dataset.index));
  }
});

reviewBack.addEventListener("click", () => {
  state.editingFromReview = false;
  state.currentParticipantIndex = state.participants.length - 1;
  state.currentSubstep = 3;
  fillFormFromParticipant(state.participants[state.currentParticipantIndex]);
  showScreen("participants");
});

reviewContinue.addEventListener("click", () => {
  if (!waiverCheckbox.checked) {
    setFieldError("waiver_agreed", WAIVER_ERROR_MESSAGE);
    return;
  }

  setFieldError("waiver_agreed", "");
  state.visited.payment = true;
  showScreen("payment");
});

paymentBack.addEventListener("click", () => {
  showScreen("review");
});

// ======================================================================
// Final submission
// ======================================================================

/**
 * Write every participant (and the price summary) into hidden inputs so
 * the normal form POST sends all participants, not just the visible one.
 */
function serializeParticipants() {
  serializedFields.innerHTML = "";

  function addHiddenInput(name, value) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value == null ? "" : String(value);
    serializedFields.appendChild(input);
  }

  const summary = getOrderSummary();

  addHiddenInput("ticket_count", summary.ticketCount);
  addHiddenInput("participant_count", summary.participantCount);
  addHiddenInput("single_tickets", summary.singleQty);
  addHiddenInput("double_tickets", summary.doubleQty);
  addHiddenInput("price_tier", summary.tier.name);
  addHiddenInput("price_per_ticket", summary.singlePrice);
  addHiddenInput("price_per_double", summary.doublePrice);
  addHiddenInput("subtotal", summary.subtotal);
  addHiddenInput("promo_code", summary.promo ? summary.promo.code : "");
  addHiddenInput("discount", summary.orderDiscount);
  addHiddenInput("total_price", summary.total);

  state.participants.forEach((participant, index) => {
    Object.keys(participant).forEach((key) => {
      addHiddenInput(`participants[${index}][${key}]`, participant[key]);
    });
  });
}

form.addEventListener("submit", (event) => {
  if (state.participants.length === 0) {
    event.preventDefault();
    showScreen("tickets");
    return;
  }

  syncCurrentParticipantFromForm();

  // Validate every participant before allowing the form to submit.
  for (let i = 0; i < state.participants.length; i++) {
    fillFormFromParticipant(state.participants[i]);

    for (let step = 0; step < 4; step++) {
      if (!validateSubstep(step)) {
        event.preventDefault();
        state.editingFromReview = false;
        state.currentParticipantIndex = i;
        state.currentSubstep = step;
        renderParticipantStep();
        showScreen("participants");
        focusFirstInvalid(substeps[step]);
        return;
      }
    }
  }

  if (!waiverCheckbox.checked) {
    event.preventDefault();
    state.visited.review = true;
    showScreen("review");
    setFieldError("waiver_agreed", WAIVER_ERROR_MESSAGE);
    return;
  }

  serializeParticipants();
});

// ======================================================================
// Start
// ======================================================================

state.currentParticipantIndex = Math.max(
  0,
  Math.min(state.currentParticipantIndex, state.participants.length - 1)
);

initSizeChart();
updateTicketUI();
if (state.participants[state.currentParticipantIndex]) {
  fillFormFromParticipant(state.participants[state.currentParticipantIndex]);
}
showScreen(state.currentScreen);
