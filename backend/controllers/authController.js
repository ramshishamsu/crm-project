import User from "../models/User.js"; // Import User model
import bcrypt from "bcryptjs";       // For hashing passwords
import jwt from "jsonwebtoken";    // For generating JWT tokens

// REGISTER USER
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // basic validation
    if (!name || !email || !password) return res.status(400).json({ msg: "Please enter all fields" });

      // 2. Check if user already exists
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User already exists" });

      // 3. Hash password using bcrypt
    const salt = await bcrypt.genSalt(10);     // Generate salt
    const hash = await bcrypt.hash(password, salt);   // Hash password

      // 4. Create new user and save to DB
    const newUser = new User({ name, email, password: hash });
    await newUser.save();

     
    // 6. Send response (without password)
        res.status(201).json({ token, user: { id: newUser._id, name: newUser.name, email: newUser.email }});
  } catch (err) {
   
   // Catch errors and send server error response
    res.status(500).json({ error: err.message });
  }
};

// LOGIN USER
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // 1. Basic input validation
    if (!email || !password) return res.status(400).json({ msg: "Please enter all fields" });

     // 2. Check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User does not exist" });

     // 3. Compare password with hashed password in DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

      // 4. Generate JWT token
    const token = jwt.sign({ id: user._id },  // Payload
       process.env.JWT_SECRET,          // Secret key
        { expiresIn: "7d" });          // Token validity
   
    // 5. Send successful login response
        res.json({ token, user: { id: user._id, name: user.name, email: user.email }});
  } catch (err) {
        // Catch error
    res.status(500).json({ error: err.message });
  }
};
