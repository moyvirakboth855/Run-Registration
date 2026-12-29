// ======================================================================
// T-shirt size chart: builds the rows. Tapping a row picks that size in
// the size buttons above; clicking a button keeps the rows in sync.
// ======================================================================

import { SIZE_CHART } from "./config.js";
import { shirtOptions, shirtHiddenInput, sizeRows } from "./dom.js";

function rangeText([min, max], unit) {
  return `${min}–${max} ${unit}`;
}

/** Mark the chosen row. */
function refreshRows() {
  const chosen = shirtHiddenInput.value;

  sizeRows.querySelectorAll(".size-row").forEach((row) => {
    const isChosen = row.dataset.size === chosen;
    row.classList.toggle("is-selected", isChosen);
    row.setAttribute("aria-pressed", String(isChosen));
  });
}

function selectSize(size) {
  const button = shirtOptions.querySelector(`.choice-btn[data-value="${size}"]`);
  if (button) button.click();
  refreshRows();
}

function buildRows() {
  sizeRows.innerHTML = "";

  for (const entry of SIZE_CHART) {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "size-row";
    row.dataset.size = entry.size;
    row.setAttribute("aria-pressed", "false");
    row.title = `Pick size ${entry.size}`;

    const cells = [
      { text: entry.size, className: "size-row-size" },
      { text: rangeText(entry.height, "cm") },
      { text: rangeText(entry.weight, "kg") },
      { text: rangeText(entry.chest, "cm") }
    ];

    for (const cell of cells) {
      const span = document.createElement("span");
      if (cell.className) span.className = cell.className;
      span.textContent = cell.text;
      row.appendChild(span);
    }

    row.addEventListener("click", () => selectSize(entry.size));
    sizeRows.appendChild(row);
  }
}

export function initSizeChart() {
  buildRows();

  // Keep the rows in sync when a size button above is clicked.
  shirtOptions.addEventListener("click", refreshRows);

  refreshRows();
}
