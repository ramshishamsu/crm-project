import React, { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  // count = total number of customers
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Fetch number of customers from backend API
    const fetchCount = async () => {
      try {
        // GET /customers → returns array of customers
        const res = await api.get("/customers");

        // res.data will be an array → total = length
        setCount(res.data.length || 0);
      } catch (err) {
        // Errors ignored → ProtectedRoute will redirect if token missing
      }
    };

    fetchCount();
  }, []); // Run only on page load

  return (
    <div>
      {/* Dashboard Cards Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Total Customers Card */}
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-sm text-gray-500">Total Customers</h3>

          {/* Count displayed in big bold text */}
          <p className="text-3xl font-bold">{count}</p>

          {/* Link to Customers page */}
          <Link
            to="/customers"
            className="text-sm text-blue-600 mt-2 inline-block"
          >
            View customers
          </Link>
        </div>

        {/* Quick Actions Card */}
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-sm text-gray-500">Quick Actions</h3>

          {/* Button to add a new customer */}
          <Link
            to="/customers/add"
            className="block mt-2 bg-blue-600 text-white py-2 px-3 rounded w-max"
          >
            Add customer
          </Link>
        </div>

      </div>
    </div>
  );
}
