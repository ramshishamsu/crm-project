// server.js

import express from "express";            // Express framework
import cors from "cors";                  // To allow frontend → backend requests
import dotenv from "dotenv";              // To load environment variables
import connectDB from "./config/db.js";   // MongoDB connection function
import authRoutes from "./routes/authRoutes.js";           // Authentication routes
import customerRoutes from "./routes/customerRoutes.js";   // Customer routes

dotenv.config();   // Load .env variables

connectDB();       // Connect to MongoDB immediately when server starts

const app = express();

// Enable CORS (so frontend can communicate with backend)
app.use(cors());

// Parse incoming JSON bodies
app.use(express.json());

// ----------------------------------------
// SIMPLE TEST ROUTE
// ----------------------------------------
app.get("/", (req, res) => res.send("API running"));

// ----------------------------------------
// ROUTES MOUNTING
// ----------------------------------------

// All auth-related routes → /api/auth/*
app.use("/api/auth", authRoutes);

// All customer-related routes → /api/customers/*
app.use("/api/customers", customerRoutes);

// ----------------------------------------
// START SERVER
// ----------------------------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server started on port ${PORT}`)
);
