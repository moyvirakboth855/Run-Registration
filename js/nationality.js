// ======================================================================
// Searchable nationality dropdown.
// ======================================================================

import { HIDDEN_NATIONALITIES, NATIONALITIES } from "./config.js";
import { setFieldError } from "./ui.js";
import { nationalityCombo, nationalityInput, nationalityMenu } from "./dom.js";

export function renderNationalityOptions(filterText = "") {
  const query = filterText.trim().toLowerCase();
  const matches = query
    ? NATIONALITIES.filter((name) => name.toLowerCase().includes(query))
    : NATIONALITIES.filter((name) => !HIDDEN_NATIONALITIES.includes(name));

  nationalityMenu.innerHTML = "";

  // No match: let the user keep whatever they typed.
  if (matches.length === 0) {
    const hint = document.createElement("li");
    hint.className = "empty-hint";
    hint.textContent = `Using "${filterText.trim()}"`;
    nationalityMenu.appendChild(hint);
    return;
  }

  const currentValue = nationalityInput.value.trim().toLowerCase();

  matches.forEach((nationality) => {
    const item = document.createElement("li");
    item.setAttribute("role", "option");
    item.textContent = nationality;

    if (nationality.toLowerCase() === currentValue) {
      item.classList.add("active");
    }

    // mousedown is used so the input does not lose focus and close the list.
    item.addEventListener("mousedown", (event) => {
      event.preventDefault();
      nationalityInput.value = nationality;
      setFieldError("nationality", "");
      closeNationalityMenu();

      // Notify listeners (main.js) that the value changed so the
      // participant object and the Continue button stay in sync.
      nationalityInput.dispatchEvent(new Event("change", { bubbles: true }));
    });

    nationalityMenu.appendChild(item);
  });
}

export function openNationalityMenu(showAll) {
  renderNationalityOptions(showAll ? "" : nationalityInput.value);
  nationalityCombo.classList.add("open");
  nationalityMenu.classList.remove("hidden");
  nationalityInput.setAttribute("aria-expanded", "true");
}

export function closeNationalityMenu() {
  nationalityCombo.classList.remove("open");
  nationalityMenu.classList.add("hidden");
  nationalityInput.setAttribute("aria-expanded", "false");
}
