import React from "react";
import { Navigate, Outlet } from "react-router-dom";

/**
 * ProtectedRoute Component
 * ------------------------
 * This component protects private pages.
 * If the user does NOT have a token:
 *    → redirect them to /login
 * If the user has a valid token:
 *    → allow them to access the nested route using <Outlet />
 */
export default function ProtectedRoute() {
  // Get token from localStorage
  const token = localStorage.getItem("token");

  // If no token → block access and redirect to login page
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If token exists → show the protected component
  return <Outlet />;
}
