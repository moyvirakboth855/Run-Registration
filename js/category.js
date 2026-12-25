// ======================================================================
// 10K time inputs and the Elite / Open category box.
// ======================================================================

import { setFieldError } from "./ui.js";
import {
  first10kCheckbox,
  genderHiddenInput,
  timeInputWrapper,
  minInput,
  secInput,
  hiddenTimeInput,
  categoryInput,
  categoryWrapper,
  categoryDisplay,
  categoryValue
} from "./dom.js";

/**
 * Read the two time boxes.
 * Returns the total number of seconds, or null when the time is not valid.
 * A valid time is 25:00 to 120:00 (minutes 25–120, seconds 0–59).
 */
export function readTimeInSeconds() {
  const minutesText = minInput.value.trim();
  const secondsText = secInput.value.trim();

  if (minutesText === "" || secondsText === "") {
    return null;
  }

  const minutes = parseInt(minutesText, 10);
  const seconds = parseInt(secondsText, 10);

  if (isNaN(minutes) || isNaN(seconds) || seconds > 59 || minutes < 25 || minutes > 120) {
    return null;
  }

  // Save a padded "mm:ss" string for the form submission.
  hiddenTimeInput.value = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  return minutes * 60 + seconds;
}

export function getGenderLabel() {
  return genderHiddenInput.value === "female" ? "WOMEN" : "MEN";
}

/**
 * Decide Elite or Open from gender + time and update the category box.
 * Elite: men under 42:30, women under 45:00.
 * First-time 10K runners always go to Open.
 */
export function evaluateCategory() {
  const genderLabel = getGenderLabel();

  if (first10kCheckbox.checked) {
    timeInputWrapper.classList.add("hidden");
    minInput.classList.remove("invalid");
    secInput.classList.remove("invalid");
    setFieldError("best_10k_time", "");

    hiddenTimeInput.value = "First 10K";
    categoryInput.value = "open";
    categoryValue.textContent = `OPEN ${genderLabel}`.toUpperCase();
    categoryDisplay.classList.remove("is-elite");
    categoryWrapper.classList.remove("hidden");
    return;
  }

  timeInputWrapper.classList.remove("hidden");

  const gender = genderHiddenInput.value;
  const totalSeconds = readTimeInSeconds();

  // Without a gender and a valid time, we cannot pick a category yet.
  if (!gender || totalSeconds === null) {
    categoryWrapper.classList.add("hidden");
    categoryInput.value = "open";
    hiddenTimeInput.value = "";
    return;
  }

  categoryWrapper.classList.remove("hidden");

  const isElite =
    (gender === "male" && totalSeconds < 42 * 60 + 30) ||
    (gender === "female" && totalSeconds < 45 * 60);

  if (isElite) {
    categoryInput.value = "elite";
    categoryValue.textContent = `ELITE ${genderLabel}`.toUpperCase();
    categoryDisplay.classList.add("is-elite");
  } else {
    categoryInput.value = "open";
    categoryValue.textContent = `OPEN ${genderLabel}`.toUpperCase();
    categoryDisplay.classList.remove("is-elite");
  }
}
