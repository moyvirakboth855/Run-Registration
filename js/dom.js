// ======================================================================
// DOM elements (looked up once when the module loads and reused).
// Module scripts are deferred, so the HTML is already parsed here.
// ======================================================================

export const form = document.getElementById("fuel10-registration-form");
export const screens = Array.from(document.querySelectorAll(".screen"));
export const stepperItems = Array.from(document.querySelectorAll(".stepper-item"));
export const railFill = document.getElementById("stepper-rail-fill");

export const participantsScreen = document.querySelector('.screen[data-screen="participants"]');
export const substeps = Array.from(document.querySelectorAll(".substep"));
export const subSegs = Array.from(document.querySelectorAll(".sub-seg"));

// Tickets screen
export const ticketMinus = document.getElementById("ticket-minus");
export const ticketPlus = document.getElementById("ticket-plus");
export const ticketCountEl = document.getElementById("ticket-count");
export const ticketsNext = document.getElementById("tickets-next");
export const promoInput = document.getElementById("promo-input");
export const promoApply = document.getElementById("promo-apply");

// Price / receipt elements
export const ticketTierName = document.getElementById("ticket-tier-name");
export const ticketPrice = document.getElementById("ticket-price");
export const ticketsReceiptLine = document.getElementById("tickets-receipt-line");
export const ticketsTotal = document.getElementById("tickets-total");

export const reviewReceiptLine = document.getElementById("review-receipt-line");
export const reviewReceiptAmount = document.getElementById("review-receipt-amount");
export const reviewReceiptNote = document.getElementById("review-receipt-note");
export const reviewReceiptDiscount = document.getElementById("review-receipt-discount");
export const reviewTotal = document.getElementById("review-total");

export const paymentReceiptLine = document.getElementById("payment-receipt-line");
export const paymentReceiptAmount = document.getElementById("payment-receipt-amount");
export const paymentReceiptNote = document.getElementById("payment-receipt-note");
export const paymentReceiptDiscount = document.getElementById("payment-receipt-discount");
export const paymentTotal = document.getElementById("payment-total");

// Participant screen navigation
export const participantCounter = document.getElementById("participant-counter");
export const participantTitle = document.getElementById("participant-step-title");
export const participantBack = document.getElementById("participant-back");
export const participantNext = document.getElementById("participant-next");

// Review and payment screen navigation
export const reviewList = document.getElementById("review-list");
export const reviewHelp = document.getElementById("review-help");
export const reviewBack = document.getElementById("review-back");
export const reviewContinue = document.getElementById("review-continue");
export const paymentBack = document.getElementById("payment-back");
export const serializedFields = document.getElementById("serialized-fields");

// Form inputs
export const fullNameInput = document.getElementById("full_name");
export const emailInput = document.getElementById("email");
export const emailCheckBox = document.getElementById("email-check-box");
export const emailCheckText = document.getElementById("email-check-text");
export const dobInput = document.getElementById("dob");
export const phoneInput = document.getElementById("phone");
export const emergencyPhoneInput = document.getElementById("emergency_phone");
export const emergencyNameInput = document.getElementById("emergency_name");
export const medicalNotesInput = document.getElementById("medical_notes");
export const teamInput = document.getElementById("team");

export const genderHiddenInput = document.getElementById("gender");
export const shirtHiddenInput = document.getElementById("shirt_size");
export const waiverCheckbox = document.getElementById("waiver_agreed");

export const nationalityCombo = document.getElementById("nationality-combo");
export const nationalityInput = document.getElementById("nationality");
export const nationalityToggle = document.getElementById("nationality-toggle");
export const nationalityMenu = document.getElementById("nationality-menu");

export const first10kCheckbox = document.getElementById("first_10k");
export const timeInputWrapper = document.getElementById("time-input-wrapper");
export const minInput = document.getElementById("time_min");
export const secInput = document.getElementById("time_sec");
export const hiddenTimeInput = document.getElementById("best_10k_time");
export const categoryInput = document.getElementById("race_category");
export const categoryWrapper = document.getElementById("category-result-wrapper");
export const categoryDisplay = document.getElementById("category-display");
export const categoryValue = document.getElementById("category-value");
