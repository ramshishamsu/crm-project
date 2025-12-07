import jwt from "jsonwebtoken";  // JWT library to verify tokens

// AUTH MIDDLEWARE
const auth = (req, res, next) => {
    // 1. Get token from header
  // Accepts both:
  //  - "x-auth-token"
  //  - "Authorization: Bearer <token>"
  const token = req.header("x-auth-token") || req.header("authorization");
  
    // If no token → block request
  if (!token) return res.status(401).json({ msg: "No token, authorization denied" });

  try {

     // 2. Remove "Bearer " prefix if present
    const actualToken = token.startsWith("Bearer ") ? token.split(" ")[1] : token;
     // 3. Verify token using secret key
    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);
     
    // 4. Add decoded user data to req.user (ex: { id: ... })
    req.user = decoded;
    
    // 5. Continue to the next middleware or controller 
    next();
  } catch (err) {
   
    // If token invalid or expired
    res.status(401).json({ msg: "Token is not valid" });
  }
};

export default auth;
