import mongoose from "mongoose";

// ----------------------------------------
// USER SCHEMA
// ----------------------------------------
const userSchema = new mongoose.Schema(
  {
    // User's full name (required)
    name: { type: String, required: true },

    // User's email (required + must be unique in database)
    email: { type: String, required: true, unique: true },

    // Hashed password (stored after bcrypt hashing)
    password: { type: String, required: true }
  },

  {
    // Automatically create: createdAt & updatedAt fields
    timestamps: true
  }
);

// Export the User model
export default mongoose.model("User", userSchema);
