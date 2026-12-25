// ======================================================================
// Keeping the form on screen and the current participant object in sync.
// ======================================================================

import { COMMON_DOMAIN_TYPOS } from "./config.js";
import { isValidEmailFormat } from "./helpers.js";
import { state } from "./state.js";
import { setPressed, clearErrors } from "./ui.js";
import { evaluateCategory } from "./category.js";
import { closeNationalityMenu } from "./nationality.js";
import {
  participantsScreen,
  fullNameInput,
  emailInput,
  emailCheckBox,
  emailCheckText,
  phoneInput,
  dobInput,
  genderHiddenInput,
  nationalityInput,
  first10kCheckbox,
  minInput,
  secInput,
  hiddenTimeInput,
  categoryInput,
  shirtHiddenInput,
  teamInput,
  emergencyNameInput,
  emergencyPhoneInput,
  medicalNotesInput
} from "./dom.js";

/** Copy what is typed in the form into the current participant object. */
export function syncCurrentParticipantFromForm() {
  const participant = state.participants[state.currentParticipantIndex];
  if (!participant) return;

  participant.full_name = fullNameInput.value.trim();
  participant.email = emailInput.value.trim();
  participant.phone = phoneInput.value.trim();
  participant.dob = dobInput.value;
  participant.gender = genderHiddenInput.value;
  participant.nationality = nationalityInput.value.trim();
  participant.first_10k = first10kCheckbox.checked ? "yes" : "";
  participant.time_min = minInput.value.trim();
  participant.time_sec = secInput.value.trim();
  participant.best_10k_time = hiddenTimeInput.value;
  participant.race_category = categoryInput.value;
  participant.shirt_size = shirtHiddenInput.value;
  participant.team = teamInput.value.trim() || "None";
  participant.emergency_name = emergencyNameInput.value.trim();
  participant.emergency_phone = emergencyPhoneInput.value.trim();
  participant.medical_notes = medicalNotesInput.value.trim();
}

/** Copy a participant object back into the form. */
export function fillFormFromParticipant(participant) {
  fullNameInput.value = participant.full_name;
  emailInput.value = participant.email;
  phoneInput.value = participant.phone;
  dobInput.value = participant.dob;

  genderHiddenInput.value = participant.gender;
  setPressed("#gender-options", participant.gender);

  nationalityInput.value = participant.nationality;

  first10kCheckbox.checked = participant.first_10k === "yes";
  minInput.value = participant.time_min;
  secInput.value = participant.time_sec;

  shirtHiddenInput.value = participant.shirt_size;
  setPressed("#shirt-options", participant.shirt_size);

  teamInput.value = participant.team || "None";
  emergencyNameInput.value = participant.emergency_name;
  emergencyPhoneInput.value = participant.emergency_phone;
  medicalNotesInput.value = participant.medical_notes;

  hiddenTimeInput.value = participant.best_10k_time;
  categoryInput.value = participant.race_category || "open";

  updateEmailConfirmationBox();
  evaluateCategory();
  clearErrors(participantsScreen);
  closeNationalityMenu();
}

/**
 * Show a "please check this email" hint while typing.
 * Suggests a correction when the domain is a common typo (gmial.com -> gmail.com).
 */
export function updateEmailConfirmationBox() {
  const raw = emailInput.value.trim();

  if (!raw || !isValidEmailFormat(raw)) {
    emailCheckBox.classList.add("hidden");
    return;
  }

  const lower = raw.toLowerCase();
  const [localPart, domainPart] = lower.split("@");
  const typoSuggestion = COMMON_DOMAIN_TYPOS[domainPart];

  emailCheckBox.classList.remove("hidden");
  emailCheckText.textContent = "";

  const prefix = document.createTextNode("Please make sure this email is correct: ");
  const strongEmail = document.createElement("strong");
  strongEmail.textContent = raw;

  emailCheckText.appendChild(prefix);
  emailCheckText.appendChild(strongEmail);

  if (typoSuggestion) {
    emailCheckText.appendChild(
      document.createTextNode(` (did you mean ${localPart}@${typoSuggestion}? If yours is right, ignore this).`)
    );
  } else {
    emailCheckText.appendChild(document.createTextNode(" — ignore if this is right."));
  }
}
