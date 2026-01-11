const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Verify JWT token and authenticate user
const verifyToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        
        // Check if authorization header exists
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ 
                success: false,
                error: "Authentication token not provided" 
            });
        }

        // Extract token from header
        const token = authHeader.split(" ")[1];
        
        // Verify token
        const decodedPayload = jwt.verify(token, process.env.JWT_SECRET);
        
        // Find user from decoded token
        const userRecord = await User.findById(decodedPayload.id);
        
        if (!userRecord) {
            return res.status(401).json({ 
                success: false,
                error: "User account not found" 
            });
        }
        
        // Attach user to request object
        req.user = userRecord;
        next();
    } catch (error) {
        return res.status(401).json({ 
            success: false,
            error: "Invalid or expired token" 
        });
    }
};

module.exports = { verifyToken };
