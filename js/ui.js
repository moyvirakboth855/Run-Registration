// ======================================================================
// Small UI feedback helpers: error messages, invalid outlines, focus.
// ======================================================================

/** Show or hide the red error text for a field. */
export function setFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(`err-${fieldId}`);

  if (field) {
    const hasError = Boolean(message);

    // A hidden input belongs to a choice group (gender, shirt size).
    // Highlight the visible group instead of the hidden input itself.
    const hiddenGroup = field.type === "hidden"
      ? field.closest(".field")?.querySelector(".segmented")
      : null;

    if (hiddenGroup) {
      hiddenGroup.classList.toggle("invalid", hasError);
      hiddenGroup.setAttribute("aria-describedby", hasError ? errorEl.id : "");
    } else {
      field.classList.toggle("invalid", hasError);
      field.setAttribute("aria-invalid", hasError ? "true" : "false");

      if (hasError) {
        field.setAttribute("aria-describedby", errorEl.id);
      } else {
        field.removeAttribute("aria-describedby");
      }
    }
  }

  if (errorEl) {
    errorEl.textContent = message || "";
  }
}

/** Remove every error message and red outline inside a section. */
export function clearErrors(root) {
  root.querySelectorAll(".error-msg").forEach((el) => {
    el.textContent = "";
  });
  root.querySelectorAll(".invalid").forEach((el) => {
    el.classList.remove("invalid");
  });
}

/** Put keyboard focus on the first invalid field in a section. */
export function focusFirstInvalid(container) {
  const invalidField = container.querySelector("input.invalid, textarea.invalid");
  if (invalidField) {
    invalidField.focus();
    return;
  }

  const invalidGroup = container.querySelector(".segmented.invalid");
  if (invalidGroup) {
    invalidGroup.querySelector(".choice-btn")?.focus();
  }
}

/** Mark the matching choice button in a group as pressed. */
export function setPressed(groupSelector, value) {
  document.querySelectorAll(`${groupSelector} .choice-btn`).forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.value === value));
  });
}

// Clear the error of the field the user just edited. The two time boxes
// share one error message, so both map to "best_10k_time".
const ERROR_ID_ALIASES = { time_min: "best_10k_time", time_sec: "best_10k_time" };

export function clearFieldErrorOnEdit(event) {
  const target = event.target;
  if (!target || !target.id) return;

  const fieldId = ERROR_ID_ALIASES[target.id] || target.id;
  const errorEl = document.getElementById(`err-${fieldId}`);

  if (errorEl && errorEl.textContent !== "") {
    setFieldError(fieldId, "");
  }
}
