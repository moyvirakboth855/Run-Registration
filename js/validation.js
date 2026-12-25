// ======================================================================
// Validation for each participant substep.
// ======================================================================

import { isValidEmailFormat, digitsOnly } from "./helpers.js";
import { todayString } from "./state.js";
import { setFieldError } from "./ui.js";
import { readTimeInSeconds, evaluateCategory } from "./category.js";
import {
  dobInput,
  emailInput,
  phoneInput,
  minInput,
  secInput,
  first10kCheckbox,
  shirtHiddenInput,
  teamInput,
  emergencyNameInput,
  emergencyPhoneInput
} from "./dom.js";

/** Check the fields on one participant substep. Returns true when valid. */
export function validateSubstep(step) {
  let isValid = true;

  // --- Substep 0: Personal details ---
  if (step === 0) {
    const requiredFields = [
      { id: "full_name", message: "Full name is required." },
      { id: "gender", message: "Please select a gender." },
      { id: "nationality", message: "Please select or enter your nationality." }
    ];

    requiredFields.forEach(({ id, message }) => {
      const field = document.getElementById(id);

      if (!field || !field.value || field.value.trim() === "") {
        setFieldError(id, message);
        isValid = false;
      } else {
        setFieldError(id, "");
      }
    });

    const dobValue = dobInput.value;
    if (!dobValue || dobValue.length !== 10 || dobValue < "1900-01-01" || dobValue > todayString) {
      setFieldError("dob", "Please enter a valid date of birth.");
      isValid = false;
    } else {
      setFieldError("dob", "");
    }

    if (!isValidEmailFormat(emailInput.value)) {
      setFieldError("email", "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError("email", "");
    }

    const phoneDigits = digitsOnly(phoneInput.value);
    if (phoneDigits.length < 8 || phoneDigits.length > 12) {
      setFieldError("phone", "Please enter a valid phone or Telegram number.");
      isValid = false;
    } else {
      setFieldError("phone", "");
    }
  }

  // --- Substep 1: Race category ---
  if (step === 1) {
    if (first10kCheckbox.checked) {
      setFieldError("best_10k_time", "");
    } else {
      const totalSeconds = readTimeInSeconds();

      if (totalSeconds === null) {
        minInput.classList.add("invalid");
        secInput.classList.add("invalid");
        setFieldError("best_10k_time", "Enter a valid time or check 'This is my first 10K'.");
        isValid = false;
      } else {
        minInput.classList.remove("invalid");
        secInput.classList.remove("invalid");
        setFieldError("best_10k_time", "");
      }
    }

    evaluateCategory();
  }

  // --- Substep 2: Race kit ---
  if (step === 2) {
    if (!shirtHiddenInput.value) {
      setFieldError("shirt_size", "Please select a shirt size.");
      isValid = false;
    } else {
      setFieldError("shirt_size", "");
    }

    if (teamInput.value.trim() === "") {
      teamInput.value = "None";
    }
    setFieldError("team", "");
  }

  // --- Substep 3: Emergency contact ---
  if (step === 3) {
    if (!emergencyNameInput.value.trim()) {
      setFieldError("emergency_name", "Emergency contact name is required.");
      isValid = false;
    } else {
      setFieldError("emergency_name", "");
    }

    const emergencyDigits = digitsOnly(emergencyPhoneInput.value);
    if (emergencyDigits.length < 8 || emergencyDigits.length > 12) {
      setFieldError("emergency_phone", "Please enter a valid emergency phone number.");
      isValid = false;
    } else {
      setFieldError("emergency_phone", "");
    }
  }

  return isValid;
}
