const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userRepo = require("../repository/userRepository");
const boardRepo = require("../repository/boardRepository");

// Helper to normalize email format
const sanitizeEmail = (email) => email.trim().toLowerCase();

// Generate JWT token for user
const generateToken = (user) => {
    return jwt.sign(
        { id: user._id }, 
        process.env.JWT_SECRET, 
        { expiresIn: "24h" }
    );
};

// User registration
const registerUser = async (email, password) => {
    const cleanEmail = sanitizeEmail(email);

    // Check if user already exists
    const existingUser = await userRepo.getUserByEmail(cleanEmail);
    if (existingUser) {
        throw new Error("User with this email already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create new user
    const newUser = await userRepo.createNewUser({ 
        email: cleanEmail, 
        password: hashedPassword 
    });

    const token = generateToken(newUser);
    
    return { 
        user: newUser.getSafeData(), 
        token 
    };
};

// User login
const loginUser = async (email, password) => {
    const cleanEmail = sanitizeEmail(email);

    // Find user by email
    const user = await userRepo.getUserByEmail(cleanEmail);
    if (!user) {
        throw new Error("Invalid email or password");
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }

    const token = generateToken(user);
    
    return { 
        user: user.getSafeData(), 
        token 
    };
};

// Get current user profile with boards
const getCurrentUser = async (userId) => {
    const user = await userRepo.getUserById(userId);
    
    if (!user) {
        throw new Error("User not found");
    }
    
    const userBoards = await boardRepo.getBoardsForUser(userId);
    
    return {
        user: user.getSafeData ? user.getSafeData() : user,
        boards: userBoards,
    };
};

// Find user ID by email
const findUserIdByEmail = async (email) => {
    const user = await userRepo.getUserByEmail(email);
    return user ? user._id : null;
};

module.exports = { 
    registerUser, 
    loginUser, 
    getCurrentUser, 
    findUserIdByEmail 
};
