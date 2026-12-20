const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const request = async (path, options = {}) => {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
};

export const getProjects = () => request("/projects");
export const sendMessage = (body) => request("/contact", { method: "POST", body: JSON.stringify(body) });
export const trackVisit = () =>
  request("/visit", {
    method: "POST",
    body: JSON.stringify({ path: window.location.pathname, referrer: document.referrer }),
  }).catch(() => {});
export const countProjectClick = (id) => request(`/projects/${id}/view`, { method: "POST" }).catch(() => {});

// ---- admin (needs your ADMIN_KEY) ----
export const adminApi = (path, key, method = "GET", body) =>
  request(path, {
    method,
    headers: { "Content-Type": "application/json", "x-admin-key": key },
    body: body ? JSON.stringify(body) : undefined,
  });
