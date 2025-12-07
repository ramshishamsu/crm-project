// config/db.js

// Import mongoose to connect with MongoDB
import mongoose from "mongoose";

// Import dotenv to load environment variables from .env file
import dotenv from "dotenv";
dotenv.config(); // Initialize dotenv

// Function to connect to MongoDB
const connectDB = async () => {
  try {
        // Try connecting to MongoDB using the URI stored in environment variables
     await mongoose.connect(process.env.MONGO_URI);
       // If connection is successful
     console.log("MongoDB Connected ✔");
  } catch (err) {
        
    // If connection fails, log the error message
console.error("MongoDB connection failed:", err.message);
        
// Exit the process with failure code
process.exit(1);
  }
};

export default connectDB;
