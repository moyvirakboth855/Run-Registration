// ======================================================================
// Screen navigation: top stepper and participant substeps.
// ======================================================================

import { SUBSTEP_TITLES, SCREEN_STEPS, STEP_SCREENS } from "./config.js";
import { state } from "./state.js";
import { updatePriceDisplay } from "./pricing.js";
import { closeNationalityMenu } from "./nationality.js";
import { renderReview } from "./review.js";
import {
  screens,
  stepperItems,
  railFill,
  substeps,
  subSegs,
  participantCounter,
  participantTitle,
  participantNext
} from "./dom.js";

/** Update the participant heading, substep blocks and Continue button text. */
export function updateParticipantNextState() {
  const participant = state.participants[state.currentParticipantIndex];
  participantNext.disabled = state.currentSubstep === 0 && (!participant || participant.full_name === "");
}

export function renderParticipantStep() {
  const total = state.participants.length;

  const participant = state.participants[state.currentParticipantIndex];
  const ticketLabel = participant && participant.ticket_type === "double" ? " · Double Race Ticket" : "";

  participantCounter.hidden = total <= 1;
  participantCounter.textContent = `Participant ${state.currentParticipantIndex + 1} of ${total}${ticketLabel}`;
  participantTitle.textContent = SUBSTEP_TITLES[state.currentSubstep];
  updateParticipantNextState();

  substeps.forEach((element) => {
    element.classList.toggle("hidden", Number(element.dataset.substep) !== state.currentSubstep);
  });

  subSegs.forEach((seg, index) => {
    seg.classList.toggle("is-on", index <= state.currentSubstep);
  });

  // The Continue button has a different label on the last substep.
  if (state.currentSubstep === 3) {
    if (state.editingFromReview) {
      participantNext.textContent = "Save and return";
    } else if (state.currentParticipantIndex === total - 1) {
      participantNext.textContent = "Review details";
    } else {
      participantNext.textContent = "Next participant";
    }
  } else {
    participantNext.textContent = "Continue";
  }
}

export function updateStepper() {
  const activeStep = SCREEN_STEPS[state.currentScreen];
  railFill.style.width = `${((activeStep - 1) / 3) * 100}%`;

  stepperItems.forEach((item) => {
    const stepNumber = Number(item.dataset.topStep);
    const screenKey = STEP_SCREENS[stepNumber];
    const button = item.querySelector(".stepper-btn");
    const isActive = stepNumber === activeStep;

    item.classList.toggle("is-active", isActive);
    item.classList.toggle("is-done", state.visited[screenKey] && stepNumber < activeStep);

    // A step can only be clicked once the user has reached it.
    button.disabled = isActive || !state.visited[screenKey];
    button.classList.toggle("is-locked", !state.visited[screenKey]);

    if (isActive) {
      button.setAttribute("aria-current", "step");
    } else {
      button.removeAttribute("aria-current");
    }
  });
}

/** Show one top-level screen and refresh everything that depends on it. */
export function showScreen(name) {
  state.currentScreen = name;
  closeNationalityMenu();

  screens.forEach((screen) => {
    screen.classList.toggle("hidden", screen.dataset.screen !== name);
  });

  if (name === "participants") {
    renderParticipantStep();
  }
  if (name === "review") {
    renderReview();
  }

  updatePriceDisplay();
  updateStepper();
}
