import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Register() {

  // Form state to store user input
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  // Error message state
  const [err, setErr] = useState("");

  // Used for redirecting after registration
  const navigate = useNavigate();

  // Update form state whenever user types
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Handle form submission
  const submit = async (e) => {
    e.preventDefault(); // prevent page reload
    setErr("");         // clear old errors

    try {
      // Send POST request to backend → /auth/register
      await api.post("/auth/register", form);

      // After successful registration → redirect to login page
      navigate("/login");

    } catch (error) {
      // Show error message (backend or default)
      setErr(error.response?.data?.msg || error.message || "Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">

      {/* Page title */}
      <h2 className="text-2xl font-bold mb-4">Register</h2>

      {/* Show error message */}
      {err && (
        <div className="bg-red-100 text-red-700 p-2 mb-3 rounded">
          {err}
        </div>
      )}

      {/* Registration form */}
      <form onSubmit={submit} className="space-y-3">

        {/* Name field */}
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full name"
          className="w-full p-2 border rounded"
        />

        {/* Email field */}
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-2 border rounded"
        />

        {/* Password field */}
        <input
          name="password"
          value={form.password}
          onChange={handleChange}
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded"
        />

        {/* Submit button */}
        <button className="w-full bg-green-600 text-white py-2 rounded">
          Register
        </button>
      </form>

      {/* Link to login */}
      <p className="mt-3 text-sm">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600">
          Login
        </Link>
      </p>
    </div>
  );
}
