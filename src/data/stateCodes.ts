export type StateCodeStatus = 'current' | 'legacy' | 'roc_split';

export interface StateCodeInfo {
  code: string;
  state: string;
  roc: string;
  status: StateCodeStatus;
  note?: string;
  replacedBy?: string;
  /** Earliest year this split code came into standard MCA issuance, if known */
  introducedYear?: number;
}

export const STATE_CODES: Record<string, StateCodeInfo> = {
  AN: {
    code: 'AN',
    state: 'Andaman and Nicobar Islands',
    roc: 'RoC Kolkata (UT jurisdiction)',
    status: 'current',
  },
  AP: {
    code: 'AP',
    state: 'Andhra Pradesh',
    roc: 'RoC Vijayawada',
    status: 'current',
  },
  AR: {
    code: 'AR',
    state: 'Arunachal Pradesh',
    roc: 'RoC Guwahati',
    status: 'current',
  },
  AS: {
    code: 'AS',
    state: 'Assam',
    roc: 'RoC Guwahati',
    status: 'current',
  },
  BR: {
    code: 'BR',
    state: 'Bihar',
    roc: 'RoC Patna',
    status: 'current',
  },
  CH: {
    code: 'CH',
    state: 'Chandigarh',
    roc: 'RoC Chandigarh',
    status: 'current',
  },
  CT: {
    code: 'CT',
    state: 'Chhattisgarh',
    roc: 'RoC Bilaspur',
    status: 'current',
  },
  CG: {
    code: 'CG',
    state: 'Chhattisgarh',
    roc: 'RoC Bilaspur',
    status: 'legacy',
    replacedBy: 'CT',
    note: 'Alternate or legacy Chhattisgarh code. MCA CINs commonly use CT.',
  },
  DD: {
    code: 'DD',
    state: 'Daman and Diu',
    roc: 'RoC Ahmedabad (UT merged 2020)',
    status: 'current',
    note: 'Merged with Dadra and Nagar Haveli in 2020; legacy jurisdiction code remains in CINs.',
  },
  DL: {
    code: 'DL',
    state: 'Delhi',
    roc: 'RoC Delhi I and II',
    status: 'current',
    note: 'Split operationally into RoC Delhi I and Delhi II from Feb 2026; CINs retain DL.',
  },
  DN: {
    code: 'DN',
    state: 'Dadra and Nagar Haveli',
    roc: 'RoC Ahmedabad (UT merged 2020)',
    status: 'current',
    note: 'Merged with Daman and Diu in 2020; legacy jurisdiction code remains in CINs.',
  },
  GA: {
    code: 'GA',
    state: 'Goa',
    roc: 'RoC Goa',
    status: 'current',
  },
  GJ: {
    code: 'GJ',
    state: 'Gujarat',
    roc: 'RoC Ahmedabad',
    status: 'current',
  },
  HP: {
    code: 'HP',
    state: 'Himachal Pradesh',
    roc: 'RoC Himachal Pradesh (Chandigarh)',
    status: 'current',
  },
  HR: {
    code: 'HR',
    state: 'Haryana',
    roc: 'RoC Haryana (Chandigarh)',
    status: 'current',
  },
  JH: {
    code: 'JH',
    state: 'Jharkhand',
    roc: 'RoC Ranchi',
    status: 'current',
  },
  JK: {
    code: 'JK',
    state: 'Jammu and Kashmir',
    roc: 'RoC Jammu and Srinagar',
    status: 'current',
  },
  KA: {
    code: 'KA',
    state: 'Karnataka',
    roc: 'RoC Bengaluru',
    status: 'current',
  },
  KL: {
    code: 'KL',
    state: 'Kerala',
    roc: 'RoC Ernakulam',
    status: 'current',
  },
  LA: {
    code: 'LA',
    state: 'Ladakh',
    roc: 'RoC Jammu and Srinagar',
    status: 'current',
    introducedYear: 2019,
    note: 'Union Territory formed in October 2019.',
  },
  LD: {
    code: 'LD',
    state: 'Lakshadweep',
    roc: 'RoC Ernakulam',
    status: 'current',
  },
  MH: {
    code: 'MH',
    state: 'Maharashtra',
    roc: 'RoC Mumbai I',
    status: 'current',
    note: 'Historical default for all of Maharashtra; covers Mumbai I after Feb 2026 RoC split.',
  },
  MR: {
    code: 'MR',
    state: 'Maharashtra',
    roc: 'RoC Mumbai II (Navi Mumbai)',
    status: 'roc_split',
    introducedYear: 2026,
    note: 'Introduced 16 Feb 2026 under MCA S.O. 4850(E) / S.O. 6112(E) for Thane, Raigad, Palghar, and Nashik belt.',
  },
  ME: {
    code: 'ME',
    state: 'Maharashtra',
    roc: 'RoC Nagpur',
    status: 'roc_split',
    introducedYear: 2026,
    note: 'Introduced 16 Feb 2026 under MCA S.O. 4850(E) / S.O. 6112(E) for Vidarbha and Marathwada districts.',
  },
  PN: {
    code: 'PN',
    state: 'Maharashtra',
    roc: 'RoC Pune',
    status: 'roc_split',
    note: 'Regional Maharashtra jurisdiction code for RoC Pune.',
  },
  ML: {
    code: 'ML',
    state: 'Meghalaya',
    roc: 'RoC Shillong (Guwahati)',
    status: 'current',
  },
  MN: {
    code: 'MN',
    state: 'Manipur',
    roc: 'RoC Guwahati',
    status: 'current',
  },
  MP: {
    code: 'MP',
    state: 'Madhya Pradesh',
    roc: 'RoC Gwalior',
    status: 'current',
  },
  MZ: {
    code: 'MZ',
    state: 'Mizoram',
    roc: 'RoC Guwahati',
    status: 'current',
  },
  NL: {
    code: 'NL',
    state: 'Nagaland',
    roc: 'RoC Guwahati',
    status: 'current',
  },
  OD: {
    code: 'OD',
    state: 'Odisha',
    roc: 'RoC Cuttack',
    status: 'current',
  },
  OR: {
    code: 'OR',
    state: 'Odisha',
    roc: 'RoC Cuttack',
    status: 'legacy',
    replacedBy: 'OD',
    note: 'Legacy Orissa code used in older CINs; newer registrations use OD.',
  },
  PB: {
    code: 'PB',
    state: 'Punjab',
    roc: 'RoC Chandigarh',
    status: 'current',
  },
  PY: {
    code: 'PY',
    state: 'Puducherry',
    roc: 'RoC Puducherry',
    status: 'current',
  },
  RJ: {
    code: 'RJ',
    state: 'Rajasthan',
    roc: 'RoC Jaipur',
    status: 'current',
  },
  SK: {
    code: 'SK',
    state: 'Sikkim',
    roc: 'RoC Gangtok / Kolkata',
    status: 'current',
  },
  TN: {
    code: 'TN',
    state: 'Tamil Nadu',
    roc: 'RoC Chennai',
    status: 'current',
  },
  TZ: {
    code: 'TZ',
    state: 'Tamil Nadu',
    roc: 'RoC Coimbatore',
    status: 'roc_split',
    note: 'Regional or alternate Tamil Nadu jurisdiction code associated with RoC Coimbatore.',
  },
  TS: {
    code: 'TS',
    state: 'Telangana',
    roc: 'RoC Hyderabad',
    status: 'current',
    introducedYear: 2014,
  },
  TG: {
    code: 'TG',
    state: 'Telangana',
    roc: 'RoC Hyderabad',
    status: 'legacy',
    replacedBy: 'TS',
    introducedYear: 2014,
    note: 'Earlier Telangana code assigned after state bifurcation; current standard is TS.',
  },
  TR: {
    code: 'TR',
    state: 'Tripura',
    roc: 'RoC Guwahati',
    status: 'current',
  },
  UP: {
    code: 'UP',
    state: 'Uttar Pradesh',
    roc: 'RoC Kanpur and RoC Noida',
    status: 'current',
    note: 'Covers both Kanpur (UP I) and Noida (UP II); CINs retain UP.',
  },
  UT: {
    code: 'UT',
    state: 'Uttarakhand',
    roc: 'RoC Uttarakhand (Dehradun)',
    status: 'current',
  },
  UR: {
    code: 'UR',
    state: 'Uttarakhand',
    roc: 'RoC Uttarakhand (Dehradun)',
    status: 'legacy',
    replacedBy: 'UT',
    note: 'Legacy Uttarakhand code used before standardization to UT.',
  },
  UA: {
    code: 'UA',
    state: 'Uttarakhand',
    roc: 'RoC Uttarakhand (Dehradun)',
    status: 'legacy',
    replacedBy: 'UT',
    note: 'Historical Uttaranchal code used in older CINs; replaced by UT.',
  },
  WB: {
    code: 'WB',
    state: 'West Bengal',
    roc: 'RoC Kolkata I and II',
    status: 'current',
  },
};

export const COMMON_INVALID_STATE_HINTS: Record<string, string> = {
  NO: 'Noida (RoC Uttar Pradesh II) uses UP, not NO.',
  ND: 'New Delhi uses DL, not ND.',
  BL: 'Bengaluru uses KA, not BL.',
  MU: 'Mumbai uses MH (or MR for Mumbai II from Feb 2026), not MU.',
  BM: 'Mumbai uses MH, not BM.',
  HY: 'Hyderabad uses TS (or legacy TG), not HY.',
  CN: 'Chennai uses TN, not CN.',
  CC: 'Kolkata uses WB, not CC.',
  KO: 'Kolkata uses WB, not KO.',
  PU: 'Pune uses PN or MH, not PU.',
  UK: 'Uttarakhand uses UT (or legacy UR/UA), not UK.',
  PO: 'Puducherry uses PY, not PO.',
  IN: 'IN is a country code, not an MCA state code.',
};

export const STATE_CODE_LIST = Object.values(STATE_CODES).sort((a, b) =>
  a.state.localeCompare(b.state) || a.code.localeCompare(b.code)
);
