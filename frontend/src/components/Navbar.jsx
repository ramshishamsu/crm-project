import React from "react";
import { Link, useNavigate } from "react-router-dom";

// ----------------------------------------
// NAVBAR COMPONENT
// ----------------------------------------
export default function Navbar() {
  const navigate = useNavigate();

  // Get token and user details from localStorage
  const token = localStorage.getItem("token");
  const name = localStorage.getItem("user_name");

  // Logout function → remove user data and redirect to login page
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user_name");
    localStorage.removeItem("user_email");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-300 shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">

        {/* Left side links */}
        <div className="flex items-center space-x-4">
          {/* Brand / Dashboard Link */}
          <Link to="/dashboard" className="text-xl font-bold text-blue-600">CRM</Link>

          {/* Customers page link */}
          <Link to="/customers" className="text-medium font-semibold text-gray-800">
            Customers
          </Link>
        </div>

        {/* Right side (login/logout/user section) */}
        <div>
          {token ? (
            // If logged in → show username + logout button
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-900">Hi, {name || "User"}</span>

              {/* Logout button */}
              <button
                onClick={logout}
                className="bg-red-500 text-white px-3 py-1 rounded text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            // If NOT logged in → show Login + Register buttons
            <div className="space-x-2">
              <Link to="/login" className="text-medium font-semibold text-green-800">
                Login
              </Link>
              <Link to="/register" className="text-medium text-blue-800 font-medium">
                Register
              </Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}
