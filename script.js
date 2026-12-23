document.addEventListener("DOMContentLoaded", () => {
  // ======================================================================
  // 1. Shared settings
  // ======================================================================

  const MAX_TICKETS = 10;
  const STORAGE_KEY = "fuel10-registration-progress";
  const WAIVER_ERROR_MESSAGE =
    "Please agree to the race rules and waiver before proceeding to payment.";
  const SUBSTEP_TITLES = ["Personal details", "Race category", "Race kit", "Emergency contact"];
  const SCREEN_STEPS = { tickets: 1, participants: 2, review: 3, payment: 4 };
  const STEP_SCREENS = { 1: "tickets", 2: "participants", 3: "review", 4: "payment" };

  const PRICE_TIERS = [
    { name: "Early Bird", price: 19, endDate: "2027-01-31" },
    { name: "Regular", price: 22, endDate: "2027-03-15" },
    { name: "Late", price: 25, endDate: "2027-03-27" }
  ];

  const NATIONALITIES = [
    "Cambodian",
    "Chinese",
    "Vietnamese",
    "Thai",
    "Korean",
    "Japanese",
    "Malaysian",
    "Filipino",
    "Indonesian",
    "Singaporean",
    "Lao",
    "Myanmar",
    "Taiwanese",
    "Indian",
    "Bangladeshi",
    "French",
    "American",
    "British",
    "Australian",
    "Canadian",
    "German",
    "New Zealander",
    "Russian"
  ];

  // Common email domain typos shown in the friendly "did you mean" hint.
  const COMMON_DOMAIN_TYPOS = {
    "gmial.com": "gmail.com",
    "gmai.com": "gmail.com",
    "gmal.com": "gmail.com",
    "gamil.com": "gmail.com",
    "gnail.com": "gmail.com",
    "gmail.con": "gmail.com",
    "gmail.co": "gmail.com",
    "gmail.cm": "gmail.com",
    "gmail.om": "gmail.com",
    "yahooo.com": "yahoo.com",
    "yaho.com": "yahoo.com",
    "yhoo.com": "yahoo.com",
    "yahoo.con": "yahoo.com",
    "yahoo.co": "yahoo.com",
    "hotmal.com": "hotmail.com",
    "hotmial.com": "hotmail.com",
    "hotmail.con": "hotmail.com",
    "outlok.com": "outlook.com",
    "outloo.com": "outlook.com",
    "outlook.con": "outlook.com",
    "iclod.com": "icloud.com",
    "icloud.con": "icloud.com"
  };

  const TRASH_ICON =
    '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" ' +
    'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M3.5 5.5h13"/>' +
    '<path d="M8 5.5V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5"/>' +
    '<path d="M5.5 5.5l.7 9.6a1 1 0 0 0 1 .9h5.6a1 1 0 0 0 1-.9l.7-9.6"/>' +
    '<path d="M8.3 8.5v4.8M11.7 8.5v4.8"/></svg>';

  // ======================================================================
  // 2. DOM elements (looked up once and reused)
  // ======================================================================

  const form = document.getElementById("fuel10-registration-form");
  const screens = Array.from(document.querySelectorAll(".screen"));
  const stepperItems = Array.from(document.querySelectorAll(".stepper-item"));
  const railFill = document.getElementById("stepper-rail-fill");

  const participantsScreen = document.querySelector('.screen[data-screen="participants"]');
  const substeps = Array.from(document.querySelectorAll(".substep"));
  const subSegs = Array.from(document.querySelectorAll(".sub-seg"));

  // Tickets screen
  const ticketMinus = document.getElementById("ticket-minus");
  const ticketPlus = document.getElementById("ticket-plus");
  const ticketCountEl = document.getElementById("ticket-count");
  const ticketsNext = document.getElementById("tickets-next");

  // Price / receipt elements
  const ticketTierName = document.getElementById("ticket-tier-name");
  const ticketPrice = document.getElementById("ticket-price");
  const ticketsReceiptLine = document.getElementById("tickets-receipt-line");
  const ticketsTotal = document.getElementById("tickets-total");

  const reviewReceiptLine = document.getElementById("review-receipt-line");
  const reviewReceiptAmount = document.getElementById("review-receipt-amount");
  const reviewReceiptNote = document.getElementById("review-receipt-note");
  const reviewTotal = document.getElementById("review-total");

  const paymentReceiptLine = document.getElementById("payment-receipt-line");
  const paymentReceiptAmount = document.getElementById("payment-receipt-amount");
  const paymentReceiptNote = document.getElementById("payment-receipt-note");
  const paymentTotal = document.getElementById("payment-total");

  // Participant screen navigation
  const participantCounter = document.getElementById("participant-counter");
  const participantTitle = document.getElementById("participant-step-title");
  const participantBack = document.getElementById("participant-back");
  const participantNext = document.getElementById("participant-next");

  // Review and payment screen navigation
  const reviewList = document.getElementById("review-list");
  const reviewHelp = document.getElementById("review-help");
  const reviewBack = document.getElementById("review-back");
  const reviewContinue = document.getElementById("review-continue");
  const paymentBack = document.getElementById("payment-back");
  const serializedFields = document.getElementById("serialized-fields");

  // Form inputs
  const fullNameInput = document.getElementById("full_name");
  const emailInput = document.getElementById("email");
  const emailCheckBox = document.getElementById("email-check-box");
  const emailCheckText = document.getElementById("email-check-text");
  const dobInput = document.getElementById("dob");
  const phoneInput = document.getElementById("phone");
  const emergencyPhoneInput = document.getElementById("emergency_phone");
  const emergencyNameInput = document.getElementById("emergency_name");
  const medicalNotesInput = document.getElementById("medical_notes");
  const teamInput = document.getElementById("team");

  const genderHiddenInput = document.getElementById("gender");
  const shirtHiddenInput = document.getElementById("shirt_size");
  const waiverCheckbox = document.getElementById("waiver_agreed");

  const nationalityCombo = document.getElementById("nationality-combo");
  const nationalityInput = document.getElementById("nationality");
  const nationalityToggle = document.getElementById("nationality-toggle");
  const nationalityMenu = document.getElementById("nationality-menu");

  const first10kCheckbox = document.getElementById("first_10k");
  const timeInputWrapper = document.getElementById("time-input-wrapper");
  const minInput = document.getElementById("time_min");
  const secInput = document.getElementById("time_sec");
  const hiddenTimeInput = document.getElementById("best_10k_time");
  const categoryInput = document.getElementById("race_category");
  const categoryWrapper = document.getElementById("category-result-wrapper");
  const categoryDisplay = document.getElementById("category-display");
  const categoryValue = document.getElementById("category-value");

  // ======================================================================
  // 3. Application state
  // ======================================================================

  // One participant object per ticket. The form on screen edits the
  // participant at `currentParticipantIndex`.
  function createEmptyParticipant() {
    return {
      full_name: "",
      email: "",
      phone: "",
      dob: "",
      gender: "",
      nationality: "",
      first_10k: "",
      time_min: "",
      time_sec: "",
      best_10k_time: "",
      race_category: "open",
      shirt_size: "",
      team: "None",
      emergency_name: "",
      emergency_phone: "",
      medical_notes: ""
    };
  }

  const participants = [createEmptyParticipant()];

  // Which top-level screens the user is allowed to click back to.
  const visited = { tickets: true, participants: false, review: false, payment: false };

  let currentScreen = "tickets";
  let currentParticipantIndex = 0;
  let currentSubstep = 0;
  let editingFromReview = false;

  // Today as "YYYY-MM-DD" in the user's local time. Also used to limit DOB.
  const todayString = toDateString(new Date());

  // ======================================================================
  // 4. Small helpers
  // ======================================================================

  function formatUsd(amount) {
    return `$${amount}`;
  }

  /** Format a Date as "YYYY-MM-DD" in the user's local time. */
  function toDateString(date) {
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");
  }

  /** Show or hide the red error text for a field. */
  function setFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(`err-${fieldId}`);

    if (field) {
      // A hidden input belongs to a choice group (gender, shirt size).
      // Highlight the visible group instead of the hidden input itself.
      const hiddenGroup = field.type === "hidden"
        ? field.closest(".field")?.querySelector(".segmented")
        : null;

      if (hiddenGroup) {
        hiddenGroup.classList.toggle("invalid", Boolean(message));
      } else {
        field.classList.toggle("invalid", Boolean(message));
      }
    }

    if (errorEl) {
      errorEl.textContent = message || "";
    }
  }

  /** Remove every error message and red outline inside a section. */
  function clearErrors(root) {
    root.querySelectorAll(".error-msg").forEach((el) => {
      el.textContent = "";
    });
    root.querySelectorAll(".invalid").forEach((el) => {
      el.classList.remove("invalid");
    });
  }

  /** Put keyboard focus on the first invalid field in a section. */
  function focusFirstInvalid(container) {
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

  function setPressed(groupSelector, value) {
    document.querySelectorAll(`${groupSelector} .choice-btn`).forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.value === value));
    });
  }

  function isValidEmailFormat(rawEmail) {
    const email = rawEmail.trim().toLowerCase();
    const pattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/;
    return pattern.test(email) && !email.includes("..");
  }

  function digitsOnly(text) {
    return text.replace(/\D/g, "");
  }

  // ======================================================================
  // 5. Price tier and receipt
  // ======================================================================

  /** Return the price tier that applies on the given day. */
  function getPriceTier(date) {
    const dateString = toDateString(date);
    const activeTier = PRICE_TIERS.find((tier) => dateString <= tier.endDate);
    return activeTier || PRICE_TIERS[PRICE_TIERS.length - 1];
  }

  /**
   * Update every place where the ticket price is shown:
   * the ticket card and the receipt on tickets / review / payment.
   */
  function updatePriceDisplay() {
    const tier = getPriceTier(new Date());
    const ticketCount = participants.length;
    const priceEach = formatUsd(tier.price);
    const total = formatUsd(tier.price * ticketCount);
    const lineText = `10K Race Entry × ${ticketCount}`;
    const noteText = `${tier.name} price · ${priceEach} each`;

    // Tickets screen
    ticketTierName.textContent = tier.name;
    ticketPrice.textContent = priceEach;
    ticketsReceiptLine.textContent = lineText;
    ticketsTotal.textContent = total;

    // Review screen receipt
    reviewReceiptLine.textContent = lineText;
    reviewReceiptAmount.textContent = total;
    reviewReceiptNote.textContent = noteText;
    reviewTotal.textContent = total;

    // Payment screen receipt
    paymentReceiptLine.textContent = lineText;
    paymentReceiptAmount.textContent = total;
    paymentReceiptNote.textContent = noteText;
    paymentTotal.textContent = total;
  }

  // ======================================================================
  // 6. Setup: date of birth limits, choice groups, nationality dropdown
  // ======================================================================

  // Date of birth cannot be in the future or before 1900.
  dobInput.setAttribute("min", "1900-01-01");
  dobInput.setAttribute("max", todayString);

  // Choice buttons (gender, shirt size) write their value into a hidden input.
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

  // --- Searchable nationality dropdown --------------------------------

  function renderNationalityOptions(filterText = "") {
    const query = filterText.trim().toLowerCase();
    const matches = query
      ? NATIONALITIES.filter((name) => name.toLowerCase().includes(query))
      : NATIONALITIES;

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
        syncCurrentParticipantFromForm();
      });

      nationalityMenu.appendChild(item);
    });
  }

  function openNationalityMenu(showAll) {
    renderNationalityOptions(showAll ? "" : nationalityInput.value);
    nationalityCombo.classList.add("open");
    nationalityMenu.classList.remove("hidden");
    nationalityInput.setAttribute("aria-expanded", "true");
  }

  function closeNationalityMenu() {
    nationalityCombo.classList.remove("open");
    nationalityMenu.classList.add("hidden");
    nationalityInput.setAttribute("aria-expanded", "false");
  }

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
  // 7. Email confirmation hint and phone formatting
  // ======================================================================

  function updateEmailConfirmationBox() {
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

  emailInput.addEventListener("input", () => {
    updateEmailConfirmationBox();

    if (emailInput.classList.contains("invalid") && isValidEmailFormat(emailInput.value)) {
      setFieldError("email", "");
    }
  });

  emailInput.addEventListener("blur", updateEmailConfirmationBox);

  /** "012345678" -> "012 345 678"; keeps a leading "+" if present. */
  function formatPhoneNumber(rawValue) {
    const trimmed = rawValue.trim();
    const hasPlus = trimmed.startsWith("+");
    const digits = digitsOnly(trimmed).slice(0, 12);
    const grouped = digits.replace(/(\d{3})(?=\d)/g, "$1 ");
    return hasPlus ? `+${grouped}` : grouped;
  }

  [phoneInput, emergencyPhoneInput].forEach((input) => {
    input.addEventListener("input", () => {
      input.value = formatPhoneNumber(input.value);
    });
  });

  waiverCheckbox.addEventListener("change", () => {
    if (waiverCheckbox.checked) {
      setFieldError("waiver_agreed", "");
    }
    saveProgress();
  });

  // ======================================================================
  // 8. Keeping the form and the participant object in sync
  // ======================================================================

  /** Copy what is typed in the form into the current participant object. */
  function syncCurrentParticipantFromForm() {
    const participant = participants[currentParticipantIndex];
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

    saveProgress();
  }

  /** Copy a participant object back into the form. */
  function fillFormFromParticipant(participant) {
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

  // Every edit inside the participant screen is saved right away.
  participantsScreen.addEventListener("input", syncCurrentParticipantFromForm);
  participantsScreen.addEventListener("change", syncCurrentParticipantFromForm);

  // ======================================================================
  // 8b. Saving and restoring progress with sessionStorage
  // ======================================================================

  /**
   * Save the whole registration state in sessionStorage.
   * sessionStorage keeps data while the browser tab is open, so a page
   * refresh does not lose what the user already typed.
   */
  function saveProgress() {
    try {
      const progress = {
        participants: participants,
        visited: visited,
        currentScreen: currentScreen,
        currentParticipantIndex: currentParticipantIndex,
        currentSubstep: currentSubstep,
        editingFromReview: editingFromReview,
        waiverAgreed: waiverCheckbox.checked
      };

      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      // sessionStorage can be blocked (for example in some private modes).
      // The form still works, it just will not survive a refresh.
    }
  }

  /** Read saved state back. Returns true when something was restored. */
  function loadProgress() {
    let saved;

    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      saved = JSON.parse(raw);
    } catch (error) {
      return false;
    }

    if (!saved || !Array.isArray(saved.participants) || saved.participants.length === 0) {
      return false;
    }

    // Fill each saved participant with defaults first, so a save from an
    // older version of the page still has every field.
    participants.length = 0;
    saved.participants.forEach((savedParticipant) => {
      participants.push(Object.assign(createEmptyParticipant(), savedParticipant));
    });

    if (saved.visited) {
      visited.tickets = true;
      visited.participants = Boolean(saved.visited.participants);
      visited.review = Boolean(saved.visited.review);
      visited.payment = Boolean(saved.visited.payment);
    }

    const savedIndex = Number(saved.currentParticipantIndex);
    currentParticipantIndex = savedIndex >= 0 && savedIndex < participants.length ? savedIndex : 0;

    const savedSubstep = Number(saved.currentSubstep);
    currentSubstep = savedSubstep >= 0 && savedSubstep <= 3 ? savedSubstep : 0;

    editingFromReview = Boolean(saved.editingFromReview);
    waiverCheckbox.checked = Boolean(saved.waiverAgreed);

    if (Object.keys(SCREEN_STEPS).includes(saved.currentScreen)) {
      currentScreen = saved.currentScreen;
    } else {
      currentScreen = "tickets";
    }

    return true;
  }

  // ======================================================================
  // 9. 10K time input and Elite / Open category
  // ======================================================================

  /**
   * Read the two time boxes.
   * Returns the total number of seconds, or null when the time is not valid.
   * A valid time is 25:00 to 120:00 (minutes 25–120, seconds 0–59).
   */
  function readTimeInSeconds() {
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

  function getGenderLabel() {
    return genderHiddenInput.value === "female" ? "WOMEN" : "MEN";
  }

  /**
   * Decide Elite or Open from gender + time and update the category box.
   * Elite: men under 42:30, women under 45:00.
   * First-time 10K runners always go to Open.
   */
  function evaluateCategory() {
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
  // 10. Validation
  // ======================================================================

  /** Check the fields on one participant substep. Returns true when valid. */
  function validateSubstep(step) {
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

  // ======================================================================
  // 11. Tickets screen
  // ======================================================================

  function updateTicketUI() {
    ticketCountEl.textContent = String(participants.length);
    ticketMinus.disabled = participants.length <= 1;
    ticketPlus.disabled = participants.length >= MAX_TICKETS;

    updatePriceDisplay();
  }

  /** Change the number of tickets, adding or removing participant objects. */
  function setTicketCount(nextCount) {
    syncCurrentParticipantFromForm();

    if (nextCount < 1 || nextCount > MAX_TICKETS) return;

    while (participants.length < nextCount) {
      participants.push(createEmptyParticipant());
    }
    while (participants.length > nextCount) {
      participants.pop();
    }

    if (currentParticipantIndex >= participants.length) {
      currentParticipantIndex = participants.length - 1;
    }

    updateTicketUI();
    fillFormFromParticipant(participants[currentParticipantIndex]);
  }

  ticketMinus.addEventListener("click", () => {
    setTicketCount(participants.length - 1);
  });

  ticketPlus.addEventListener("click", () => {
    setTicketCount(participants.length + 1);
  });

  ticketsNext.addEventListener("click", () => {
    syncCurrentParticipantFromForm();

    visited.participants = true;
    editingFromReview = false;
    currentParticipantIndex = 0;
    currentSubstep = 0;

    fillFormFromParticipant(participants[0]);
    showScreen("participants");
  });

  // ======================================================================
  // 12. Screen navigation
  // ======================================================================

  /** Update the participant heading, substep blocks and Continue button text. */
  function renderParticipantStep() {
    const total = participants.length;

    participantCounter.hidden = total <= 1;
    participantCounter.textContent = `Participant ${currentParticipantIndex + 1} of ${total}`;
    participantTitle.textContent = SUBSTEP_TITLES[currentSubstep];

    substeps.forEach((element) => {
      element.classList.toggle("hidden", Number(element.dataset.substep) !== currentSubstep);
    });

    subSegs.forEach((seg, index) => {
      seg.classList.toggle("is-on", index <= currentSubstep);
    });

    // The Continue button has a different label on the last substep.
    if (currentSubstep === 3) {
      if (editingFromReview) {
        participantNext.textContent = "Save and return";
      } else if (currentParticipantIndex === total - 1) {
        participantNext.textContent = "Review details";
      } else {
        participantNext.textContent = "Next participant";
      }
    } else {
      participantNext.textContent = "Continue";
    }

    saveProgress();
  }

  function updateStepper() {
    const activeStep = SCREEN_STEPS[currentScreen];
    railFill.style.width = `${((activeStep - 1) / 3) * 100}%`;

    stepperItems.forEach((item) => {
      const stepNumber = Number(item.dataset.topStep);
      const screenKey = STEP_SCREENS[stepNumber];
      const button = item.querySelector(".stepper-btn");
      const isActive = stepNumber === activeStep;

      item.classList.toggle("is-active", isActive);
      item.classList.toggle("is-done", visited[screenKey] && stepNumber < activeStep);

      // A step can only be clicked once the user has reached it.
      button.disabled = isActive || !visited[screenKey];
      button.classList.toggle("is-locked", !visited[screenKey]);

      if (isActive) {
        button.setAttribute("aria-current", "step");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  }

  function showScreen(name) {
    currentScreen = name;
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

    saveProgress();
  }

  // Clicking a finished step in the top bar jumps back to it.
  stepperItems.forEach((item) => {
    item.querySelector(".stepper-btn").addEventListener("click", () => {
      const stepNumber = Number(item.dataset.topStep);
      const screenKey = STEP_SCREENS[stepNumber];

      if (stepNumber === SCREEN_STEPS[currentScreen] || !visited[screenKey]) return;

      editingFromReview = false;

      if (screenKey === "participants") {
        currentParticipantIndex = 0;
        currentSubstep = 0;
        fillFormFromParticipant(participants[0]);
      }

      showScreen(screenKey);
    });
  });

  // ======================================================================
  // 13. Participant Continue / Back buttons
  // ======================================================================

  participantNext.addEventListener("click", () => {
    if (!validateSubstep(currentSubstep)) {
      focusFirstInvalid(substeps[currentSubstep]);
      return;
    }

    syncCurrentParticipantFromForm();

    // Move to the next substep of the same participant.
    if (currentSubstep < 3) {
      currentSubstep += 1;
      clearErrors(participantsScreen);
      renderParticipantStep();
      return;
    }

    // We came from the review screen: go back to it.
    if (editingFromReview) {
      editingFromReview = false;
      visited.review = true;
      showScreen("review");
      return;
    }

    // Move to the next participant.
    if (currentParticipantIndex < participants.length - 1) {
      currentParticipantIndex += 1;
      currentSubstep = 0;
      fillFormFromParticipant(participants[currentParticipantIndex]);
      renderParticipantStep();
      return;
    }

    // Last participant finished: show the review screen.
    visited.review = true;
    showScreen("review");
  });

  participantBack.addEventListener("click", () => {
    if (editingFromReview && currentSubstep === 0) {
      editingFromReview = false;
      showScreen("review");
      return;
    }

    if (currentSubstep > 0) {
      currentSubstep -= 1;
      renderParticipantStep();
      return;
    }

    if (currentParticipantIndex > 0) {
      currentParticipantIndex -= 1;
      currentSubstep = 3;
      fillFormFromParticipant(participants[currentParticipantIndex]);
      renderParticipantStep();
      return;
    }

    showScreen("tickets");
  });

  // ======================================================================
  // 14. Review screen
  // ======================================================================

  function getGenderText(gender) {
    if (gender === "male") return "Male";
    if (gender === "female") return "Female";
    return "";
  }

  function getCategoryName(participant) {
    const genderLabel = participant.gender === "female" ? "WOMEN" : "MEN";
    const category = participant.race_category === "elite" ? "ELITE" : "OPEN";
    return `${category} ${genderLabel}`;
  }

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

  function renderReview() {
    const multiple = participants.length > 1;

    reviewList.innerHTML = "";
    reviewHelp.textContent = multiple
      ? "Check each participant and accept the race rules before payment."
      : "Check your details and accept the race rules before payment.";

    participants.forEach((participant, index) => {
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
      editButton.textContent = "Edit";
      editButton.setAttribute(
        "aria-label",
        multiple ? `Edit participant ${index + 1}` : "Edit your details"
      );
      editButton.addEventListener("click", () => {
        editingFromReview = true;
        currentParticipantIndex = index;
        currentSubstep = 0;
        fillFormFromParticipant(participants[index]);
        showScreen("participants");
      });
      actions.appendChild(editButton);

      // Removing is only offered when there is more than one participant.
      if (multiple) {
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "btn-trash";
        removeButton.setAttribute("aria-label", `Remove participant ${index + 1}`);
        removeButton.title = `Remove participant ${index + 1}`;
        removeButton.innerHTML = TRASH_ICON;
        removeButton.addEventListener("click", () => {
          removeParticipant(index);
        });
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

  function removeParticipant(index) {
    if (participants.length <= 1) return;

    participants.splice(index, 1);

    if (currentParticipantIndex >= participants.length) {
      currentParticipantIndex = participants.length - 1;
    }

    updateTicketUI();
    fillFormFromParticipant(participants[currentParticipantIndex]);
    renderReview();
    saveProgress();
  }

  reviewBack.addEventListener("click", () => {
    editingFromReview = false;
    currentParticipantIndex = participants.length - 1;
    currentSubstep = 3;
    fillFormFromParticipant(participants[currentParticipantIndex]);
    showScreen("participants");
  });

  reviewContinue.addEventListener("click", () => {
    if (!waiverCheckbox.checked) {
      setFieldError("waiver_agreed", WAIVER_ERROR_MESSAGE);
      return;
    }

    setFieldError("waiver_agreed", "");
    visited.payment = true;
    showScreen("payment");
  });

  paymentBack.addEventListener("click", () => {
    showScreen("review");
  });

  // ======================================================================
  // 15. Final submission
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

    const tier = getPriceTier(new Date());

    addHiddenInput("ticket_count", participants.length);
    addHiddenInput("price_tier", tier.name);
    addHiddenInput("price_per_ticket", tier.price);
    addHiddenInput("total_price", tier.price * participants.length);

    participants.forEach((participant, index) => {
      Object.keys(participant).forEach((key) => {
        addHiddenInput(`participants[${index}][${key}]`, participant[key]);
      });
    });
  }

  form.addEventListener("submit", (event) => {
    syncCurrentParticipantFromForm();

    // Validate every participant before allowing the form to submit.
    for (let i = 0; i < participants.length; i++) {
      fillFormFromParticipant(participants[i]);

      for (let step = 0; step < 4; step++) {
        if (!validateSubstep(step)) {
          event.preventDefault();
          editingFromReview = false;
          currentParticipantIndex = i;
          currentSubstep = step;
          renderParticipantStep();
          showScreen("participants");
          focusFirstInvalid(substeps[step]);
          return;
        }
      }
    }

    if (!waiverCheckbox.checked) {
      event.preventDefault();
      visited.review = true;
      showScreen("review");
      setFieldError("waiver_agreed", WAIVER_ERROR_MESSAGE);
      return;
    }

    serializeParticipants();
  });

  // ======================================================================
  // 16. Start
  // ======================================================================

  loadProgress();
  currentParticipantIndex = Math.min(currentParticipantIndex, participants.length - 1);

  updateTicketUI();
  fillFormFromParticipant(participants[currentParticipantIndex]);
  showScreen(currentScreen);
});
