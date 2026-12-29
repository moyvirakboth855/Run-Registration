/* Generated from js/*.js by `npm run build` — do not edit directly. */
(() => {
  // js/config.js
  var MAX_PARTICIPANTS = 5;
  var WAIVER_ERROR_MESSAGE = "Please agree to the race rules and waiver before proceeding to payment.";
  var SUBSTEP_TITLES = ["Personal details", "Race category", "Race kit", "Emergency contact"];
  var SCREEN_STEPS = { tickets: 1, participants: 2, review: 3, payment: 4 };
  var STEP_SCREENS = { 1: "tickets", 2: "participants", 3: "review", 4: "payment" };
  var PRICE_TIERS = [
    { name: "Early", price: 19, endDate: "2027-01-31" },
    { name: "Regular", price: 22, endDate: "2027-03-15" },
    { name: "Late", price: 25, endDate: "2027-03-27" }
  ];
  var TICKET_TYPES = {
    single: { name: "Single Race Ticket", short: "Single", entries: 1 },
    double: { name: "Double Race Ticket", short: "Double", entries: 2, price: 36 }
  };
  var SIZE_CHART = [
    { size: "XS", height: [150, 160], weight: [42, 52], chest: [80, 88] },
    { size: "S", height: [158, 168], weight: [50, 60], chest: [86, 94] },
    { size: "M", height: [166, 175], weight: [58, 70], chest: [92, 100] },
    { size: "L", height: [173, 182], weight: [68, 80], chest: [98, 108] },
    { size: "XL", height: [180, 188], weight: [78, 92], chest: [106, 116] },
    { size: "2XL", height: [186, 196], weight: [90, 105], chest: [114, 124] }
  ];
  var PROMO_CODE = [
    { code: "both168", discount: 2 }
  ];
  var HIDDEN_NATIONALITIES = ["Thai"];
  var NATIONALITIES = [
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
  var COMMON_DOMAIN_TYPOS = {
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
  var TRASH_ICON = '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 5.5h13"/><path d="M8 5.5V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5"/><path d="M5.5 5.5l.7 9.6a1 1 0 0 0 1 .9h5.6a1 1 0 0 0 1-.9l.7-9.6"/><path d="M8.3 8.5v4.8M11.7 8.5v4.8"/></svg>';

  // js/helpers.js
  function formatUsd(amount) {
    const value = Math.round(amount * 100) / 100;
    return `$${Number.isInteger(value) ? value : value.toFixed(2)}`;
  }
  function getPromo(rawCode) {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code) return null;
    return PROMO_CODE.find((promo) => promo.code.toUpperCase() === code) || null;
  }
  function toDateString(date) {
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");
  }
  function isValidEmailFormat(rawEmail) {
    const email = rawEmail.trim().toLowerCase();
    const pattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/;
    return pattern.test(email) && !email.includes("..");
  }
  function digitsOnly(text) {
    return text.replace(/\D/g, "");
  }
  function getPriceTier(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const dateString = `${year}-${month}-${day}`;
    const activeTier = PRICE_TIERS.find((tier) => dateString <= tier.endDate);
    return activeTier || PRICE_TIERS[PRICE_TIERS.length - 1];
  }
  function formatPhoneNumber(rawValue) {
    const trimmed = rawValue.trim();
    const hasPlus = trimmed.startsWith("+");
    const digits = digitsOnly(trimmed).slice(0, 12);
    const grouped = digits.replace(/(\d{3})(?=\d)/g, "$1 ");
    return hasPlus ? `+${grouped}` : grouped;
  }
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

  // js/state.js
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
      ticket_type: "single",
      pair_id: null,
      shirt_size: "",
      team: "None",
      emergency_name: "",
      emergency_phone: "",
      medical_notes: ""
    };
  }
  var state = {
    participants: [],
    // How many tickets of each type the order contains.
    tickets: { single: 0, double: 0 },
    // Numbers the runner pairs ("double" tickets) 1, 2, 3...
    nextPairId: 1,
    // Which top-level screens the user is allowed to click back to.
    visited: { tickets: true, participants: false, review: false, payment: false },
    currentScreen: "tickets",
    currentParticipantIndex: 0,
    currentSubstep: 0,
    editingFromReview: false,
    promoCode: ""
  };
  var todayString = toDateString(/* @__PURE__ */ new Date());

  // js/ui.js
  function setFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(`err-${fieldId}`);
    if (field) {
      const hasError = Boolean(message);
      const hiddenGroup = field.type === "hidden" ? field.closest(".field")?.querySelector(".segmented") : null;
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
  function clearErrors(root) {
    root.querySelectorAll(".error-msg").forEach((el) => {
      el.textContent = "";
    });
    root.querySelectorAll(".invalid").forEach((el) => {
      el.classList.remove("invalid");
    });
  }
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
  var ERROR_ID_ALIASES = { time_min: "best_10k_time", time_sec: "best_10k_time" };
  function clearFieldErrorOnEdit(event) {
    const target = event.target;
    if (!target || !target.id) return;
    const fieldId = ERROR_ID_ALIASES[target.id] || target.id;
    const errorEl = document.getElementById(`err-${fieldId}`);
    if (errorEl && errorEl.textContent !== "") {
      setFieldError(fieldId, "");
    }
  }

  // js/dom.js
  var form = document.getElementById("fuel10-registration-form");
  var screens = Array.from(document.querySelectorAll(".screen"));
  var stepperItems = Array.from(document.querySelectorAll(".stepper-item"));
  var railFill = document.getElementById("stepper-rail-fill");
  var participantsScreen = document.querySelector('.screen[data-screen="participants"]');
  var substeps = Array.from(document.querySelectorAll(".substep"));
  var subSegs = Array.from(document.querySelectorAll(".sub-seg"));
  var ticketCards = Array.from(document.querySelectorAll(".ticket-card"));
  var ticketsNext = document.getElementById("tickets-next");
  var promoInput = document.getElementById("promo-input");
  var promoApply = document.getElementById("promo-apply");
  var ticketsReceipt = document.getElementById("tickets-receipt");
  var ticketsReceiptLines = document.getElementById("tickets-receipt-lines");
  var ticketsTotal = document.getElementById("tickets-total");
  var reviewReceiptLine = document.getElementById("review-receipt-line");
  var reviewReceiptAmount = document.getElementById("review-receipt-amount");
  var reviewReceiptNote = document.getElementById("review-receipt-note");
  var reviewReceiptDiscount = document.getElementById("review-receipt-discount");
  var reviewTotal = document.getElementById("review-total");
  var paymentReceiptLine = document.getElementById("payment-receipt-line");
  var paymentReceiptAmount = document.getElementById("payment-receipt-amount");
  var paymentReceiptNote = document.getElementById("payment-receipt-note");
  var paymentReceiptDiscount = document.getElementById("payment-receipt-discount");
  var paymentTotal = document.getElementById("payment-total");
  var participantCounter = document.getElementById("participant-counter");
  var participantTitle = document.getElementById("participant-step-title");
  var participantBack = document.getElementById("participant-back");
  var participantNext = document.getElementById("participant-next");
  var reviewList = document.getElementById("review-list");
  var reviewHelp = document.getElementById("review-help");
  var reviewBack = document.getElementById("review-back");
  var reviewContinue = document.getElementById("review-continue");
  var paymentBack = document.getElementById("payment-back");
  var serializedFields = document.getElementById("serialized-fields");
  var fullNameInput = document.getElementById("full_name");
  var emailInput = document.getElementById("email");
  var emailCheckBox = document.getElementById("email-check-box");
  var emailCheckText = document.getElementById("email-check-text");
  var dobInput = document.getElementById("dob");
  var phoneInput = document.getElementById("phone");
  var emergencyPhoneInput = document.getElementById("emergency_phone");
  var emergencyNameInput = document.getElementById("emergency_name");
  var medicalNotesInput = document.getElementById("medical_notes");
  var teamInput = document.getElementById("team");
  var genderHiddenInput = document.getElementById("gender");
  var shirtHiddenInput = document.getElementById("shirt_size");
  var waiverCheckbox = document.getElementById("waiver_agreed");
  var shirtOptions = document.getElementById("shirt-options");
  var sizeRows = document.getElementById("size-rows");
  var nationalityCombo = document.getElementById("nationality-combo");
  var nationalityInput = document.getElementById("nationality");
  var nationalityToggle = document.getElementById("nationality-toggle");
  var nationalityMenu = document.getElementById("nationality-menu");
  var first10kCheckbox = document.getElementById("first_10k");
  var timeInputWrapper = document.getElementById("time-input-wrapper");
  var minInput = document.getElementById("time_min");
  var secInput = document.getElementById("time_sec");
  var hiddenTimeInput = document.getElementById("best_10k_time");
  var categoryInput = document.getElementById("race_category");
  var categoryWrapper = document.getElementById("category-result-wrapper");
  var categoryDisplay = document.getElementById("category-display");
  var categoryValue = document.getElementById("category-value");

  // js/category.js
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
    hiddenTimeInput.value = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    return minutes * 60 + seconds;
  }
  function getGenderLabel() {
    return genderHiddenInput.value === "female" ? "WOMEN" : "MEN";
  }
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
    if (!gender || totalSeconds === null) {
      categoryWrapper.classList.add("hidden");
      categoryInput.value = "open";
      hiddenTimeInput.value = "";
      return;
    }
    categoryWrapper.classList.remove("hidden");
    const isElite = gender === "male" && totalSeconds < 42 * 60 + 30 || gender === "female" && totalSeconds < 45 * 60;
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

  // js/nationality.js
  function renderNationalityOptions(filterText = "") {
    const query = filterText.trim().toLowerCase();
    const matches = query ? NATIONALITIES.filter((name) => name.toLowerCase().includes(query)) : NATIONALITIES.filter((name) => !HIDDEN_NATIONALITIES.includes(name));
    nationalityMenu.innerHTML = "";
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
      item.addEventListener("mousedown", (event) => {
        event.preventDefault();
        nationalityInput.value = nationality;
        setFieldError("nationality", "");
        closeNationalityMenu();
        nationalityInput.dispatchEvent(new Event("change", { bubbles: true }));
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

  // js/participant-form.js
  function syncCurrentParticipantFromForm() {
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
      emailCheckText.appendChild(document.createTextNode(" \u2014 ignore if this is right."));
    }
  }

  // js/validation.js
  function validateSubstep(step) {
    let isValid = true;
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

  // js/order.js
  function ticketPrice(type, tier) {
    return type === "double" ? TICKET_TYPES.double.price : tier.price;
  }
  function getOrderSummary() {
    const tier = getPriceTier(/* @__PURE__ */ new Date());
    const promo = getPromo(state.promoCode);
    const singleQty = state.tickets.single;
    const doubleQty = state.tickets.double;
    const singlePrice = ticketPrice("single", tier);
    const doublePrice = ticketPrice("double", tier);
    const lines = [];
    if (singleQty > 0) {
      lines.push({
        type: "single",
        label: TICKET_TYPES.single.name,
        qty: singleQty,
        price: singlePrice,
        amount: singleQty * singlePrice
      });
    }
    if (doubleQty > 0) {
      lines.push({
        type: "double",
        label: TICKET_TYPES.double.name,
        qty: doubleQty,
        price: doublePrice,
        amount: doubleQty * doublePrice
      });
    }
    const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
    const orderDiscount = promo ? Math.min(promo.discount, subtotal) : 0;
    const total = Math.round((subtotal - orderDiscount) * 100) / 100;
    const noteParts = [];
    if (singleQty > 0) {
      noteParts.push(`${tier.name} price \xB7 ${formatUsd(singlePrice)} per Single`);
    }
    if (doubleQty > 0) {
      noteParts.push(`Pair price \xB7 ${formatUsd(doublePrice)} for 2 runners`);
    }
    return {
      tier,
      promo,
      singleQty,
      doubleQty,
      singlePrice,
      doublePrice,
      ticketCount: singleQty + doubleQty,
      participantCount: state.participants.length,
      lines,
      subtotal,
      orderDiscount,
      total,
      lineText: lines.map((line) => `${line.label} \xD7 ${line.qty}`).join(" \xB7 "),
      noteText: noteParts.join(" \xB7 ")
    };
  }

  // js/pricing.js
  var lastPromoKey = "";
  var visibleTicketTypes = /* @__PURE__ */ new Set();
  var receiptWasVisible = false;
  function playFade(elements) {
    for (const el of elements) {
      el.classList.remove("promo-fade");
      void el.offsetWidth;
      el.classList.add("promo-fade");
      el.addEventListener("animationend", () => el.classList.remove("promo-fade"), { once: true });
    }
  }
  function setDiscountLine(el, text) {
    el.textContent = text;
    el.classList.toggle("is-on", Boolean(text));
  }
  function buildTicketReceipt(summary) {
    const hasTickets = summary.ticketCount > 0;
    ticketsReceipt.classList.toggle("hidden", !hasTickets);
    if (!hasTickets) {
      ticketsReceiptLines.innerHTML = "";
      visibleTicketTypes = /* @__PURE__ */ new Set();
      receiptWasVisible = false;
      return;
    }
    ticketsReceiptLines.innerHTML = "";
    const newRows = [];
    for (const line of summary.lines) {
      const row = document.createElement("div");
      row.className = "receipt-line";
      const label = document.createElement("span");
      label.textContent = `${line.label} \xD7 ${line.qty}`;
      const amount = document.createElement("span");
      amount.textContent = formatUsd(line.amount);
      row.appendChild(label);
      row.appendChild(amount);
      ticketsReceiptLines.appendChild(row);
      if (!visibleTicketTypes.has(line.type)) {
        newRows.push(row);
      }
    }
    visibleTicketTypes = new Set(summary.lines.map((line) => line.type));
    if (!receiptWasVisible) {
      playFade([ticketsReceipt]);
    } else if (newRows.length > 0) {
      playFade(newRows);
    }
    receiptWasVisible = true;
  }
  function updatePriceDisplay() {
    const summary = getOrderSummary();
    const promoKey = summary.promo ? summary.promo.code : "";
    const promoChanged = promoKey !== lastPromoKey;
    lastPromoKey = promoKey;
    for (const card of ticketCards) {
      const type = card.dataset.ticketType;
      const tierEl = card.querySelector(".ticket-tier");
      const amountEl = card.querySelector(".ticket-amount");
      const badgeEl = card.querySelector(".ticket-badge");
      if (type === "double") {
        tierEl.textContent = "Pair price";
        amountEl.textContent = formatUsd(summary.doublePrice);
        if (badgeEl) {
          const saved = summary.singlePrice * 2 - summary.doublePrice;
          badgeEl.textContent = saved > 0 ? `Save ${formatUsd(saved)}` : "";
        }
      } else {
        tierEl.textContent = `${summary.tier.name} price`;
        amountEl.textContent = formatUsd(summary.singlePrice);
      }
      card.classList.toggle("is-active", state.tickets[type] > 0);
    }
    buildTicketReceipt(summary);
    ticketsTotal.textContent = formatUsd(summary.total);
    const discountText = summary.promo ? `Referral code applied \u2212${formatUsd(summary.orderDiscount)}` : "";
    reviewReceiptLine.textContent = summary.lineText;
    reviewReceiptAmount.textContent = formatUsd(summary.subtotal);
    reviewReceiptNote.textContent = summary.noteText;
    setDiscountLine(reviewReceiptDiscount, discountText);
    reviewTotal.textContent = formatUsd(summary.total);
    paymentReceiptLine.textContent = summary.lineText;
    paymentReceiptAmount.textContent = formatUsd(summary.subtotal);
    paymentReceiptNote.textContent = summary.noteText;
    setDiscountLine(paymentReceiptDiscount, discountText);
    paymentTotal.textContent = formatUsd(summary.total);
    if (promoChanged) {
      playFade([
        reviewReceiptDiscount,
        reviewTotal,
        paymentReceiptDiscount,
        paymentTotal
      ]);
    }
  }

  // js/tickets.js
  function quantityOf(type) {
    return state.tickets[type];
  }
  function participantsIfAdd(type) {
    return state.participants.length + TICKET_TYPES[type].entries;
  }
  function addTicket(type) {
    if (participantsIfAdd(type) > MAX_PARTICIPANTS) return false;
    const entries = TICKET_TYPES[type].entries;
    const pairId = type === "double" ? state.nextPairId++ : null;
    for (let i = 0; i < entries; i++) {
      const participant = createEmptyParticipant();
      participant.ticket_type = type;
      participant.pair_id = pairId;
      state.participants.push(participant);
    }
    state.tickets[type] += 1;
    return true;
  }
  function removeTicket(type) {
    if (quantityOf(type) <= 0) return false;
    if (type === "double") {
      const lastIndex = state.participants.map((p) => p.ticket_type).lastIndexOf("double");
      const pairId = state.participants[lastIndex].pair_id;
      for (let i = state.participants.length - 1; i >= 0; i--) {
        const participant = state.participants[i];
        if (participant.ticket_type === "double" && participant.pair_id === pairId) {
          state.participants.splice(i, 1);
        }
      }
    } else {
      const lastIndex = state.participants.map((p) => p.ticket_type).lastIndexOf("single");
      state.participants.splice(lastIndex, 1);
    }
    state.tickets[type] -= 1;
    return true;
  }
  function changeTicket(type, delta) {
    syncCurrentParticipantFromForm();
    const changed = delta > 0 ? addTicket(type) : removeTicket(type);
    if (!changed) return;
    state.currentParticipantIndex = Math.max(
      0,
      Math.min(state.currentParticipantIndex, state.participants.length - 1)
    );
    updateTicketUI();
    const participant = state.participants[state.currentParticipantIndex];
    if (participant) {
      fillFormFromParticipant(participant);
    }
  }
  function removeTicketAt(index) {
    const participant = state.participants[index];
    if (!participant) return false;
    const type = participant.ticket_type === "double" ? "double" : "single";
    const entries = TICKET_TYPES[type].entries;
    if (state.participants.length <= entries) return false;
    if (type === "double") {
      const pairId = participant.pair_id;
      for (let i = state.participants.length - 1; i >= 0; i--) {
        const other = state.participants[i];
        if (other.ticket_type === "double" && other.pair_id === pairId) {
          state.participants.splice(i, 1);
        }
      }
    } else {
      state.participants.splice(index, 1);
    }
    state.tickets[type] -= 1;
    state.currentParticipantIndex = Math.max(
      0,
      Math.min(state.currentParticipantIndex, state.participants.length - 1)
    );
    return true;
  }
  function updateTicketUI() {
    for (const card of ticketCards) {
      const type = card.dataset.ticketType;
      const qty = card.querySelector(".qty-value");
      const minus = card.querySelector('[data-dir="minus"]');
      const plus = card.querySelector('[data-dir="plus"]');
      qty.textContent = String(quantityOf(type));
      minus.disabled = quantityOf(type) <= 0;
      plus.disabled = participantsIfAdd(type) > MAX_PARTICIPANTS;
    }
    ticketsNext.disabled = state.participants.length === 0;
    updatePriceDisplay();
  }

  // js/review.js
  function addReviewItem(list, label, value, fullWidth = false) {
    const item = document.createElement("div");
    item.className = fullWidth ? "rv-item full" : "rv-item";
    const term = document.createElement("dt");
    term.textContent = label;
    const description = document.createElement("dd");
    description.textContent = value && String(value).trim() ? String(value).trim() : "\u2014";
    item.appendChild(term);
    item.appendChild(description);
    list.appendChild(item);
  }
  function renderReview() {
    const multiple = state.participants.length > 1;
    reviewList.innerHTML = "";
    reviewHelp.textContent = multiple ? "Almost there \u2014 check everyone, accept, then pay." : "Almost there \u2014 check, accept, then pay.";
    state.participants.forEach((participant, index) => {
      const card = document.createElement("article");
      card.className = "review-card";
      const head = document.createElement("div");
      head.className = "review-card-head";
      const title = document.createElement("div");
      title.className = "review-title";
      const idLabel = document.createElement("span");
      idLabel.className = "review-id";
      idLabel.textContent = multiple ? `Participant ${index + 1}` : "Participant";
      const nameLabel = document.createElement("strong");
      nameLabel.className = "review-name";
      nameLabel.textContent = participant.full_name || "\u2014";
      title.appendChild(idLabel);
      if (participant.ticket_type === "double") {
        const tag = document.createElement("span");
        tag.className = "review-tag";
        tag.textContent = TICKET_TYPES.double.short;
        title.appendChild(tag);
      }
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
      const isPair = participant.ticket_type === "double";
      if (multiple && TICKET_TYPES[isPair ? "double" : "single"].entries < state.participants.length) {
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "btn-trash";
        removeButton.dataset.index = String(index);
        const removeLabel = isPair ? `Remove participant ${index + 1} and their pair` : `Remove participant ${index + 1}`;
        removeButton.setAttribute("aria-label", removeLabel);
        removeButton.title = removeLabel;
        removeButton.innerHTML = TRASH_ICON;
        actions.appendChild(removeButton);
      }
      head.appendChild(title);
      head.appendChild(actions);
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
      const emergencyContact = participant.emergency_name || participant.emergency_phone ? `${participant.emergency_name}${participant.emergency_phone ? ` (${participant.emergency_phone})` : ""}` : "";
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
    if (!removeTicketAt(index)) return;
    updateTicketUI();
    fillFormFromParticipant(state.participants[state.currentParticipantIndex]);
    renderReview();
  }

  // js/size.js
  function rangeText([min, max], unit) {
    return `${min}\u2013${max} ${unit}`;
  }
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
  function initSizeChart() {
    buildRows();
    shirtOptions.addEventListener("click", refreshRows);
    refreshRows();
  }

  // js/navigation.js
  function updateParticipantNextState() {
    const participant = state.participants[state.currentParticipantIndex];
    participantNext.disabled = state.currentSubstep === 0 && (!participant || participant.full_name === "");
  }
  function renderParticipantStep() {
    const total = state.participants.length;
    const participant = state.participants[state.currentParticipantIndex];
    const ticketLabel = participant && participant.ticket_type === "double" ? " \xB7 Double Race Ticket" : "";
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
  function updateStepper() {
    const activeStep = SCREEN_STEPS[state.currentScreen];
    railFill.style.width = `${(activeStep - 1) / 3 * 100}%`;
    stepperItems.forEach((item) => {
      const stepNumber = Number(item.dataset.topStep);
      const screenKey = STEP_SCREENS[stepNumber];
      const button = item.querySelector(".stepper-btn");
      const isActive = stepNumber === activeStep;
      item.classList.toggle("is-active", isActive);
      item.classList.toggle("is-done", state.visited[screenKey] && stepNumber < activeStep);
      button.disabled = isActive || !state.visited[screenKey];
      button.classList.toggle("is-locked", !state.visited[screenKey]);
      if (isActive) {
        button.setAttribute("aria-current", "step");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  }
  function showScreen(name) {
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

  // js/app.js
  dobInput.setAttribute("min", "1900-01-01");
  dobInput.setAttribute("max", todayString);
  if (typeof dobInput.showPicker === "function") {
    dobInput.addEventListener("click", () => dobInput.showPicker());
  }
  document.querySelectorAll(".req").forEach((mark) => {
    mark.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "sr-only";
    label.textContent = " (required)";
    mark.insertAdjacentElement("afterend", label);
  });
  document.querySelectorAll(".error-msg").forEach((el) => {
    el.setAttribute("aria-live", "polite");
  });
  document.querySelectorAll(".brand-wordmark, .brand-footer img").forEach((image) => {
    const hide = () => image.classList.add("is-missing");
    if (image.complete && image.naturalWidth === 0) {
      hide();
    } else {
      image.addEventListener("error", hide);
    }
  });
  var brandHeader = document.getElementById("brand-header");
  if (brandHeader && window.matchMedia("(hover: hover)").matches) {
    brandHeader.addEventListener(
      "pointermove",
      (event) => {
        const rect = brandHeader.getBoundingClientRect();
        brandHeader.style.setProperty("--mx", `${(event.clientX - rect.left) / rect.width * 100}%`);
        brandHeader.style.setProperty("--my", `${(event.clientY - rect.top) / rect.height * 100}%`);
      },
      { passive: true }
    );
    brandHeader.addEventListener("pointerleave", () => {
      brandHeader.style.removeProperty("--mx");
      brandHeader.style.removeProperty("--my");
    });
  }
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
  document.addEventListener("click", (event) => {
    if (!nationalityCombo.contains(event.target)) {
      closeNationalityMenu();
    }
  });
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
  first10kCheckbox.addEventListener("change", () => {
    evaluateCategory();
    syncCurrentParticipantFromForm();
  });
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
  secInput.addEventListener("blur", () => {
    if (secInput.value.length === 1) {
      secInput.value = secInput.value.padStart(2, "0");
      evaluateCategory();
    }
    syncCurrentParticipantFromForm();
  });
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
  ticketCards.forEach((card) => {
    const type = card.dataset.ticketType;
    card.querySelector('[data-dir="minus"]').addEventListener("click", () => changeTicket(type, -1));
    card.querySelector('[data-dir="plus"]').addEventListener("click", () => changeTicket(type, 1));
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
  participantNext.addEventListener("click", () => {
    if (!validateSubstep(state.currentSubstep)) {
      focusFirstInvalid(substeps[state.currentSubstep]);
      return;
    }
    syncCurrentParticipantFromForm();
    if (state.currentSubstep < 3) {
      state.currentSubstep += 1;
      clearErrors(participantsScreen);
      renderParticipantStep();
      return;
    }
    if (state.editingFromReview) {
      state.editingFromReview = false;
      state.visited.review = true;
      showScreen("review");
      return;
    }
    if (state.currentParticipantIndex < state.participants.length - 1) {
      state.currentParticipantIndex += 1;
      state.currentSubstep = 0;
      fillFormFromParticipant(state.participants[state.currentParticipantIndex]);
      renderParticipantStep();
      return;
    }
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
})();
