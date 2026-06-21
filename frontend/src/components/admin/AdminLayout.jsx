import React from "react";
import { Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { isAuthenticated } from "../../services/authService";

/**
 * Shared shell for all /admin/* pages (except Login). Redirects to
 * login if no active session, and renders the Sidebar + content area.
 */
export default function AdminLayout({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-midnight">
      <Sidebar />
      <main className="flex-1 p-6 sm:p-10">{children}</main>
    </div>
  );
}
