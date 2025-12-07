import React, { useEffect, useState } from "react";
import api from "../api"; // Axios instance with auth headers
import { useNavigate, useParams } from "react-router-dom";

export default function AddEditCustomer() {
  // Form state for customer fields
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });

  // Error message state
  const [err, setErr] = useState("");

  const navigate = useNavigate();
  const params = useParams();

  // If URL has :id → it's edit mode
  const isEdit = Boolean(params.id);

  // ----------------------------------------
  // LOAD CUSTOMER DATA IF IN EDIT MODE
  // ----------------------------------------
  useEffect(() => {
    if (isEdit) {
      api
        .get(`/customers/${params.id}`)
        .then((res) => setForm(res.data))          // Fill form with existing data
        .catch((err) => console.error(err));
    }
  }, [isEdit, params.id]);

  // Update form values on input change
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ----------------------------------------
  // FORM SUBMIT: Add or Update customer
  // ----------------------------------------
  const submit = async (e) => {
    e.preventDefault();
    setErr("");

    // Simple validation
    if (!form.name) return setErr("Name is required");

    try {
      if (isEdit) {
        // Update customer
        await api.put(`/customers/${params.id}`, form);
      } else {
        // Create new customer
        await api.post("/customers", form);
      }

      // After save → go back to customers list
      navigate("/customers");
    } catch (error) {
      // Show backend validation or error message
      setErr(error.response?.data?.msg || "Save failed");
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      {/* Heading */}
      <h2 className="text-2xl font-bold mb-4">
        {isEdit ? "Edit" : "Add"} Customer
      </h2>

      {/* Error Message */}
      {err && (
        <div className="bg-red-100 text-red-700 p-2 mb-3 rounded">
          {err}
        </div>
      )}

      {/* FORM */}
      <form onSubmit={submit} className="space-y-3">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full p-2 border rounded"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-2 border rounded"
        />

        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full p-2 border rounded"
        />

        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Address"
          className="w-full p-2 border rounded"
        />

        {/* Buttons */}
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            {isEdit ? "Update" : "Add"}
          </button>

          {/* Cancel → Go back to list */}
          <button
            type="button"
            onClick={() => navigate("/customers")}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
