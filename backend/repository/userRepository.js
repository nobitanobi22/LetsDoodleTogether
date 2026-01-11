const User = require("../models/User.js");

// Database operations for User model
const getUserByEmail = (email) => User.findOne({ email });

const createNewUser = (userData) => User.create(userData);

const getUserById = (id) => User.findById(id);

module.exports = { 
    getUserByEmail, 
    createNewUser, 
    getUserById 
};
