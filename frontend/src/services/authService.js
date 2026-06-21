import api from "./api";

// Admin authentication service.
// Backed by backend/api/login.php and backend/api/logout.php.
// Session-based auth via PHP session cookie (see backend/helpers/auth.php).

const ADMIN_SESSION_KEY = "pcd_admin_session";

export async function login(email, password) {
  const { data } = await api.post("/api/login.php", { email, password });
  if (data?.token) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, data.token);
  }
  return data;
}

export async function logout() {
  await api.post("/api/logout.php", {});
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

export function isAuthenticated() {
  return Boolean(sessionStorage.getItem(ADMIN_SESSION_KEY));
}

export function getSessionToken() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY);
}
