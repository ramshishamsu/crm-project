import Customer from "../models/Customer.js";   // Import Customer model from MongoDB

// Create customer
export const createCustomer = async (req, res) => {
 
  // Create a new customer and attach the logged-in user's ID
  const customer = await Customer.create({
    ...req.body,             // Spread all fields coming from frontend
    createdBy: req.user.id   // Store user who created the customer
  });

  res.json(customer);   // Send created customer back
};

// Get ALL customers for logged user
export const getCustomers = async (req, res) => {
  
   // Fetch customers created ONLY by the logged-in user
  const data = await Customer.find({ createdBy: req.user.id });
  res.json(data);  // Return list of customers
};

// Get ONE customer by ID
export const getCustomerById = async (req, res) => {
  try {
    
    // Find customer using ID from URL params
    const customer = await Customer.findById(req.params.id);

     // If not found
    if (!customer) {
      return res.status(404).json({ msg: "Customer not found" });
    }

    // Optional: security check → user must own the customer
    if (customer.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not allowed" });
    }

    res.json(customer);   // Send customer
  } catch (error) {
       
    // If ID format is wrong (ex: 123 instead of Mongo ID)
    res.status(400).json({ msg: "Invalid ID format" });
  }
};

// Update customer
export const updateCustomer = async (req, res) => {
   // Update customer based on ID
  const updated = await Customer.findByIdAndUpdate(
    req.params.id,    // Which customer to update
    req.body,          // What to update
    { new: true }       // Return updated document instead of old one
  );

  res.json({ msg: "updated", updated });   // Send success message + updated data
};

// Delete customer
export const deleteCustomer = async (req, res) => {
  
    // Delete customer by ID
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });   // Send success message
};
