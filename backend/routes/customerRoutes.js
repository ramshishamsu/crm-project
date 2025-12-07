import express from "express";

import {
  createCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer,
  getCustomerById
} from "../controllers/customerController.js";

import auth from "../middleware/auth.js"; // Middleware to protect routes

const router = express.Router(); // Create a router instance

// ----------------------------------------
// CUSTOMER ROUTES (All protected by auth)
// ----------------------------------------

// Create a new customer
// POST /customers
router.post("/", auth, createCustomer);

// Get all customers created by logged-in user
// GET /customers
router.get("/", auth, getCustomers);

// Get a single customer by ID
// GET /customers/:id
router.get("/:id", auth, getCustomerById);

// Update a customer by ID
// PUT /customers/:id
router.put("/:id", auth, updateCustomer);

// Delete a customer by ID
// DELETE /customers/:id
router.delete("/:id", auth, deleteCustomer);

// Export router to use in server.js
export default router;
