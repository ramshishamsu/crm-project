import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import AddEditCustomer from "./pages/AddEditCustomer";

// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <div className="min-h-screen">
      
      {/* Navbar always visible */}
      <Navbar />

      <div className="container mx-auto p-4">

        {/* Define application routes */}
        <Routes>

          {/* Redirect root path "/" to /dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes → require user to be logged in */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/add" element={<AddEditCustomer />} />
            <Route path="/customers/edit/:id" element={<AddEditCustomer />} />
          </Route>

          {/* Catch-all route for unmatched URLs */}
          <Route path="*" element={<div>Page not found</div>} />

        </Routes>
      </div>
    </div>
  );
}
