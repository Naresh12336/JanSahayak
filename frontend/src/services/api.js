
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Accept: "application/json",
      ...options.headers,
    },
    ...options,
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    const message =
      data?.error?.message || `Request failed with status ${response.status}`;

    const error = new Error(message);
    error.status = response.status;
    error.code = data?.error?.code || "api_error";

    throw error;
  }

  return data;
}

export function fetchHealth() {
  return requestJson("/health");
}

export function fetchApiInfo() {
  return requestJson("/api/v1/");
}

export function fetchServices() {
  return requestJson("/api/v1/services");
}

export function fetchServiceBySlug(slug) {
  return requestJson(`/api/v1/services/${encodeURIComponent(slug)}`);
}

export async function fetchLanguages() {
  const data = await requestJson("/api/v1/languages");

  if (!Array.isArray(data?.languages)) {
    throw new Error("Invalid language catalogue response");
  }

  return data.languages;
}

export { API_BASE_URL };
