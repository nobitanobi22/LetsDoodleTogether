const userService = require("../services/userService");

// Handle user registration
const handleSignup = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await userService.registerUser(email, password);
        res.status(201).json(result);
    } catch (error) {
        const errorMessage = error?.code === 11000 
            ? "Email is already registered" 
            : error.message;
        res.status(400).json({ error: errorMessage });
    }
};

// Handle user login
const handleSignin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await userService.loginUser(email, password);
        res.json(result);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get current user profile
const handleGetMe = async (req, res) => {
    try {
        const userId = req.user._id;
        const userData = await userService.getCurrentUser(userId);
        res.json(userData);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { 
    handleSignup, 
    handleSignin, 
    handleGetMe 
};
