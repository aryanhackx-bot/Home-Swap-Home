// City catalog for onboarding: Tier 1 cities get a monoline landmark icon, others are a searchable list.
// Icons share one 48x48 grid, 1.8 stroke, round caps, drawn in currentColor.

const svg = (body) => `<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

export const TIER1_CITIES = [
  {
    name: 'Mumbai', // Gateway of India
    icon: svg('<path d="M8 40h32"/><path d="M11 40V20h26v20"/><path d="M19 40v-9a5 5 0 0 1 10 0v9"/><path d="M11 20l2-4h22l2 4"/><path d="M13 16v-3M18 16v-4M24 16v-6M30 16v-4M35 16v-3"/><path d="M11 27h5M32 27h5"/>')
  },
  {
    name: 'Delhi NCR', // India Gate
    icon: svg('<path d="M8 40h32"/><path d="M13 40V14h22v26"/><path d="M19 40V27a5 5 0 0 1 10 0v13"/><path d="M11 14h26"/><path d="M15 14V9h18v5"/><path d="M20 9V6h8v3"/>')
  },
  {
    name: 'Bangalore', // Vidhana Soudha dome
    icon: svg('<path d="M6 40h36"/><path d="M9 40V26h30v14"/><path d="M14 40v-8M19 40v-8M24 40v-8M29 40v-8M34 40v-8"/><path d="M16 26v-3h16v3"/><path d="M18 23a6 6 0 0 1 12 0"/><path d="M24 17v-4"/><circle cx="24" cy="12" r="1"/>')
  },
  {
    name: 'Hyderabad', // Charminar
    icon: svg('<path d="M8 40h32"/><path d="M12 40V12M36 40V12"/><path d="M10 12h4M34 12h4"/><path d="M11 8l1-2 1 2M35 8l1-2 1 2"/><path d="M12 22h24"/><path d="M18 40v-8a6 6 0 0 1 12 0v8"/><path d="M16 22v-4h16v4"/><path d="M21 18a3 3 0 0 1 6 0"/>')
  },
  {
    name: 'Chennai', // Temple gopuram
    icon: svg('<path d="M8 40h32"/><path d="M13 40l3-24h16l3 24"/><path d="M14.5 32h19M15.5 24h17"/><path d="M16 16l2-6h12l2 6"/><path d="M21 10V7h6v3"/><path d="M21 40v-5h6v5"/>')
  },
  {
    name: 'Kolkata', // Howrah Bridge
    icon: svg('<path d="M4 34h40"/><path d="M10 34V14M38 34V14"/><path d="M8 14h4M36 14h4"/><path d="M10 16c6 10 22 10 28 0"/><path d="M16 22v12M24 25v9M32 22v12"/><path d="M4 40c3-2 6-2 9 0s6 2 9 0 6-2 9 0 6 2 9 0"/>')
  },
  {
    name: 'Pune', // Shaniwar Wada gate
    icon: svg('<path d="M6 40h36"/><path d="M8 40V22h32v18"/><path d="M8 22l2-3h28l2 3"/><path d="M10 19v-2M15 19v-2M20 19v-2M28 19v-2M33 19v-2M38 19v-2"/><path d="M18 40V30a6 6 0 0 1 12 0v10"/><path d="M12 27h2M34 27h2"/>')
  },
  {
    name: 'Ahmedabad', // Sidi Saiyyed jali window
    icon: svg('<path d="M10 40V20a14 14 0 0 1 28 0v20z"/><path d="M24 40V24"/><path d="M24 30c-4-2-7-6-8-11M24 30c4-2 7-6 8-11"/><path d="M24 24c-3-2-4-5-4-8M24 24c3-2 4-5 4-8"/><path d="M6 40h36"/>')
  }
];

export const OTHER_CITIES = [
  'Agra', 'Bhopal', 'Bhubaneswar', 'Chandigarh', 'Coimbatore', 'Dehradun', 'Goa', 'Guwahati', 'Indore', 'Jaipur',
  'Kochi', 'Lucknow', 'Ludhiana', 'Madurai', 'Mangaluru', 'Mysuru', 'Nagpur', 'Nashik', 'Patna', 'Raipur',
  'Ranchi', 'Surat', 'Thiruvananthapuram', 'Vadodara', 'Varanasi', 'Vijayawada', 'Visakhapatnam'
];
