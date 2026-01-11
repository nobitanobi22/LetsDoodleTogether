const express = require('express');
const { handleSignup, handleSignin, handleGetMe } = require('../controllers/userController');
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

// Public routes
router.post('/signup', handleSignup);
router.post('/signin', handleSignin);

// Protected routes
router.get('/me', verifyToken, handleGetMe);

module.exports = router;
