/**
 * State-Specific Election Rules - India
 * Source: Election Commission of India (ECI).
 */

export const STATE_RULES = {
  // States
  AP: { name: 'Andhra Pradesh', lokSabhaSeats: 25, vidhanSabhaSeats: 175, onlineRegistration: true },
  AR: { name: 'Arunachal Pradesh', lokSabhaSeats: 2, vidhanSabhaSeats: 60, onlineRegistration: true },
  AS: { name: 'Assam', lokSabhaSeats: 14, vidhanSabhaSeats: 126, onlineRegistration: true },
  BR: { name: 'Bihar', lokSabhaSeats: 40, vidhanSabhaSeats: 243, onlineRegistration: true },
  CG: { name: 'Chhattisgarh', lokSabhaSeats: 11, vidhanSabhaSeats: 90, onlineRegistration: true },
  GA: { name: 'Goa', lokSabhaSeats: 2, vidhanSabhaSeats: 40, onlineRegistration: true },
  GJ: { name: 'Gujarat', lokSabhaSeats: 26, vidhanSabhaSeats: 182, onlineRegistration: true },
  HR: { name: 'Haryana', lokSabhaSeats: 10, vidhanSabhaSeats: 90, onlineRegistration: true },
  HP: { name: 'Himachal Pradesh', lokSabhaSeats: 4, vidhanSabhaSeats: 68, onlineRegistration: true },
  JH: { name: 'Jharkhand', lokSabhaSeats: 14, vidhanSabhaSeats: 81, onlineRegistration: true },
  KA: { name: 'Karnataka', lokSabhaSeats: 28, vidhanSabhaSeats: 224, onlineRegistration: true },
  KL: { name: 'Kerala', lokSabhaSeats: 20, vidhanSabhaSeats: 140, onlineRegistration: true },
  MP: { name: 'Madhya Pradesh', lokSabhaSeats: 29, vidhanSabhaSeats: 230, onlineRegistration: true },
  MH: { name: 'Maharashtra', lokSabhaSeats: 48, vidhanSabhaSeats: 288, onlineRegistration: true },
  MN: { name: 'Manipur', lokSabhaSeats: 2, vidhanSabhaSeats: 60, onlineRegistration: true },
  ML: { name: 'Meghalaya', lokSabhaSeats: 2, vidhanSabhaSeats: 60, onlineRegistration: true },
  MZ: { name: 'Mizoram', lokSabhaSeats: 1, vidhanSabhaSeats: 40, onlineRegistration: true },
  NL: { name: 'Nagaland', lokSabhaSeats: 1, vidhanSabhaSeats: 60, onlineRegistration: true },
  OD: { name: 'Odisha', lokSabhaSeats: 21, vidhanSabhaSeats: 147, onlineRegistration: true },
  PB: { name: 'Punjab', lokSabhaSeats: 13, vidhanSabhaSeats: 117, onlineRegistration: true },
  RJ: { name: 'Rajasthan', lokSabhaSeats: 25, vidhanSabhaSeats: 200, onlineRegistration: true },
  SK: { name: 'Sikkim', lokSabhaSeats: 1, vidhanSabhaSeats: 32, onlineRegistration: true },
  TN: { name: 'Tamil Nadu', lokSabhaSeats: 39, vidhanSabhaSeats: 234, onlineRegistration: true },
  TS: { name: 'Telangana', lokSabhaSeats: 17, vidhanSabhaSeats: 119, onlineRegistration: true },
  TR: { name: 'Tripura', lokSabhaSeats: 2, vidhanSabhaSeats: 60, onlineRegistration: true },
  UP: { name: 'Uttar Pradesh', lokSabhaSeats: 80, vidhanSabhaSeats: 403, onlineRegistration: true },
  UK: { name: 'Uttarakhand', lokSabhaSeats: 5, vidhanSabhaSeats: 70, onlineRegistration: true },
  WB: { name: 'West Bengal', lokSabhaSeats: 42, vidhanSabhaSeats: 294, onlineRegistration: true },
  // Union Territories
  AN: { name: 'Andaman and Nicobar Islands', lokSabhaSeats: 1, vidhanSabhaSeats: 0, onlineRegistration: true },
  CH: { name: 'Chandigarh', lokSabhaSeats: 1, vidhanSabhaSeats: 0, onlineRegistration: true },
  DN: { name: 'Dadra and Nagar Haveli and Daman and Diu', lokSabhaSeats: 2, vidhanSabhaSeats: 0, onlineRegistration: true },
  DL: { name: 'Delhi', lokSabhaSeats: 7, vidhanSabhaSeats: 70, onlineRegistration: true },
  JK: { name: 'Jammu and Kashmir', lokSabhaSeats: 5, vidhanSabhaSeats: 90, onlineRegistration: true },
  LA: { name: 'Ladakh', lokSabhaSeats: 1, vidhanSabhaSeats: 0, onlineRegistration: true },
  LD: { name: 'Lakshadweep', lokSabhaSeats: 1, vidhanSabhaSeats: 0, onlineRegistration: true },
  PY: { name: 'Puducherry', lokSabhaSeats: 1, vidhanSabhaSeats: 30, onlineRegistration: true },
};

/** Get state rules with formatted labels. */
export function getStateInfo(stateCode) {
  const state = STATE_RULES[stateCode.toUpperCase()];
  if (!state) return null;
  return {
    ...state,
    stateCode: stateCode.toUpperCase(),
    lokSabhaLabel: `${state.lokSabhaSeats} Lok Sabha Seat${state.lokSabhaSeats > 1 ? 's' : ''}`,
    vidhanSabhaLabel: state.vidhanSabhaSeats > 0 ? `${state.vidhanSabhaSeats} Assembly Seats` : 'No Assembly (UT)',
  };
}

/** Get list of all states for dropdown. */
export function getStateList() {
  return Object.entries(STATE_RULES).map(([code, data]) => ({
    code,
    name: data.name,
  })).sort((a, b) => a.name.localeCompare(b.name));
}
