const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8002";

async function request(path, options = {}) {
  const token = localStorage.getItem("quicklink_token");

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json() : null;

  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  shorten: (url) =>
    request("/url", { method: "POST", body: JSON.stringify({ url }) }),
  listUrls: () => request("/url"),
  deleteUrl: (shortId) => request(`/url/${shortId}`, { method: "DELETE" }),
  analytics: (shortId) => request(`/url/analytics/${shortId}`),
  signup: (payload) =>
    request("/user/signup", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) =>
    request("/user/login", { method: "POST", body: JSON.stringify(payload) }),
};
