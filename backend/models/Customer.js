import mongoose from 'mongoose';

// ----------------------------------------
// CUSTOMER SCHEMA
// ----------------------------------------
const customerSchema = new mongoose.Schema(
  {
    // Customer name (required field)
    name: { type: String, required: true },

    // Customer email (optional)
    email: String,

    // Customer phone number (optional)
    phone: String,

    // Customer address (optional)
    address: String,

    // Which user created this customer?
    // Stores a reference to the User collection
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },

  {
    // Automatically adds createdAt & updatedAt timestamps
    timestamps: true
  }
);

// Export schema as a model
export default mongoose.model('Customer', customerSchema);
