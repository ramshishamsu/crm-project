import express from "express";
import { register, login } from "../controllers/authController.js";

const router = express.Router(); // Create a new router instance

// ----------------------------------------
// AUTH ROUTES
// ----------------------------------------

// Register a new user
// POST /auth/register
router.post("/register", register);

// Login an existing user
// POST /auth/login
router.post("/login", login);

// Export the router so it can be used in server.js
export default router;
