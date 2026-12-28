// ======================================================================
// Application state: the single source of truth for the wizard.
// Modules read and change `state` instead of keeping their own copies.
// ======================================================================

import { toDateString } from "./helpers.js";

// One participant object per ticket. The form on screen edits the
// participant at `state.currentParticipantIndex`.
export function createEmptyParticipant() {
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

export const state = {
  participants: [createEmptyParticipant()],

  // Which top-level screens the user is allowed to click back to.
  visited: { tickets: true, participants: false, review: false, payment: false },

  currentScreen: "tickets",
  currentParticipantIndex: 0,
  currentSubstep: 0,
  editingFromReview: false,
  promoCode: ""
};

// Today as "YYYY-MM-DD" in the user's local time. Also used to limit DOB.
export const todayString = toDateString(new Date());
