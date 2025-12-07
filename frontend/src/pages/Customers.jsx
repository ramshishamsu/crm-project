import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Customers() {

  // customers → list of all customers from backend
  // loading → shows loader until API response comes
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all customers from API when component loads
  const fetchCustomers = async () => {
    try {
      // GET /customers (protected route)
      const res = await api.get("/customers");
      // store the response (array of customers)
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      // remove loading state
      setLoading(false);
    }
  };

  // Run fetchCustomers() only once when component mounts
  useEffect(() => {
    fetchCustomers();
  }, []);

  // Delete customer by ID
  const handleDelete = async (id) => {
    // ask confirmation before deleting
    if (!confirm("Delete this customer?")) return;

    try {
      // DELETE /customers/:id
      await api.delete(`/customers/${id}`);

      // update UI by removing deleted customer from state
      setCustomers(customers.filter(c => c._id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  // If loading is true → show basic loader
  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {/* Page title + Add Customer Button */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Customers</h2>

        {/* Link to Add Customer form */}
        <Link
          to="/customers/add"
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Add Customer
        </Link>
      </div>

      {/* If no customers found */}
      {customers.length === 0 ? (
        <div className="bg-white p-4 rounded shadow">
          No customers yet.
        </div>
      ) : (
        // Loop through all customers and show cards
        <div className="grid gap-4">
          {customers.map(c => (
            <div
              key={c._id}
              className="bg-white p-4 rounded shadow flex justify-between items-start"
            >
              {/* customer details */}
              <div>
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-gray-600">{c.email}</p>
                <p className="text-sm text-gray-600">{c.phone}</p>
                <p className="text-sm text-gray-500">{c.address}</p>
              </div>

              {/* Edit + Delete buttons */}
              <div className="flex flex-col gap-2">
                {/* Edit customer */}
                <Link
                  to={`/customers/edit/${c._id}`}
                  className="text-sm bg-yellow-400 text-black px-3 py-1 rounded"
                >
                  Edit
                </Link>

                {/* Delete customer */}
                <button
                  onClick={() => handleDelete(c._id)}
                  className="text-sm bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
