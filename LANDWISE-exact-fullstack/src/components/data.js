// Shared mock data + helpers used by Hero, Dashboard, Search, Simulation, Repository, Portal.
// Replace these with real API calls once the backend is ready.

export const DISTRICTS = [
  { id: 1, name: "Nashik", land_use_pct: 62, agri_to_urban_rate: 4.2, dispute_score: 38, climate_risk: 45, population_density: 420, real: true },
  { id: 2, name: "Pune", land_use_pct: 71, agri_to_urban_rate: 7.8, dispute_score: 55, climate_risk: 33, population_density: 890, real: true },
  { id: 3, name: "Nagpur", land_use_pct: 58, agri_to_urban_rate: 3.1, dispute_score: 61, climate_risk: 52, population_density: 380, real: true },
  { id: 4, name: "Aurangabad", land_use_pct: 49, agri_to_urban_rate: 2.4, dispute_score: 72, climate_risk: 60, population_density: 310, real: false },
  { id: 5, name: "Kolhapur", land_use_pct: 66, agri_to_urban_rate: 5.0, dispute_score: 29, climate_risk: 28, population_density: 470, real: false },
  { id: 6, name: "Solapur", land_use_pct: 53, agri_to_urban_rate: 3.9, dispute_score: 64, climate_risk: 58, population_density: 340, real: false },
  { id: 7, name: "Amravati", land_use_pct: 45, agri_to_urban_rate: 1.9, dispute_score: 47, climate_risk: 65, population_density: 260, real: false },
  { id: 8, name: "Thane", land_use_pct: 78, agri_to_urban_rate: 9.1, dispute_score: 68, climate_risk: 40, population_density: 1120, real: true },
  { id: 9, name: "Satara", land_use_pct: 60, agri_to_urban_rate: 3.5, dispute_score: 22, climate_risk: 31, population_density: 300, real: false },
];

export const METRICS = {
  dispute_score: { label: "Dispute Score", unit: "", max: 100 },
  land_use_pct: { label: "Land Use %", unit: "%", max: 100 },
  agri_to_urban_rate: { label: "Agri→Urban Rate", unit: "%/yr", max: 10 },
  climate_risk: { label: "Climate Risk Index", unit: "", max: 100 },
};

export const SAMPLE_QA = [
  {
    q: "What are the main challenges in ULPIN rollout?",
    a: "Field reports point to three recurring obstacles: inconsistent legacy land records across states, low digitisation of older survey maps, and limited coordination between revenue and registration departments during the linking process.",
    source: "NITI Aayog — Land Records Modernisation Review, p.14",
    real: true,
  },
  {
    q: "How does land fragmentation affect dispute rates?",
    a: "Smaller, subdivided parcels correlate with higher dispute frequency, largely due to unclear inheritance boundaries and outdated survey markers not being re-verified after subdivision.",
    source: "DILRMP Status Report 2024, p.7",
    real: true,
  },
  {
    q: "What role does GIS mapping play in reducing land conflicts?",
    a: "Illustrative response: accurate parcel-level GIS mapping helps resolve boundary ambiguity faster and gives both parties a shared reference during mediation, reducing time-to-resolution in modelled scenarios.",
    source: "Illustrative — based on general GIS literature, not a specific cited report",
    real: false,
  },
];

export const CHALLENGES = [
  { title: "Standardising legacy land record formats across states", tag: "Data" },
  { title: "Low-cost dispute prediction models for rural parcels", tag: "AI/ML" },
  { title: "Citizen-facing transparency tools for land use change", tag: "Policy" },
  { title: "Satellite-based encroachment detection at scale", tag: "GIS" },
];

export const ROLES = ["Researcher", "Policymaker", "Public"];

// Interpolates a colour from green (low) to amber (high) based on value/max.
export function colorForValue(value, max) {
  const pct = Math.min(1, value / max);
  const r = Math.round(31 + pct * (201 - 31));
  const g = Math.round(109 + pct * (122 - 109));
  const b = Math.round(69 + pct * (43 - 69));
  return `rgb(${r},${g},${b})`;
}
