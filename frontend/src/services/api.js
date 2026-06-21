// Base API client. All service files (carService, bookingService, etc.)
// go through this so the base URL, headers, and error handling are
// configured in exactly one place.

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost/premium-car-dealer/backend";

/**
 * Performs a fetch request against the PHP backend and normalizes
 * the response into { success, message, data } or throws on network error.
 *
 * @param {string} endpoint - e.g. "/api/cars.php"
 * @param {RequestInit} options
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const config = {
    headers: {
      // Only set JSON content-type when not sending FormData (file uploads)
      ...(options.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...options.headers,
    },
    credentials: "include", // send the PHP session cookie for admin auth
    ...options,
  };

  let response;
  try {
    response = await fetch(url, config);
  } catch (networkError) {
    throw new Error(
      `Network error while reaching ${endpoint}: ${networkError.message}`
    );
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`Invalid JSON response from ${endpoint}`);
  }

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || `Request to ${endpoint} failed`);
  }

  return payload;
}

export const api = {
  get: (endpoint) => request(endpoint, { method: "GET" }),
  post: (endpoint, body) =>
    request(endpoint, {
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  put: (endpoint, body) =>
    request(endpoint, { method: "PUT", body: JSON.stringify(body) }),
  delete: (endpoint) => request(endpoint, { method: "DELETE" }),
};

export default api;
