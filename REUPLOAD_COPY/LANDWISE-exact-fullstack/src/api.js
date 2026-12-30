// All calls to the FastAPI backend live here. A deployed backend URL can be
// supplied with VITE_API_BASE_URL without changing the frontend source.
const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

async function parseResponse(res, fallback) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = Array.isArray(data.detail)
      ? data.detail.map((item) => item.msg).join(", ")
      : data.detail;
    throw new Error(detail || fallback);
  }
  return data;
}

// ---------- Auth ----------
export async function loginUser(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return parseResponse(res, "Login failed. Check your email/password.");
}

// ---------- Districts ----------
export async function fetchDistricts() {
  const res = await fetch(`${API_BASE}/districts`);
  return parseResponse(res, "Failed to fetch districts");
}

export async function fetchDistrict(districtId) {
  const res = await fetch(`${API_BASE}/districts/${districtId}`);
  return parseResponse(res, "Failed to fetch district");
}

// ---------- Search / RAG ----------
export async function askQuestion(question) {
  const res = await fetch(`${API_BASE}/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  return parseResponse(res, "Search request failed");
}

// ---------- Simulation ----------
export async function runSimulation(districtId, urbanConversionPct, digitizationLevel) {
  const res = await fetch(`${API_BASE}/simulate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      district_id: districtId,
      urban_conversion_pct: urbanConversionPct,
      digitization_level: digitizationLevel,
    }),
  });
  return parseResponse(res, "Simulation request failed");
}

// ---------- Innovation Portal ----------
export async function fetchChallenges() {
  const res = await fetch(`${API_BASE}/innovation-portal`);
  return parseResponse(res, "Failed to fetch challenges");
}

// ---------- Document upload ----------
export async function uploadDocument(file, token, title = file.name, tags = "") {
  const formData = new FormData();
  formData.append("title", title);
  formData.append("tags", tags);
  formData.append("file", file);
  const res = await fetch(`${API_BASE}/upload-doc`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  return parseResponse(res, "Upload failed");
}
