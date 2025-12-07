import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Login() {

  // State to store form input values
  const [form, setForm] = useState({ email: "", password: "" });

  // State to store any error message
  const [err, setErr] = useState("");

  // Navigation hook to redirect after login
  const navigate = useNavigate();

  // Update form state when user types
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Handle form submit
  const submit = async (e) => {
    e.preventDefault();     // prevent page reload
    setErr("");             // clear previous errors

    try {
      // Send POST request to backend → /auth/login
      const res = await api.post("/auth/login", form);

      // Save received token & user details to localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user_name", res.data.user?.name || "");
      localStorage.setItem("user_email", res.data.user?.email || "");

      // Redirect user to dashboard after successful login
      navigate("/dashboard");
    } catch (error) {
      // Display backend error message or default
      setErr(error.response?.data?.msg || error.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      
      {/* Page Title */}
      <h2 className="text-2xl font-bold mb-4">Login</h2>

      {/* Show error message if login fails */}
      {err && (
        <div className="bg-red-100 text-red-700 p-2 mb-3 rounded">
          {err}
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={submit} className="space-y-3">
        
        {/* Email Input */}
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-2 border rounded"
        />

        {/* Password Input */}
        <input
          name="password"
          value={form.password}
          onChange={handleChange}
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded"
        />

        {/* Login Button */}
        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Login
        </button>
      </form>

      {/* Register Link */}
      <p className="mt-3 text-sm">
        Don't have an account?{" "}
        <Link to="/register" className="text-blue-600">
          Register
        </Link>
      </p>

    </div>
  );
}

